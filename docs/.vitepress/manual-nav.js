import { localizedDocPath } from '../../src/docs-links.js'

export const manualNavigation = [
  {
    text: '快速开始',
    items: [
      { text: '第一次串流', link: '/getting-started/' },
      { text: '开始前的准备', link: '/getting-started/requirements' },
      { text: '功能与平台支持', link: '/getting-started/features' },
      { text: '按场景选择配置', link: '/getting-started/presets' },
    ],
  },
  {
    text: '服务端',
    collapsed: false,
    items: [
      { text: '安装、更新与备份', link: '/server/' },
      { text: '添加游戏与应用', link: '/server/apps' },
      { text: '虚拟显示器与熄屏串流', link: '/server/display' },
      { text: '编码、画质与 HDR', link: '/server/video' },
      { text: 'HDR、动态格式与亮度校准', link: '/server/hdr' },
      { text: '捕获与 NVIDIA 画质增强', link: '/server/enhancements' },
      { text: '声音、麦克风与手柄', link: '/server/audio-input' },
      { text: '剪贴板与文件传输', link: '/server/collaboration' },
      { text: 'USB 外设转发', link: '/server/usb-forwarding' },
      { text: 'USB 有线串流', link: '/server/usb-stream' },
      { text: '超级指令与会话自动化', link: '/server/automation' },
      { text: 'AI 与可选集成', link: '/server/integrations' },
      { text: '外网访问与远程组网', link: '/server/network' },
    ],
  },
  {
    text: '客户端',
    collapsed: false,
    items: [
      { text: '选择与安装客户端', link: '/clients/' },
      { text: 'Android、电视与 Quest', link: '/clients/android' },
      { text: '王冠布局与触控操作', link: '/clients/crown' },
      { text: '触控、悬浮球与键鼠', link: '/clients/input' },
      { text: '手柄、DualSense 与高级触觉', link: '/clients/controllers' },
      { text: 'Windows、macOS 与 Linux', link: '/clients/desktop' },
      { text: '鸿蒙、iPhone 与 Apple TV', link: '/clients/harmony-apple' },
      { text: '画质设置与性能统计', link: '/clients/settings' },
      { text: 'PyroWave 视频编码', link: '/clients/pyrowave' },
      { text: '空间音频与多声道', link: '/clients/spatial-audio' },
      { text: '客户端插帧与弱网补帧', link: '/clients/advanced-video' },
    ],
  },
  {
    text: '故障排查',
    collapsed: false,
    items: [
      { text: '按症状查找问题', link: '/troubleshooting/' },
      { text: '找不到主机与配对失败', link: '/troubleshooting/connection' },
      { text: '黑屏、503 与显示异常', link: '/troubleshooting/black-screen' },
      { text: 'HDR 与画质增强异常', link: '/troubleshooting/quality' },
      { text: 'USB 与文件传输异常', link: '/troubleshooting/transfers' },
      { text: '卡顿、丢帧与高延迟', link: '/troubleshooting/performance' },
      { text: '声音、麦克风与手柄异常', link: '/troubleshooting/audio-input' },
      { text: '收集日志与反馈问题', link: '/troubleshooting/logs' },
    ],
  },
]

const englishLabels = [
  ['Quick start', ['Your first stream', 'Requirements', 'Features & platform support', 'Suggested settings']],
  [
    'Server',
    [
      'Install, update & back up',
      'Games & applications',
      'Virtual displays',
      'Encoding & video quality',
      'HDR & calibration',
      'Capture & NVIDIA enhancements',
      'Audio, microphone & input',
      'Clipboard & files',
      'USB device forwarding',
      'USB wired streaming',
      'Commands & automation',
      'AI & integrations',
      'Remote networking',
    ],
  ],
  [
    'Clients',
    [
      'Choose a client',
      'Android, TV & Quest',
      'Crown layouts & touch',
      'Touch, keyboard & mouse',
      'Controllers & haptics',
      'Windows, macOS & Linux',
      'HarmonyOS & Apple',
      'Video quality & statistics',
      'PyroWave video',
      'Spatial audio & surround',
      'Frame generation',
    ],
  ],
  [
    'Troubleshooting',
    [
      'Find a symptom',
      'Discovery & pairing',
      'Black screen & display',
      'HDR & enhancements',
      'USB & file transfers',
      'Stuttering & latency',
      'Audio & input',
      'Logs & issue reports',
    ],
  ],
]

export const englishManualNavigation = manualNavigation.map((group, index) => ({
  ...group,
  text: englishLabels[index][0],
  items: group.items.map((item, itemIndex) => {
    const link = localizedDocPath(item.link, 'en')
    return {
      text: englishLabels[index][1][itemIndex] + (link === item.link ? ' (中文)' : ''),
      link,
    }
  }),
}))
