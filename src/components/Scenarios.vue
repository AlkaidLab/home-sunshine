<script setup vapor>
import { ref, shallowRef, watch } from 'vue'
import { useHomeMotion } from './homeMotion.js'
import { features, deviceName } from '../features.js'
import { pagePath } from '../pages.js'
import { docsUrl } from '../docs-links.js'
const props = defineProps({ lang: String })
const en = props.lang === 'en'
const scenes = [
  [
    'display',
    '熄屏串流',
    'Screen off',
    '关掉显示器，在平板上接着玩。',
    'Keep playing with the monitor off.',
    '在 Sunshine 里切换到虚拟显示器。即使书房的屏幕关了，电脑也能继续把游戏画面传到平板上。',
    'Switch to a virtual display in Sunshine. Your PC can keep streaming to your tablet even with the monitor off.',
  ],
  [
    'crown',
    '触控',
    'Touch',
    '让拇指轻松够到刹车键。',
    'Put the brakes within reach.',
    '在「王冠」里，把刹车键拖近一点，再把升挡和降挡放进轮盘。每款游戏都能有自己的按键布局。',
    'In Crown, drag the brake button closer to your thumb and add upshift and downshift controls to the radial menu. Save a layout for each game.',
  ],
  [
    'vibration',
    '音频振动',
    'Haptics',
    '踩下油门，感受引擎的振动。',
    'Feel the engine rev.',
    '打开音频振动，手机就会把游戏声音转化为振动。松开油门，引擎声渐弱，手心的振动也跟着变轻。',
    'Audio haptics turn game sounds into vibrations on your phone. Ease off the gas and feel the engine settle back to a hum.',
  ],
  [
    'pad',
    '手柄',
    'Controller',
    '用 DualSense 感受路面的起伏。',
    'Feel the road with DualSense.',
    '在主机上配置好触觉组件后，用蓝牙将手柄连到 Windows 电脑，在 PC V+ 中开启原生触觉反馈。游戏需支持这项功能。使用手柄扬声器还需 USB 连接。',
    'Set up haptics on the host, pair your DualSense with your Windows PC over Bluetooth, then enable native haptics in PC V+ for supported games. The controller speaker requires USB.',
  ],
  [
    'hdr',
    'HDR 画质',
    'HDR',
    '换块屏幕，亮度不用重调。',
    'Switch screens without readjusting HDR.',
    '在 Sunshine 里为电视和平板分别设置 HDR 亮度。下次连接时，Sunshine 会沿用这台设备的设置。',
    'Set HDR brightness for your TV and tablet separately in Sunshine. It remembers each device’s settings the next time you connect.',
  ],
  [
    'remote',
    '异地连接',
    'Remote play',
    '出门在外，也能连回家里的电脑。',
    'Play away from home.',
    '出门前先在家配对，再用 EasyTier 等工具把两台设备连到同一虚拟网络。记得让家里的电脑保持开机。',
    'Pair at home and set up a private network with a tool like EasyTier. Leave your PC running so you can connect on the road.',
  ],
  [
    'copy-files',
    '文件传输',
    'Files',
    '在工作站上复制，在笔记本上粘贴。',
    'Copy on your workstation. Paste on your laptop.',
    '打开剪贴板同步，用 Moonlight V+ for PC 就能把剪好的视频复制到笔记本，无需设置共享文件夹。',
    'Turn on clipboard sync to copy your finished video to your laptop in Moonlight V+ for PC. There’s no need to set up a shared folder.',
  ],
].map(([id, label, englishLabel, title, englishTitle, body, englishBody]) => ({
  ...features.find((f) => f.id === id),
  label: en ? englishLabel : label,
  headline: en ? englishTitle : title,
  description: en ? englishBody : body,
}))
const active = ref(scenes[0])
const demo = shallowRef(null)
const { panel, visible } = useHomeMotion()
let loading = false
async function loadDemo() {
  if (loading || demo.value) return
  loading = true
  try {
    demo.value = (await import('./HomeDemo.vue')).default
  } catch {
    // The setup guides remain usable if the optional illustration fails.
  } finally {
    loading = false
  }
}
watch(visible, (shown) => {
  if (shown) loadDemo()
})
function selectScene(scene) {
  active.value = scene
  loadDemo()
}
</script>
<template>
  <section id="features" class="theater">
    <div class="wrap band">
      <h2>{{ en ? 'Try the features' : '试试这些功能' }}</h2>
      <div ref="panel" class="scene">
        <div class="choices">
          <button
            v-for="scene in scenes"
            :key="scene.id"
            :aria-pressed="active.id === scene.id"
            @click="selectScene(scene)"
          >
            {{ scene.label }}
          </button>
        </div>
        <div class="spotlight">
          <div class="description" aria-live="polite">
            <small>{{ active.platforms.map((d) => deviceName(d, en)).join(' · ') }}</small>
            <h3>{{ active.headline }}</h3>
            <p>{{ active.description }}</p>
            <p v-if="active.id === 'hdr'" class="note">
              {{
                en
                  ? 'Simulated contrast only. This is not HDR output.'
                  : '滑块只演示明暗变化，实际 HDR 效果取决于设备。'
              }}
            </p>
            <div class="links">
              <a v-if="active.id === 'vibration'" class="action" href="/audio-haptics-demo.html"
                >{{ en ? 'Try audio haptics' : '体验音频振动' }} →</a
              >
              <a :href="active.url">{{ en ? 'Setup guide (中文)' : '查看设置教程' }} ↗</a>
            </div>
          </div>
          <component v-if="demo" :is="demo" :scene="active.id" :en="en" />
          <button v-else class="preview" @click="loadDemo">{{ en ? 'Load preview' : '加载演示' }}</button>
        </div>
      </div>
      <div id="docs" class="links">
        <a :href="pagePath(lang, 'features')">{{ en ? 'Explore all features' : '查看全部功能' }} →</a>
        <a href="/docs/getting-started/features.html">{{ en ? 'Platform support (中文)' : '各平台支持的功能' }}</a>
        <a :href="docsUrl(lang, '/getting-started/')">{{ en ? 'Start streaming' : '第一次串流' }}</a>
      </div>
    </div>
  </section>
</template>
<style scoped lang="less">
.theater {
  background: #101113;
  color: #f5f5f7;
  --primary-strong: #78e3cf;
  --primary-action: #78e3cf;
  --primary-action-text: #091917;
  --primary-action-hover: #a7efdf;
  h2,
  h3 {
    color: inherit;
  }
  h2 {
    font-size: clamp(34px, 4vw, 58px);
    letter-spacing: -0.04em;
    margin: 0;
  }
  .links a {
    color: var(--primary-strong);
  }
  .links a.action {
    color: var(--primary-action-text);
    padding: 11px 19px;
    border-radius: 99px;
  }
}
.choices {
  display: flex;
  gap: clamp(12px, 3vw, 44px);
  margin: 20px 0 0;
  border-bottom: 1px solid #ffffff29;
  flex-wrap: wrap;
}
.theater .choices button {
  background: none;
  color: #b1b2b8;
  font-size: 16px;
  font-weight: 500;
  padding: 14px 0;
  border: none;
  border-radius: 0;
  position: relative;
  &:focus:not(:focus-visible) {
    outline: none;
  }
  &:hover,
  &[aria-pressed='true'] {
    color: white;
  }
  &[aria-pressed='true']::after {
    content: '';
    position: absolute;
    bottom: -1px;
    height: 2px;
    background: currentColor;
    left: 0;
    right: 0;
  }
}
.spotlight {
  display: grid;
  grid-template-columns: 0.85fr 1.35fr;
  align-items: center;
  gap: 6%;
  margin-block: clamp(32px, 5vw, 72px);
}
.preview {
  aspect-ratio: 1.55;
  color: var(--primary-strong);
}
.description {
  small {
    color: #a9aaae;
    font-weight: 500;
  }
  h3 {
    font-size: clamp(32px, 3.2vw, 48px);
    line-height: 1.21;
    text-wrap: balance;
    letter-spacing: -0.04em;
    margin: 16px 0;
  }
  p {
    color: #bfc0c6;
    font-size: 17px;
  }
  .note {
    font-size: 13px;
  }
}
#docs {
  border-top: 1px solid #ffffff29;
  padding-top: 28px;
}
@media (max-width: 850px) {
  .spotlight {
    grid-template-columns: 1fr;
    gap: 26px;
    margin-block: 28px;
  }
  .theater .choices {
    gap: 0 20px;
    border: none;
  }
  .theater .choices button {
    font-size: 14px;
    padding: 10px 0;
  }
  .description {
    h3 {
      margin: 10px 0;
      font-size: 30px;
    }
    p {
      font-size: 15px;
      line-height: 1.65;
    }
  }
  .description .links {
    margin-top: 12px;
  }
}
</style>
