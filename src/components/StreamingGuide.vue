<script setup vapor>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { translations } from '../i18n.js'
import ReleaseInfo from './ReleaseInfo.vue'
import PhoneCode from './PhoneCode.vue'
import { docsUrl } from '../docs-links.js'
import { productSlug } from '../pages.js'
import DeviceIcon from './DeviceIcon.vue'
import DownloadModal from './DownloadModal.vue'
import {
  DEVICE_STORAGE_KEY,
  DEVICES,
  voidLinkStores,
  getClientsForDevice,
  detectDevice,
  isDeviceId,
} from '../products.js'
import {
  getReleaseDownloadUrls,
  resolveReleaseDownloadUrls,
} from '../downloads.js'

const props = defineProps({
  lang: { type: String, default: 'zh' },
  hostUrl: { type: String, required: true },
  mirrorUrl: { type: String, required: true },
  projectUrl: { type: String, required: true },
  resolveHostDownload: { type: Function, default: null },
})
const selected = ref(null)
const manuallySelected = ref(false)
const detectedSelection = ref(false)
const copy = computed(() => translations[props.lang] || translations.zh)
const guide = computed(() => copy.value.guide)
const platforms = DEVICES
const client = computed(() => selected.value ? getClientsForDevice(selected.value)[0] : null)
const clientCopy = computed(() => selected.value ? guide.value.platforms[selected.value] : null)
const clientProductName = computed(() => clientCopy.value?.detail.split(' · ')[0] || '')
const clientDevices = computed(() => clientCopy.value?.detail.split(' · ').slice(1).join(' · ') || '')
const clientResultTitle = computed(() => client.value?.download ? clientProductName.value : (clientCopy.value?.name || ''))
const clientResultSubtitle = computed(() => {
  if (!clientCopy.value) return ''
  if (!client.value?.download) return clientCopy.value.detail || ''
  return [clientCopy.value.name, clientDevices.value].filter(Boolean).join(' · ')
})
const clientReleaseUrls = ref({})
const en = props.lang === 'en'
const partner = computed(() => ['ios','apple-tv'].includes(selected.value))
const slug = computed(() => productSlug(client.value?.id))
const clientOtherOptions = computed(() => selected.value === 'macos' && client.value?.id === 'moonlight-pc' ? [getClientsForDevice(selected.value)[1]] : [])
const clientReleaseKey = computed(() => {
  if (!client.value || !selected.value) return null
  return client.value.id === 'moonlight-pc' ? `moonlight-pc@${selected.value}` : client.value.id
})
const clientReleaseDownloadUrls = computed(() => {
  const key = clientReleaseKey.value
  if (!key || (key !== 'android-vplus' && key !== 'macos-enhanced' && !key.startsWith('moonlight-pc@'))) return null
  const productKey = key.startsWith('moonlight-pc@') ? 'moonlightPc' : key
  return clientReleaseUrls.value[key] || getReleaseDownloadUrls(productKey, props.lang)
})
const clientDownloadUrl = computed(() => clientReleaseDownloadUrls.value?.official || client.value?.download || null)
const clientMirrorUrl = computed(() => clientReleaseDownloadUrls.value?.mirror || null)
const alternateDownloadUrls = computed(() => {
  const option = clientOtherOptions.value[0]
  if (!option || option.id !== 'macos-enhanced') return null
  return clientReleaseUrls.value['macos-enhanced'] || getReleaseDownloadUrls('macos-enhanced', props.lang)
})
const issueProjectUrl = computed(() => client.value?.project || props.projectUrl)
const issueUrl = computed(() => `${issueProjectUrl.value}/issues`)
// QQ 群两个入口链接：点击时随机选择一个，对用户保持单一入口。
const QQ_GROUP_LINKS = ['https://qm.qq.com/q/AfMQoyKrkc', 'https://qm.qq.com/q/vIVhpjDMic']
const communityUrl = QQ_GROUP_LINKS[0]
const openQqGroup = event => {
  event.preventDefault()
  window.open(QQ_GROUP_LINKS[Math.floor(Math.random() * QQ_GROUP_LINKS.length)], '_blank', 'noopener,noreferrer')
}
const openMenu = ref(null)
const showRequirements = ref(false)
const toggleMenu = key => { openMenu.value = openMenu.value === key ? null : key }
const showDownloadModal = ref(false)
const modalProduct = ref(null)
const downloadTrigger = ref(null)
const triggerDownload = (url, { newTab = false } = {}) => {
  const link = document.createElement('a')
  link.href = url
  if (newTab) {
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
  } else {
    // Direct file URLs download in this context; target=_blank would flash an extra tab.
    link.setAttribute('download', '')
  }
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  link.remove()
}
// Links can be direct files, release pages or store entries; each needs its own wording.
const getLinkKind = url => {
  if (!url) return 'page'
  if (/appgallery\.huawei\.com/i.test(url)) return 'store'
  // Release asset URLs also contain "/releases/"; they are direct files.
  if (/\/releases\/(?:latest\/)?download\//i.test(url)) return 'file'
  if (/\/releases(?:\/|$)/i.test(url)) return 'page'
  return 'file'
}

const openDownloadCard = ({ scope, icon, projectName, title, subtitle, downloadUrl, mirrorUrl = null, projectUrl = null, beforeDownload = null }) => {
  openMenu.value = null
  modalProduct.value = { scope, icon, projectName, title, subtitle, kind: getLinkKind(downloadUrl), downloadUrl, mirrorUrl, projectUrl, resolving: true }
  // Capture this click's product. A later click or platform change must not
  // replace the address of a download already being resolved.
  const product = modalProduct.value
  showDownloadModal.value = true
  const beforeDownloadPromise = beforeDownload
    ? Promise.resolve().then(beforeDownload).catch(() => null)
    : null
  // Start resolution immediately, but paint the card before triggering a file
  // download or page navigation. The paint delay never bypasses resolution.
  nextTick(() => window.setTimeout(async () => {
    const resolved = beforeDownloadPromise ? await beforeDownloadPromise : null
    if (resolved) Object.assign(product, resolved)
    if (showDownloadModal.value && modalProduct.value === product && product.downloadUrl) {
      triggerDownload(product.downloadUrl, { newTab: getLinkKind(product.downloadUrl) !== 'file' })
    }
    product.resolving = false
  }, 150))
}
const refreshClientDownload = async ({ deviceId, releaseKey, channel = 'official' }) => {
  const productKey = releaseKey?.startsWith('moonlight-pc@') ? 'moonlightPc' : releaseKey
  const device = productKey === 'android-vplus' ? 'android' : deviceId
  // Store-based clients have no release metadata to resolve.
  if (!getReleaseDownloadUrls(productKey, props.lang).official) return null
  const release = await resolveReleaseDownloadUrls(productKey, device, props.lang)
  clientReleaseUrls.value = { ...clientReleaseUrls.value, [releaseKey]: release }
  const downloadUrl = release?.[channel]
  if (!downloadUrl) return null
  return {
    downloadUrl,
    mirrorUrl: channel === 'mirror' ? release.official : release.mirror,
    kind: getLinkKind(downloadUrl),
  }
}
const refreshHostDownload = async preferredChannel => {
  if (!props.resolveHostDownload) return
  const urls = await props.resolveHostDownload()
  const downloadUrl = preferredChannel === 'mirror' ? urls?.mirror : urls?.official
  if (!downloadUrl) return null
  return {
    downloadUrl,
    mirrorUrl: preferredChannel === 'mirror' ? urls.official : urls.mirror,
    kind: getLinkKind(downloadUrl),
  }
}
const startHostDownload = event => {
  event.preventDefault()
  downloadTrigger.value = event.currentTarget
  openDownloadCard({
    scope: 'host',
    icon: 'sun',
    projectName: 'Sunshine',
    title: guide.value.hostName,
    subtitle: guide.value.downloadModal.productSubtitle,
    downloadUrl: props.hostUrl,
    mirrorUrl: props.mirrorUrl,
    projectUrl: props.projectUrl,
    beforeDownload: () => refreshHostDownload('official'),
  })
}
const startHostMirrorDownload = event => {
  event.preventDefault()
  downloadTrigger.value = event.currentTarget
  openDownloadCard({
    scope: 'host',
    icon: 'sun',
    projectName: 'Sunshine',
    title: guide.value.hostName,
    subtitle: guide.value.downloadModal.productSubtitle,
    downloadUrl: props.mirrorUrl,
    projectUrl: props.projectUrl,
    beforeDownload: () => refreshHostDownload('mirror'),
  })
}
const startClientDownload = event => {
  if (!client.value?.download || client.value.store || !clientCopy.value) return
  event.preventDefault()
  downloadTrigger.value = event.currentTarget
  const deviceId = selected.value
  const releaseKey = clientReleaseKey.value
  openDownloadCard({
    scope: 'client',
    icon: client.value.icon,
    projectName: clientCopy.value.detail.split(' · ')[0],
    title: clientCopy.value.name || clientCopy.value.label,
    subtitle: clientCopy.value.detail || '',
    downloadUrl: clientDownloadUrl.value,
    mirrorUrl: clientMirrorUrl.value,
    projectUrl: client.value.project,
    beforeDownload: () => refreshClientDownload({
      deviceId,
      releaseKey,
      channel: 'official',
    }),
  })
}
const startClientMirrorDownload = event => {
  if (!clientMirrorUrl.value) return
  event.preventDefault()
  downloadTrigger.value = event.currentTarget
  const deviceId = selected.value
  const releaseKey = clientReleaseKey.value
  openDownloadCard({
    scope: 'client',
    icon: client.value.icon,
    projectName: clientCopy.value.detail.split(' · ')[0],
    title: clientCopy.value.name || clientCopy.value.label,
    subtitle: clientCopy.value.detail || '',
    downloadUrl: clientMirrorUrl.value,
    projectUrl: client.value.project,
    beforeDownload: () => refreshClientDownload({
      deviceId,
      releaseKey,
      channel: 'mirror',
    }),
  })
}
const startAlternateDownload = (event, option) => {
  if (!option?.download || !clientCopy.value) return
  event.preventDefault()
  downloadTrigger.value = event.currentTarget
  const deviceId = selected.value
  openDownloadCard({
    scope: 'client',
    icon: option.icon,
    projectName: clientCopy.value.alternateDetail.split(' · ')[0],
    title: clientCopy.value.alternateName || option.id,
    subtitle: clientCopy.value.alternateDetail || '',
    downloadUrl: alternateDownloadUrls.value?.official || option.download,
    mirrorUrl: alternateDownloadUrls.value?.mirror || null,
    projectUrl: option.project,
    beforeDownload: () => refreshClientDownload({
      deviceId,
      releaseKey: option.id,
      channel: 'official',
    }),
  })
}
const retryModalDownload = () => {
  if (modalProduct.value?.resolving) return
  const { downloadUrl } = modalProduct.value || {}
  if (downloadUrl) triggerDownload(downloadUrl, { newTab: getLinkKind(downloadUrl) !== 'file' })
}
const continueFromModal = () => {
  const wasHost = modalProduct.value?.scope === 'host'
  closeDownloadCard()
  nextTick(() => {
    document.getElementById(wasHost ? 'stream-guide-client' : 'pairing')?.scrollIntoView({ block: 'start' })
  })
}
const closeDownloadCard = () => {
  showDownloadModal.value = false
  nextTick(() => downloadTrigger.value?.focus())
}
const onGlobalKeydown = event => {
  if (event.key === 'Escape') openMenu.value = null
}
const onGlobalClick = event => {
  if (event.target instanceof Element && event.target.closest('.guide-more')) return
  openMenu.value = null
}
const selectPlatform = id => {
  if (!isDeviceId(id)) return
  selected.value = id
  manuallySelected.value = true
  detectedSelection.value = false
  const url = new URL(location.href)
  if (url.searchParams.has('device')) {
    url.searchParams.set('device',id)
    history.replaceState(history.state,'',url)
  }
  try { localStorage.setItem(DEVICE_STORAGE_KEY, id) } catch { /* storage is optional */ }
}

onMounted(() => {
  document.addEventListener('click', onGlobalClick)
  document.addEventListener('keydown', onGlobalKeydown)
  const requested = new URLSearchParams(location.search).get('device')
  if (isDeviceId(requested)) {
    selected.value = requested
    return
  }
  try {
    const stored = localStorage.getItem(DEVICE_STORAGE_KEY)
    if (isDeviceId(stored)) {
      selected.value = stored
    }
  } catch { /* storage is optional */ }

  if (!selected.value) {
    const detected = detectDevice(navigator)
    if (detected) {
      selected.value = detected
      detectedSelection.value = true
    }
  }

})

onBeforeUnmount(() => {
  document.removeEventListener('click', onGlobalClick)
  document.removeEventListener('keydown', onGlobalKeydown)
})
</script>

<template>
  <section id="stream-guide" class="stream-guide section-alt" aria-labelledby="stream-guide-title">
    <div class="container">
      <div id="products" class="stream-guide-card">
      <div class="guide-heading">
        <div>
          <h2 id="stream-guide-title">{{ guide.title }}</h2>
          <p>{{ guide.subtitle }}</p>
        </div>
      </div>
      <div class="guide-columns">
        <div class="guide-host">
          <p class="guide-step"><span>1</span>{{ guide.hostStep }}</p>
          <div class="guide-host-product">
            <DeviceIcon name="sun" class="guide-sun" />
            <div>
              <strong>{{ guide.hostName }}</strong>
              <small>{{ guide.hostDescription }}</small>
              <small class="guide-host-platform-row">
                <span>{{ guide.hostPlatform }}</span>
                <button type="button" class="guide-requirements-toggle" :aria-expanded="showRequirements" @click="showRequirements = !showRequirements">
                  {{ copy.download.requirements }}
                  <svg class="chev" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
              </small>
              <ReleaseInfo :lang="lang" slug="sunshine" product="sunshine" :project="projectUrl" device="windows" />
              <ul v-if="showRequirements" class="guide-requirements-list">
                <li v-for="(req, index) in copy.download.requirementsList" :key="index" v-html="req"></li>
              </ul>
            </div>
            <div class="guide-host-actions">
              <a :href="hostUrl" class="btn btn-primary guide-host-download" target="_blank" rel="noopener noreferrer" @click="startHostDownload">
                <svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>
                {{ en?'Download Sunshine':'下载 Sunshine' }} · Windows
              </a>
              <div class="guide-more">
                <button type="button" class="guide-more-trigger" :aria-label="guide.moreActions" :aria-expanded="openMenu === 'host'" @click="toggleMenu('host')">
                  <span class="guide-more-label">{{ guide.moreActions }}</span>
                  <span class="guide-more-dots" aria-hidden="true">⋯</span>
                  <svg class="chev" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div v-if="openMenu === 'host'" class="guide-more-menu">
                  <a :href="projectUrl" target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                    {{ guide.menuProject }}
                  </a>
                  <a :href="mirrorUrl" @click="startHostMirrorDownload">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>
                    {{ guide.menuMirror }}
                  </a>
                  <a :href="projectUrl" target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
                    {{ guide.menuStar }}
                  </a>
          </div>
        </div>
        </div>
          </div>
        </div>
        <div id="stream-guide-client" class="guide-client">
          <p class="guide-step"><span>2</span>{{ guide.clientStep }}</p>
          <p class="guide-client-note">{{ guide.clientDescription }}</p>
          <div class="guide-platforms" role="group" :aria-label="guide.platformGroup">
            <button v-for="platform in platforms" :key="platform.id" type="button" :class="{ active: selected === platform.id }" :aria-pressed="selected === platform.id" @click="selectPlatform(platform.id)">
              <DeviceIcon :name="platform.icon" />
              <span>{{ guide.platforms[platform.id].label }}</span>
            </button>
          </div>
          <p v-if="detectedSelection && !manuallySelected" class="guide-detected">{{ guide.detected }}</p>
          <p v-if="!client" class="guide-empty" aria-live="polite">{{ guide.empty }}</p>
          <div v-else-if="partner" class="guide-result">
            <div class="guide-result-info">
              <strong>VoidLink · {{ en?'Partner client':'合作客户端' }}</strong>
              <small>{{ selected==='ios' ? (en?'iOS / iPadOS 13+ · Connect to Windows over USB, too.':'iOS / iPadOS 13+ · 也支持用 USB 数据线直连 Windows 电脑。') : 'Apple TV · tvOS 16+' }}</small>
              <small>{{ en?'Check regional pricing and compatibility in the App Store.':'价格及兼容设备以所在地区的 App Store 为准。' }}</small>
              <small><a href="/docs/clients/harmony-apple.html#apple-devices">{{ en?'Setup (中文)':'配对说明' }}</a> · <a :href="voidLinkStores[en?'zh':'en']">{{ en?'China store':'美区商店' }} ↗</a></small>
            </div>
            <a class="btn btn-primary" :href="voidLinkStores[lang]" target="_blank" rel="noopener noreferrer">{{ en?'Get VoidLink':'下载 VoidLink' }} · App Store ↗</a>
          </div>
          <div v-else class="guide-result">
            <div aria-live="polite" class="guide-result-info">
              <strong>{{ clientResultTitle }}</strong>
              <small v-if="clientResultSubtitle" class="guide-result-subtitle">{{ clientResultSubtitle }}</small>
              <small v-if="selected==='windows'">{{ en?'Install this on the PC receiving the stream.':'安装在接收画面的另一台电脑上。' }}</small>
              <small v-if="selected==='macos'">{{ en?'Intel or Apple silicon · Choose PC V+ for shared folders and desktop work.':'Intel / Apple 芯片 · 要映射远程文件夹，请选 PC V+。' }}</small>
              <ReleaseInfo :key="selected" :lang="lang" :slug="slug" :product="client.id" :project="client.project" :device="client.id==='android-vplus'?'android':selected" />
            </div>
            <div v-if="client.download" class="guide-result-actions">
              <a :href="clientDownloadUrl" class="btn btn-primary" target="_blank" rel="noopener noreferrer" @click="startClientDownload">
                <svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>
                {{ en?'Get':'下载' }} {{ clientProductName }} · {{ client.store?(en?'AppGallery':'华为应用市场'):clientCopy.label }}
              </a>
              <div v-if="client.project" class="guide-more">
                <button type="button" class="guide-more-trigger" :aria-label="guide.moreActions" :aria-expanded="openMenu === 'client-main'" @click="toggleMenu('client-main')">
                  <span class="guide-more-label">{{ guide.moreActions }}</span>
                  <span class="guide-more-dots" aria-hidden="true">⋯</span>
                  <svg class="chev" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div v-if="openMenu === 'client-main'" class="guide-more-menu">
                  <a :href="client.project" target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                    {{ guide.menuProject }}
                  </a>
                  <a v-if="clientMirrorUrl" :href="clientMirrorUrl" @click="startClientMirrorDownload">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>
                    {{ guide.menuMirror }}
                  </a>
                  <a :href="client.project" target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
                    {{ guide.menuStar }}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <small v-if="partner">{{ en?'AlkaidLab’s own iOS and tvOS clients are not yet released.':'基地串流社区自研的 iOS 和 Apple TV 客户端尚未发布。' }}</small>
          <div v-for="option in clientOtherOptions" :key="option.id" :id="option.id" class="guide-alternate-result">
            <div>
              <strong>Moonlight macOS Enhanced</strong>
              <small>{{ en?'macOS 12+ · Intel or Apple silicon · Choose Enhanced for controller navigation and MetalFX.':'macOS 12+ · Intel / Apple 芯片 · 要用手柄浏览游戏或使用 MetalFX，请选 Enhanced。' }}</small>
              <ReleaseInfo :lang="lang" slug="macos" :product="option.id" :project="option.project" device="macos" />
            </div>
            <div class="guide-result-actions">
              <a :href="alternateDownloadUrls?.official || option.download" class="btn btn-primary" target="_blank" rel="noopener noreferrer" @click="startAlternateDownload($event, option)">
                <svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>
                {{ en?'Download Enhanced':'下载 Enhanced' }} · macOS
              </a>
              <div v-if="option.project" class="guide-more">
                <button type="button" class="guide-more-trigger" :aria-label="guide.moreActions" :aria-expanded="openMenu === 'client-alt'" @click="toggleMenu('client-alt')">
                  <span class="guide-more-label">{{ guide.moreActions }}</span>
                  <span class="guide-more-dots" aria-hidden="true">⋯</span>
                  <svg class="chev" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div v-if="openMenu === 'client-alt'" class="guide-more-menu">
                  <a :href="option.project" target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                    {{ guide.menuProject }}
                  </a>
                  <a :href="option.project" target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
                    {{ guide.menuStar }}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <PhoneCode :lang="lang" :device="selected" :platforms="guide.platforms" />
        </div>
        <div id="pairing">
          <p class="guide-step"><span>3</span>{{ en?'Pair your devices':'配对设备' }}</p>
          <p>{{ en?'Select your PC in the client. On your PC, open the pairing page in Sunshine and enter the PIN shown in the client. Open Desktop in the client to check video, audio, and controls before adding games.':'在客户端选中电脑。打开电脑上的 Sunshine 配对页面，输入客户端显示的 PIN 码。先在客户端打开「桌面」，确认画面、声音和操作都正常，再添加游戏。' }}</p>
          <div class="guide-help-links">
            <a :href="docsUrl(lang,'/getting-started/')">{{ en?'Pairing guide':'图文配对教程' }} →</a>
            <a v-if="selected==='android'" href="/docs/server/integrations.html#qr-pairing">{{ en?'QR pairing (experimental)':'扫码配对（实验性）' }}</a>
            <a href="/docs/troubleshooting/connection.html">{{ en?'PC not found':'找不到电脑' }}</a>
            <a href="/docs/troubleshooting/performance.html">{{ en?'Stuttering':'画面卡顿' }}</a>
            <a href="/docs/getting-started/presets.html">{{ en?'Quality presets':'画质怎么选' }}</a>
          </div>
        </div>
      </div>
      <div class="guide-help">
        <strong class="guide-help-title">{{ guide.helpTitle }}</strong>
        <div class="guide-help-links">
          <a :href="communityUrl" class="guide-help-link" target="_blank" rel="noopener noreferrer" @click="openQqGroup">{{ guide.communityQq }}</a>
          <a :href="issueUrl" class="guide-help-link" target="_blank" rel="noopener noreferrer">{{ guide.communityIssue }}</a>
        </div>
      </div>

      <DownloadModal
        v-if="showDownloadModal && modalProduct"
        :product="modalProduct"
        :copy="guide.downloadModal"
        @close="closeDownloadCard"
        @retry="retryModalDownload"
        @continue="continueFromModal"
      />
    </div>
  </div>
  </section>
</template>

<style scoped lang="less">
.stream-guide { padding: 2.5rem 0 1.5rem; scroll-margin-top: 0; }
.stream-guide > .container { width: 100%; max-width: 1200px; padding-inline: 1.5rem; margin-inline: auto; }
.stream-guide-card { width: 100%; margin-inline: auto; padding: 2rem; border: 1px solid var(--border-color); border-radius: 24px; background: linear-gradient(135deg, var(--background-primary), var(--background-secondary)); box-shadow: var(--card-shadow); }
.guide-heading { display: flex; align-items: center; justify-content: center; position: relative; gap: 1rem; margin-bottom: 1.75rem;  text-align: center; h2 { margin: 0 0 0.5rem; color: var(--text-primary); font-family: var(--font-sans); font-size: 1.75rem; font-weight: 700; line-height: 1.25; letter-spacing: normal; } p { margin: 0; color: var(--text-secondary); font-family: var(--font-sans); font-size: 1rem; line-height: 1.6; } }
.guide-heading > div { width: 100%; min-width: 0; }
a { color: var(--primary-strong); font-family: var(--font-sans); font-size: 0.875rem; font-weight: 600; flex-shrink: 0; }
[data-theme="chocolate"] a { color: var(--primary-light); }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem; min-height: 36px; padding: 0.55rem 0.9rem; border-radius: 8px; border: 1px solid transparent; font-family: var(--font-sans); font-size: 0.875rem; font-weight: 600; line-height: 1.25; text-decoration: none; }
.btn-primary { background: var(--primary-action); color: var(--primary-action-text) !important; }
.btn-primary:hover { background: var(--primary-action-hover); color: var(--primary-action-text) !important; opacity: 0.9; }
.btn-icon { width: 15px; height: 15px; flex-shrink: 0; }
.guide-columns { display: flex; flex-direction: column; gap: 1.25rem; }
.guide-host { padding-bottom: 1.25rem; border-bottom: 1px solid var(--border-color); }
.guide-client { scroll-margin-top: 0; }
.guide-step { display: flex; align-items: center; gap: 0.5rem; margin: 0 0 0.9rem; color: var(--text-primary); font-family: var(--font-sans); font-size: 0.9375rem; font-weight: 700; line-height: 1.6; span { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: color-mix(in srgb, var(--primary-color) 16%, var(--background-primary)); color: var(--primary-strong); font-size: 0.8125rem; font-weight: 700; } }
.guide-host-product { display: flex; align-items: center; gap: 0.75rem; padding: 0.8rem; border: 1px solid var(--border-color); border-radius: 12px; background: var(--background-secondary); }
strong { display: block; color: var(--text-primary); font-family: var(--font-sans); font-size: 1rem; font-weight: 700; line-height: 1.4; }
small { display: block; margin-top: 0.3rem; color: var(--text-secondary); font-family: var(--font-sans); font-size: 0.8125rem; line-height: 1.5; }
.guide-sun { width: 40px; height: 40px; padding: 9px; border-radius: 12px; background: var(--background-secondary); color: var(--primary-color); flex-shrink: 0; }
.guide-host-download { margin-left: auto; white-space: nowrap; }
.guide-host-actions { display: flex; align-items: center; gap: 0.75rem; margin-left: auto; }
.guide-host-platform-row { display: flex; align-items: center; flex-wrap: wrap; gap: 0.45rem; }
.guide-requirements-toggle { display: inline-flex; align-items: center; gap: 0.3rem; padding: 0.22rem 0.6rem; border: 1px solid color-mix(in srgb, var(--primary-color) 35%, var(--border-color)); border-radius: 999px; background: color-mix(in srgb, var(--primary-color) 8%, var(--background-primary)); color: var(--text-secondary); font-family: var(--font-sans); font-size: 0.6875rem; font-weight: 600; line-height: 1.5; cursor: pointer; user-select: none; transition: color 0.2s, border-color 0.2s, background 0.2s; .chev { width: 11px; height: 11px; transition: transform 0.2s; } &:hover { color: var(--primary-color); border-color: var(--primary-color); } &[aria-expanded='true'] { color: var(--primary-color); border-color: var(--primary-color); background: color-mix(in srgb, var(--primary-color) 12%, var(--background-primary)); .chev { transform: rotate(180deg); } } }
.guide-requirements-list { margin: 0.5rem 0 0; padding-left: 1rem; color: var(--text-secondary); font-family: var(--font-sans); font-size: 0.75rem; line-height: 1.8; }
.guide-platforms { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 0.45rem; button { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.35rem; min-height: 66px; padding: 0.4rem 0.2rem; border: 1px solid var(--border-color); border-radius: 10px; background: var(--background-secondary); color: var(--text-primary); font-family: var(--font-sans); font-size: 0.75rem; font-weight: 500; line-height: 1.35; cursor: pointer; transition: border-color 0.2s, color 0.2s, transform 0.2s; &:hover { transform: translateY(-1px); } &.active { border-color: var(--primary-color); color: var(--primary-strong); background: color-mix(in srgb, var(--primary-color) 10%, var(--background-primary)); } } svg { width: 19px; height: 19px; } }
.guide-empty, .guide-detected { margin: 0.9rem 0 0; color: var(--text-secondary); font-family: var(--font-sans); font-size: 0.875rem; line-height: 1.6; }
.guide-result { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 0.9rem; padding: 1rem; border: 1px solid color-mix(in srgb, var(--primary-color) 35%, var(--border-color)); border-radius: 12px; background: color-mix(in srgb, var(--primary-color) 10%, var(--background-secondary)); }
.guide-result-info { display: flex; flex-direction: column; min-width: 0; }
.guide-result-subtitle { margin-top: 0.25rem; color: var(--text-secondary); font-weight: 500; }
.guide-result-actions { display: flex; align-items: center; gap: 0.75rem; }
.guide-more { position: relative; }
.guide-more-trigger { display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem; min-height: 36px; padding: 0.55rem 0.9rem; border: 1px solid var(--border-color); border-radius: 8px; background: var(--background-secondary); color: var(--text-secondary); font-family: var(--font-sans); font-size: 0.875rem; font-weight: 600; line-height: 1.25; cursor: pointer; white-space: nowrap; transition: border-color 0.2s, color 0.2s; &:hover { border-color: var(--primary-strong); color: var(--primary-strong); } &[aria-expanded="true"] { border-color: var(--primary-strong); color: var(--primary-strong); } }
.guide-more-dots { display: none; font-size: 1.45rem; line-height: 1; }
.chev { width: 14px; height: 14px; flex-shrink: 0; }
.guide-more-menu { position: absolute; right: 0; top: calc(100% + 6px); min-width: 168px; padding: 0.4rem; border: 1px solid var(--border-color); border-radius: 10px; background: var(--background-primary); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14); z-index: 30; display: flex; flex-direction: column; a { display: flex; align-items: center; gap: 0.55rem; padding: 0.5rem 0.6rem; border-radius: 6px; color: var(--text-primary); font-weight: 500; text-decoration: none; white-space: nowrap; svg { width: 15px; height: 15px; color: var(--text-muted); flex-shrink: 0; } &:hover { background: color-mix(in srgb, var(--primary-color) 10%, var(--background-primary)); color: var(--primary-color); svg { color: var(--primary-color); } } } }
[data-theme="chocolate"] .guide-more-menu { background: var(--background-secondary); }
.guide-alternate-result { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 0.5rem; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; background: var(--background-secondary); }
.guide-client-note { margin: -0.55rem 0 0.9rem; color: var(--text-secondary); font-family: var(--font-sans); font-size: 0.875rem; line-height: 1.6; }
.guide-alternate-hint { margin-top: 0.2rem; color: var(--text-secondary); }
.guide-help { display: flex; flex-direction: column; align-items: flex-start; gap: 0.25rem; margin-top: 1.1rem; padding: 0.4rem 0 0; }
.guide-help-title { color: var(--text-primary); font-size: 0.875rem; font-weight: 700; line-height: 1.5; }
.guide-help-links { display: flex; align-items: center; flex-wrap: wrap; gap: 0.25rem 1rem; }
.guide-help-link { font-size: 0.8125rem; font-weight: 600; white-space: nowrap; }
a:focus-visible, button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 3px; }
@media (max-width: 1050px) {
  .guide-platforms { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .guide-heading { flex-direction: column; padding-inline: 0; gap: 0.55rem; }
}
@media (max-width: 768px) { .guide-heading h2 { font-size: 1.5rem; } }
@media (max-width: 640px) {
  .stream-guide { padding-top: 1.25rem; scroll-margin-top: 0; }
  .stream-guide > .container { padding-inline: 1rem; }
  .stream-guide-card { padding: 1rem 0 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; }
  .guide-heading { margin-bottom: 1.25rem; }
  .guide-heading h2 { font-size: 1.4rem; }
  .guide-heading p { font-size: 0.875rem; line-height: 1.5; }
  .guide-step { margin-bottom: 0.7rem; font-size: 0.875rem; }
  .guide-host-product { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: start; gap: 0.65rem; padding: 0.75rem; }
  .guide-host-product > div:nth-of-type(1) { min-width: 0; }
  .guide-host-actions { grid-column: 1 / -1; width: 100%; margin-left: 0; flex-wrap: wrap; justify-content: stretch; gap: 0.5rem; }
  .guide-host-download, .guide-result-actions .btn { flex: 1 1 0; min-width: 0; min-height: 44px; padding-inline: 10px; text-wrap: balance; }
  .guide-requirements-toggle { min-height: 44px; padding-inline: 0.75rem; }
  .guide-more-trigger { width: 44px; height: 44px; min-height: 44px; padding: 0; }
  .guide-more-label,
  .guide-more-trigger .chev { display: none; }
  .guide-more-dots { display: block; }
  .guide-host-actions .guide-more { flex: 0 0 auto; }
  .guide-platforms { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .guide-platforms button { flex: 0 0 auto; flex-direction: row; justify-content: flex-start; width: auto; height: 44px; min-height: 44px; padding: 0 0.75rem; gap: 0.45rem; font-size: 0.875rem; text-align: left; white-space: nowrap; }
  .guide-platforms svg { width: 18px; height: 18px; flex: 0 0 auto; }
  .guide-result, .guide-alternate-result { align-items: flex-start; flex-direction: column; padding: 1rem; gap: 0.7rem; }
  .guide-result-actions { width: 100%; flex-wrap: wrap; gap: 0.5rem; }
  .guide-result-actions .guide-more { flex: 0 0 44px; }
  .guide-result-actions .guide-more-trigger { flex: 0 0 44px; }
  .guide-client-note { font-size: 0.8125rem; }
  .guide-help { margin-top: 0.8rem; padding-top: 0.25rem; }
  .guide-help-links { gap: 0.25rem 0.9rem; }
}
#pairing {border-top:1px solid var(--border-color);padding-top:18px}
#pairing p:not(.guide-step) {font-size:15px;color:var(--text-secondary);line-height:1.75}
.guide-result-actions .btn,.guide-host-download {white-space:normal;text-align:center;overflow-wrap:anywhere}
@media(max-width:900px){.guide-result,.guide-alternate-result,.guide-host-product {flex-wrap:wrap}.guide-result-actions {max-width:100%}}

.stream-guide {
  background:var(--background-primary);
  padding-block:clamp(48px,7vw,104px);
  .stream-guide-card {
    padding:0;
    background:none;
    border:0;
    box-shadow:none;
  }
  .guide-heading {
    text-align:left;
    margin-bottom:clamp(28px,3vw,44px);
    h2 {font-size:var(--home-heading);letter-spacing:-.04em;}
    p {line-height:1.8;}
  }
  .guide-step {font-size:clamp(16px,1.45vw,20px);margin-bottom:18px;}
  .guide-columns {gap:clamp(24px,3vw,40px);}
  .guide-host {padding-bottom:clamp(24px,3vw,40px);}
}
@media(max-width:700px) {
  .stream-guide > .container {padding-inline:16px;}
}
</style>
