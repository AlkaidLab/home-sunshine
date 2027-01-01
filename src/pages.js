// Each entry supplies the visible heading, search description and static route.
export const pages = {
  timeline: [
    '开发时间线',
    'Development timeline',
    '按项目浏览开发记录，看看每项功能由谁开发、何时加入，还能查到相关代码和发布记录。',
    'Browse by project to see who built each feature and when. Follow the links to the code and release notes.',
  ],
  features: [
    '串流功能',
    'Streaming features',
    '按用途浏览，或直接搜索功能名称。每项功能都列出了支持的平台、使用条件和设置方法。',
    'Browse by category or search for a feature to see where it works, what you need, and how to set it up.',
  ],
  business: [
    '与 AlkaidLab 合作',
    'Work with AlkaidLab',
    '我们和云电脑服务商、设备厂商一起优化串流画质，减少触屏和手柄操作的延迟。',
    'We help cloud PC providers and device makers improve streaming quality and reduce input lag on touchscreens and controllers.',
  ],
  about: [
    '关于瑶光流梦',
    'About AlkaidLab',
    '我们和基地串流社区一起开发 Foundation Sunshine 和 Moonlight V+，让你在手机、平板和电视上玩电脑游戏。',
    'We build Foundation Sunshine and Moonlight V+ with the Foundation Streaming Community so you can play PC games on your phone, tablet, or TV.',
  ],
  stats: [
    '项目统计',
    'Project statistics',
    '查看各项目的 GitHub Star 趋势，了解下载量是怎么算的。',
    'See how many stars each project has earned on GitHub over time and how we count downloads.',
  ],
  sunshine: [
    'Foundation Sunshine',
    'Foundation Sunshine',
    '在运行游戏的 Windows 电脑上安装 Sunshine 基地版，选好要串流的游戏和显示器，就能在手机、平板或电视上玩。',
    'Install Sunshine on your Windows PC. Add your games and choose a display, then play on your phone, tablet, or TV.',
  ],
  'moonlight-vplus': [
    'Moonlight V+ 安卓版',
    'Moonlight V+ for Android',
    '在 Android 手机或平板上，把常用按键拖到顺手的位置。也可以给 Android TV 连上手柄，在大屏幕上玩。',
    'Drag the buttons where you want them on your Android phone or tablet. On Android TV, pair a controller to play.',
  ],
  'moonlight-pc': [
    'Moonlight V+ for PC',
    'Moonlight V+ for PC',
    '用笔记本连接工作站，以只读方式浏览共享文件夹。文字和图片可以在两台电脑之间双向复制粘贴。',
    'Connect to your workstation from your laptop to browse shared folders in read-only mode. Copy and paste text and images in either direction.',
  ],
  macos: [
    'Moonlight macOS Enhanced',
    'Moonlight macOS Enhanced',
    '在 Mac 上用手柄浏览游戏库，用 MetalFX 提升画质。兼容的设备还支持杜比视界。',
    'Browse your game library with a controller and enhance image quality with MetalFX. Compatible Macs also support Dolby Vision.',
  ],
  harmonyos: [
    '月光薇薇',
    'Moonlight for HarmonyOS',
    '在鸿蒙手机或平板上玩电脑游戏。兼容的设备支持 HDR Vivid、体感瞄准和音频振动。',
    'Play PC games on your HarmonyOS phone or tablet. Compatible devices support HDR Vivid, motion aiming, and audio haptics.',
  ],
}

export const productInfo = {
  sunshine: {
    id: 'sunshine',
    device: '',
    systems: 'Windows 10 22H2+',
    guide: 'server/',
    features: ['display', 'apps', 'auto', 'hdr', 'mic', 'extendedScreen', 'rtxHdr', 'libraryScan', 'trigger'],
  },
  'moonlight-vplus': {
    id: 'android-vplus',
    device: 'android',
    systems: 'Android · Android TV · Quest',
    guide: 'clients/android.html',
    features: ['crown', 'touch', 'sdr', 'abr', 'usbAndroid', 'frames', 'crown-wheel', 'pad-wheel', 'live-bitrate'],
  },
  'moonlight-pc': {
    id: 'moonlight-pc',
    device: 'windows',
    systems: 'Windows · Linux · macOS · Steam Link',
    guide: 'clients/desktop.html',
    features: ['files', 'pad', 'spatial', 'usb', 'stats', 'mapped-folder', 'copy-files', 'overlay', 'pointer-mode'],
  },
  macos: {
    id: 'macos-enhanced',
    device: 'macos',
    systems: 'macOS 12+ · Intel / Apple silicon',
    guide: 'clients/desktop.html',
    features: ['metal', 'native', 'enhanced-controls'],
  },
  harmonyos: {
    id: 'harmonyos-vplus',
    device: 'harmony',
    systems: 'HarmonyOS NEXT 5.0+',
    guide: 'clients/harmony-apple.html',
    features: ['vivid', 'vibration', 'harmony-format'],
  },
}
export const productSlug = (id) => Object.keys(productInfo).find((slug) => productInfo[slug].id === id)

export const pagePath = (lang, page = '') => (lang === 'en' ? '/en/' : '/') + (page ? page + '/' : '')
// Keep tab labels easy to scan even when the page headline is a full sentence.
const tabLabels = {
  features: ['串流功能', 'Features'],
  business: ['商务合作', 'Partnerships'],
  about: ['关于瑶光流梦', 'About'],
  stats: ['开源项目统计', 'Project Statistics'],
  sunshine: ['Foundation Sunshine 基地版', 'Foundation Sunshine'],
  harmonyos: ['月光薇薇 · 鸿蒙串流', 'Moonlight for HarmonyOS'],
}

export function pageMeta(lang, page, base) {
  if (!pages[page]) return base
  const i = lang === 'en' ? 1 : 0
  const label = tabLabels[page]?.[i] ?? pages[page][i]
  return { ...base, title: label + ' · AlkaidLab', description: pages[page][i + 2] }
}
