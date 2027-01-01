// Source snapshot, 2027-01-01. Keep IDs stable and pin new links to full commit hashes.
export const references = {
  1: 'https://github.com/RamazanKara/Rubylight/blob/f9ad7cdc994561a3c267de1cd0a235ea8e7646d1/NOTICE',
  2: 'https://github.com/RamazanKara/Rubylight/blob/f9ad7cdc994561a3c267de1cd0a235ea8e7646d1/rust/core/media-policy/src/hdr_dynamic.rs',
  3: 'https://github.com/RamazanKara/Rubylight/blob/f9ad7cdc994561a3c267de1cd0a235ea8e7646d1/rust/core/media-policy/src/dovi.rs',
  4: 'https://github.com/RamazanKara/nightjar/commit/cf55c12b32a7949ade5068e1c898b5b719c23938',
  5: 'https://github.com/RamazanKara/nightjar/blob/ecc0f954c01a83e3e3a4bed6a077534764399e5f/protocol/core/src/clipboard_sync.rs',
  6: 'https://github.com/RamazanKara/nightjar/blob/ecc0f954c01a83e3e3a4bed6a077534764399e5f/protocol/desktop-media/src/usb_linux.rs',
  7: 'https://github.com/RamazanKara/nightjar/blob/ecc0f954c01a83e3e3a4bed6a077534764399e5f/app/src/main/java/com/limelight/binding/audio/Spdif.java',
  8: 'https://github.com/ATIpiu/PiuLink-Community/blob/cc5e50b7a5ff1a07e8312019c15011708acabc0b/engines/rust/host/native/usb-devices/NOTICE.md',
  13: 'https://github.com/ruxnlabs/guesthouse/blob/a44dc960186f7044e55e44d5f32406b3a0ed9c7c/THIRD-PARTY.md',
  14: 'https://github.com/ruxnlabs/guesthouse/blob/a44dc960186f7044e55e44d5f32406b3a0ed9c7c/guest/drivers/windows-display/Common/Include/vdd_control_ioctl.h',
  37: 'https://github.com/AlkaidLab/foundation-sunshine/blob/880f1efed6bd0c18871a78d0f61185a7381cda5f/src/video_hdr_metadata.h',
  40: 'https://github.com/AlkaidLab/foundation-sunshine/blob/880f1efed6bd0c18871a78d0f61185a7381cda5f/src/streaming/fec.cpp',
  43: 'https://github.com/RamazanKara/nightjar/commit/d56e22b8f3cbe3c41e2462bc42e5f4c6379fccd2',
  50: 'https://github.com/RamazanKara/Rubylight/commit/1f5536d83eaa9352b2b1a82fd5a0a41a68557874',
  52: 'https://github.com/RamazanKara/Rubylight/blob/f9ad7cdc994561a3c267de1cd0a235ea8e7646d1/rust/windows/graphics/src/amf/dynamic.rs',
  53: 'https://github.com/qiin2333/zako-vdd/blob/863b182c7118a1f62060af92facc65d5ea1090bf/Common/Include/vdd_control_ioctl.h',
  54: 'https://github.com/AlkaidLab/foundation-sunshine/blob/cb00cd6d3357ce795830c995e097643ded60ee39/src/ds5/button_map.h',
  55: 'https://github.com/ATIpiu/PiuLink-Community/blob/cc5e50b7a5ff1a07e8312019c15011708acabc0b/engines/rust/host/native/usb-devices/foundation/src/ds5/button_map.h',
  56: 'https://github.com/AlkaidLab/foundation-sunshine/blob/cb00cd6d3357ce795830c995e097643ded60ee39/src/remote_usb/loopback_usbip_bridge.cpp',
  57: 'https://github.com/ATIpiu/PiuLink-Community/blob/cc5e50b7a5ff1a07e8312019c15011708acabc0b/engines/rust/host/native/usb-devices/foundation/src/remote_usb/loopback_usbip_bridge.cpp',
  58: 'https://github.com/AlkaidLab/foundation-sunshine/blob/cb00cd6d3357ce795830c995e097643ded60ee39/src/virtual_usb/uac1_microphone.cpp',
  59: 'https://github.com/ATIpiu/PiuLink-Community/blob/cc5e50b7a5ff1a07e8312019c15011708acabc0b/engines/rust/host/native/usb-devices/foundation/src/virtual_usb/uac1_microphone.cpp',
  60: 'https://github.com/AlkaidLab/foundation-sunshine/blob/cb00cd6d3357ce795830c995e097643ded60ee39/src/platform/windows/audio_default_guard.cpp',
  61: 'https://github.com/ATIpiu/PiuLink-Community/blob/cc5e50b7a5ff1a07e8312019c15011708acabc0b/engines/rust/host/native/usb-devices/foundation/src/platform/windows/audio_default_guard.cpp',
}

export const projects = [
  {
    name: 'Rubylight',
    repo: 'RamazanKara/Rubylight',
    logo: '/adoption/rubylight.png',
    credits: references[1],
    overview: [
      '从画面采集后的色彩处理、硬件编码和网络纠错，到虚拟输入和主机管理，Rubylight 在多个环节采用了 Foundation Sunshine 的代码或设计。以下选取部分实例。',
      'Rubylight draws on Foundation Sunshine across color processing, hardware encoding, network recovery, virtual input and host management. These are selected examples.',
    ],
    rows: [
      {
        archiveId: 'A20270101-R01',
        topic: [ '色彩处理', 'Color processing' ],
        finding: [
          '部分移植 HDR10+、HDR Vivid 元数据处理代码，参考 HLG 编码曲线，并移植 HDR 转 SDR 的色彩转换。',
          'Ports parts of HDR10+ and HDR Vivid metadata handling and the HDR-to-SDR conversion. The HLG curve follows Foundation Sunshine.',
        ],
        links: [
          { label: [ '移植提交', 'Commit' ], ref: 50, lines: '' },
          { label: [ '源码注释', 'Source' ], ref: 2, lines: '#L1-L12' },
          { label: [ '色彩转换', 'Conversion' ], ref: 1, lines: '#L505-L530' },
        ],
      },
      {
        archiveId: 'A20270101-R02',
        topic: [ '场景检测', 'Scene detection' ],
        finding: [
          '沿用亮度变化阈值，并增加了过滤误判的条件。',
          'Uses the original brightness thresholds with an extra check to avoid false cuts.',
        ],
        links: [
          { label: [ '原始实现', 'Original' ], ref: 37, lines: '#L447-L478' },
          { label: [ '项目实现', 'Port' ], ref: 2, lines: '#L809-L825' },
        ],
      },
      {
        archiveId: 'A20270101-R03',
        topic: [ '杜比视界', 'Dolby Vision' ],
        finding: [
          '用上述画面分析生成 L1 元数据，切场时刷新。RPU 格式参考 dovi_tool。',
          'Uses the analysis for L1 metadata and scene refreshes. The RPU format follows dovi_tool.',
        ],
        links: [
          { label: [ '分析调用', 'Analysis' ], ref: 52, lines: '#L562-L569' },
          { label: [ 'L1 生成', 'L1 data' ], ref: 3, lines: '#L621-L627' },
          { label: [ '格式来源', 'Format' ], ref: 3, lines: '#L19-L27' },
        ],
      },
      {
        archiveId: 'A20270101-R04',
        topic: [ '图像增强', 'Image enhancement' ],
        finding: [
          '按应用启用画质增强、RTX HDR 处理顺序和 RTX Video 缩放方案均参考了社区实现。',
          'Per-app enhancements, RTX HDR processing order and RTX Video scaling follow Foundation Sunshine.',
        ],
        links: [
          { label: [ '项目说明', 'Credits' ], ref: 1, lines: '#L592-L609' },
        ],
      },
      {
        archiveId: 'A20270101-R05',
        topic: [ '硬件编码', 'Hardware encoding' ],
        finding: [
          '参考 AMD 低延迟与队列设置，以及 NVENC 的帧预算、码率控制和高刷新率模式。',
          'Follows AMD latency and queue settings, plus NVENC frame budgeting, rate control and high refresh mode.',
        ],
        links: [
          { label: [ 'AMD', 'AMD' ], ref: 1, lines: '#L493-L499' },
          { label: [ 'NVENC', 'NVENC' ], ref: 1, lines: '#L532-L546' },
        ],
      },
      {
        archiveId: 'A20270101-R06',
        topic: [ '视频纠错', 'Video recovery' ],
        finding: [
          '移植了基于丢包反馈的统计纠错算法，参考了编码与纠错的码率分配方法。',
          'Ports statistical FEC based on loss reports and follows the encoder and recovery bitrate split.',
        ],
        links: [
          { label: [ '技术致谢', 'Credits' ], ref: 1, lines: '#L493-L503' },
          { label: [ '原始实现', 'Original' ], ref: 40, lines: '' },
        ],
      },
      {
        archiveId: 'A20270101-R07',
        topic: [ '输入与同步', 'Input and sync' ],
        finding: [
          '沿用触控板数据包格式，参考虚拟鼠标模式，以及社区服务端和客户端的图片、文件剪贴板同步方案。',
          'Uses the touchpad packet format and follows virtual mouse modes and image and file clipboard sync across host and client.',
        ],
        links: [
          { label: [ '虚拟输入', 'Input' ], ref: 1, lines: '#L570-L578' },
          { label: [ '剪贴板', 'Clipboard' ], ref: 1, lines: '#L579-L590' },
        ],
      },
      {
        archiveId: 'A20270101-R08',
        topic: [ '主机管理', 'Host management' ],
        finding: [
          '应用菜单命令和设置备份参考了社区方案。隐私遮罩与 USB/IP 一键修复受其启发，由 Rubylight 独立实现。',
          'App commands and settings backup follow Foundation Sunshine. Rubylight independently implemented the privacy curtain and USB/IP repair tool based on those ideas.',
        ],
        links: [
          { label: [ '项目说明', 'Credits' ], ref: 1, lines: '#L548-L563' },
        ],
      },
    ],
  },
  {
    name: 'Nightjar',
    repo: 'RamazanKara/nightjar',
    logo: '/adoption/nightjar.png',
    credits: references[1],
    overview: [
      '从解码和画质增强，到玩家直接使用的快捷轮盘、性能面板和手柄操作，Nightjar 在移动端与桌面端都借鉴了 Moonlight V+ 的实现和交互设计。以下选取部分实例。',
      'Nightjar draws on Moonlight V+ across mobile and desktop, from decoding and image enhancement to the quick wheel, performance overlay and controller interactions. These are selected examples.',
    ],
    rows: [
      {
        archiveId: 'A20270101-N01',
        topic: [ '交互设计', 'Interface design' ],
        finding: [
          '长按 Start 呼出快捷轮盘、拖动自定义性能面板、校准摇杆等交互参考了 Moonlight V+。',
          'The long-press Start wheel, draggable performance overlay and stick calibration draw on Moonlight V+.',
        ],
        links: [
          { label: [ '设计来源', 'Design' ], ref: 1, lines: '#L1216-L1226' },
        ],
      },
      {
        archiveId: 'A20270101-N02',
        topic: [ '输入与手柄', 'Input and controllers' ],
        finding: [
          '参考软键盘弹出和画面避让逻辑，移植了随手柄型号切换按键图标的功能。',
          'Follows soft keyboard activation and viewport movement, and ports controller-specific button prompts.',
        ],
        links: [
          { label: [ '键盘', 'Keyboard' ], ref: 1, lines: '#L917-L933' },
          { label: [ '按键图标', 'Prompts' ], ref: 1, lines: '#L1253-L1259' },
        ],
      },
      {
        archiveId: 'A20270101-N03',
        topic: [ '视频解码', 'Video decoding' ],
        finding: [
          '参考多款 Android 芯片的低延迟解码策略，移植了画面抖动监测、码率滑块和 HDR 亮度处理。',
          'Follows chipset-specific Android decoder settings and ports jitter monitoring, the bitrate slider and HDR brightness handling.',
        ],
        links: [
          { label: [ '项目说明', 'Credits' ], ref: 1, lines: '#L1216-L1233' },
        ],
      },
      {
        archiveId: 'A20270101-N04',
        topic: [ '桌面画质', 'Desktop graphics' ],
        finding: [
          'Windows 端的 RTX Video HDR、AMF 高清缩放和解码纹理显示参考了 Moonlight V+ PC。',
          'Windows RTX Video HDR, AMF HQ scaling and display of decoded textures follow Moonlight V+ PC.',
        ],
        links: [
          { label: [ '项目说明', 'Credits' ], ref: 1, lines: '#L1244-L1252' },
        ],
      },
      {
        archiveId: 'A20270101-N05',
        topic: [ '自适应码率', 'Adaptive bitrate' ],
        finding: [
          'Android 和桌面端适配了 Foundation Sunshine 的带宽测试与自适应码率。',
          'Android and desktop support Foundation Sunshine bandwidth tests and adaptive bitrate.',
        ],
        links: [
          { label: [ 'Android', 'Android' ], ref: 4, lines: '' },
          { label: [ '桌面端', 'Desktop' ], ref: 43, lines: '' },
        ],
      },
      {
        archiveId: 'A20270101-N06',
        topic: [ '剪贴板', 'Clipboard' ],
        finding: [
          '采用 Foundation Sunshine 与 Moonlight V+ 的剪贴板消息格式。',
          'Uses the Foundation Sunshine and Moonlight V+ clipboard message format.',
        ],
        links: [
          { label: [ '协议注释', 'Protocol' ], ref: 5, lines: '#L1-L12' },
        ],
      },
      {
        archiveId: 'A20270101-N07',
        topic: [ 'USB 转发', 'USB forwarding' ],
        finding: [
          '从 Moonlight V+ PC 移植了 Linux USB 转发功能。',
          'Ports Linux USB forwarding from Moonlight V+ PC.',
        ],
        links: [
          { label: [ '移植说明', 'Source' ], ref: 6, lines: '#L15-L23' },
        ],
      },
      {
        archiveId: 'A20270101-N08',
        topic: [ '音频直通', 'Audio passthrough' ],
        finding: [
          'Android 数字音频直通改编自 Moonlight V+，macOS 端的 7.1.4 空间音频参考了 Moonlight V+ PC。',
          'Adapts digital audio passthrough on Android and follows Moonlight V+ PC for 7.1.4 spatial audio on macOS.',
        ],
        links: [
          { label: [ '代码来源', 'Source' ], ref: 7, lines: '#L1-L12' },
          { label: [ '空间音频', 'Spatial audio' ], ref: 1, lines: '#L1-L6' },
        ],
      },
      {
        archiveId: 'A20270101-N09',
        topic: [ '日常使用', 'Everyday tools' ],
        finding: [
          '参考或改编了加密备份、桌面小组件和主机控制台入口，并移植了桌面端更新检查。',
          'Adapts ideas for encrypted backups, home screen widgets and the host console, and ports desktop update checks.',
        ],
        links: [
          { label: [ '移动端', 'Mobile' ], ref: 1, lines: '#L923-L933' },
          { label: [ '桌面端', 'Desktop' ], ref: 1, lines: '#L1260-L1265' },
        ],
      },
    ],
  },
  {
    name: 'PiuLink',
    repo: 'ATIpiu/PiuLink-Community',
    logo: '/adoption/piulink.png',
    rows: [
      {
        archiveId: 'A20270101-P01',
        topic: [ 'USB/IP', 'USB/IP' ],
        finding: [
          'Windows USB 组件包含 Foundation Sunshine 源码，PiuLink 调整了设备连接方式。',
          'The Windows USB component includes Foundation Sunshine code with changes to device connections.',
        ],
        links: [
          { label: [ '组件说明', 'Credits' ], ref: 8, lines: '#L3-L7' },
          { label: [ '原始实现', 'Original' ], ref: 56, lines: '' },
          { label: [ '项目实现', 'Adaptation' ], ref: 57, lines: '' },
        ],
      },
      {
        archiveId: 'A20270101-P02',
        topic: [ '手柄映射', 'Gamepad input' ],
        finding: [
          'DualSense 按键映射文件与上游逐字节一致。',
          'The DualSense button mapping file matches upstream byte for byte.',
        ],
        links: [
          { label: [ '上游文件', 'Upstream' ], ref: 54, lines: '' },
          { label: [ '项目文件', 'PiuLink' ], ref: 55, lines: '' },
        ],
      },
      {
        archiveId: 'A20270101-P03',
        topic: [ '麦克风', 'Microphone' ],
        finding: [
          'USB 麦克风实现文件与上游逐字节一致。',
          'The USB microphone implementation file matches upstream byte for byte.',
        ],
        links: [
          { label: [ '上游文件', 'Upstream' ], ref: 58, lines: '' },
          { label: [ '项目文件', 'PiuLink' ], ref: 59, lines: '' },
        ],
      },
      {
        archiveId: 'A20270101-P04',
        topic: [ '音频设备', 'Audio devices' ],
        finding: [
          'Windows 默认音频设备保护代码文件与上游逐字节一致。',
          'The Windows audio default guard file matches upstream byte for byte.',
        ],
        links: [
          { label: [ '上游文件', 'Upstream' ], ref: 60, lines: '' },
          { label: [ '项目文件', 'PiuLink' ], ref: 61, lines: '' },
        ],
      },
    ],
  },
  {
    name: 'Guesthouse',
    repo: 'ruxnlabs/guesthouse',
    logo: '/adoption/guesthouse.png',
    rows: [
      {
        archiveId: 'A20270101-G01',
        topic: [ '虚拟显示', 'Virtual display' ],
        finding: [
          'Windows 虚拟显示驱动基于 ZakoVDD 开发，随安装包分发。',
          'The Windows installer bundles a display driver derived from ZakoVDD.',
        ],
        links: [
          { label: [ '驱动说明', 'Credits' ], ref: 13, lines: '#L7' },
        ],
      },
      {
        archiveId: 'A20270101-G02',
        topic: [ '驱动接口', 'Driver interface' ],
        finding: [
          '驱动控制接口头文件与 ZakoVDD 对应版本逐字节一致。',
          'The driver control header matches the linked ZakoVDD revision byte for byte.',
        ],
        links: [
          { label: [ '上游文件', 'Upstream' ], ref: 53, lines: '' },
          { label: [ '项目文件', 'Guesthouse' ], ref: 14, lines: '' },
        ],
      },
    ],
  },
]
