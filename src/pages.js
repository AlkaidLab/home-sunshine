// Each entry supplies the visible heading, search description and static route.
export const pages = {
  timeline: [
    '技术演进时间线',
    'Engineering timeline',
    '从手机上点不中的边角，到 HDR 画面里的高光，看看基地串流社区的开发者怎样一步步打磨串流体验。',
    'From hard-to-tap corners to HDR highlights, follow the people and changes behind the Foundation streaming community’s work.',
  ],
  features: [
    '一台电脑，能有多少种用法？',
    'Explore streaming features',
    '搜索关键词或按用途查找功能。每项都列出了适用平台、使用条件和设置教程。',
    'Search by keyword or browse by use case. Check compatible platforms, requirements and setup instructions.',
  ],
  business: [
    '高性能远程串流技术与解决方案',
    'Remote streaming solutions',
    '从云电脑产品研发到电视、手机适配，与 AlkaidLab 团队一起解决画质、延迟和操作体验问题。',
    'Work with AlkaidLab on cloud PCs, responsive controls and display performance across TVs and mobile devices.',
  ],
  about: [
    '关于瑶光流梦',
    'About AlkaidLab',
    '我们是一群热爱开源与远程串流的开发者。三年来，我们和社区一起打磨从电脑到掌心的每一次交互。',
    'We are an open-source streaming team. For three years we have worked alongside our community to refine remote play.',
  ],
  stats: [
    '开源项目数据',
    'Open-source activity',
    '查看各项目的 GitHub Star 趋势和下载量统计范围。',
    'Explore GitHub star history and how we count release downloads.',
  ],
  sunshine: [
    'Foundation Sunshine',
    'Foundation Sunshine',
    '在运行游戏的 Windows 电脑上安装基地版 Sunshine。选好游戏和显示器，让手机、平板或电视接手画面与操作。',
    'Install the host on your Windows gaming PC. Choose your games and display, then play from a phone, tablet or TV.',
  ],
  'moonlight-vplus': [
    'Moonlight V+ 安卓版',
    'Moonlight V+ for Android',
    '把常用按键放到拇指最顺手的位置。在 Android 手机、平板上自定义触控布局，也能接上手柄在电视上玩。',
    'Arrange controls around your thumbs on phones and tablets, or pair a controller with Android TV.',
  ],
  'moonlight-pc': [
    'Moonlight V+ for PC',
    'Moonlight V+ for PC',
    '出门带轻薄本，干活用工作站。把远端文件夹映射到本机，在两台电脑间复制文字和图片。',
    'Bring a laptop and work on your workstation. Browse shared folders and copy text and images between desktops.',
  ],
  macos: [
    'Moonlight macOS Enhanced',
    'Moonlight macOS Enhanced',
    '用手柄浏览游戏库，在 Mac 上体验 MetalFX 画质增强和兼容设备上的杜比视界。',
    'Browse your games with a controller and explore MetalFX and Dolby Vision on compatible Macs.',
  ],
  harmonyos: [
    '月光薇薇',
    'Moonlight for HarmonyOS',
    '原生鸿蒙串流客户端。在手机和平板上体验 HDR Vivid、体感瞄准与音频振动。',
    'A native HarmonyOS client with HDR Vivid, motion aiming and audio-driven vibration on supported devices.',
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
    systems: 'macOS 12+ · Intel / Apple Silicon',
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
  features: ['功能探索', 'Features'],
  business: ['商务合作与行业解决方案', 'Partnerships & Solutions'],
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
