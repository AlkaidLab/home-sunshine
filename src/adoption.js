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
    rows: [
      {
        topic: [ '动态 HDR', 'Dynamic HDR' ],
        finding: [
          'HDR10+ 和 HDR Vivid 的部分元数据处理代码移植自 Foundation Sunshine。',
          'Parts of the HDR10+ and HDR Vivid metadata pipeline were ported from Foundation Sunshine.',
        ],
        links: [
          { label: [ '移植提交', 'Commit' ], ref: 50, lines: '' },
          { label: [ '源码注释', 'Source' ], ref: 2, lines: '#L1-L12' },
        ],
      },
      {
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
    ],
  },
  {
    name: 'Nightjar',
    repo: 'RamazanKara/nightjar',
    logo: '/adoption/nightjar.png',
    rows: [
      {
        topic: [ '自适应码率', 'Adaptive bitrate' ],
        finding: [
          '向主机反馈网络与解码情况，配合 Foundation Sunshine 自动调节码率。',
          'Reports network and decoding metrics to Foundation Sunshine for automatic bitrate control.',
        ],
        links: [
          { label: [ 'Android', 'Android' ], ref: 4, lines: '' },
          { label: [ '桌面端', 'Desktop' ], ref: 43, lines: '' },
        ],
      },
      {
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
        topic: [ '音频直通', 'Audio passthrough' ],
        finding: [
          'Android 数字音频直通代码改编自 Moonlight V+。',
          'Adapts Moonlight V+ digital audio passthrough for Android.',
        ],
        links: [
          { label: [ '代码来源', 'Source' ], ref: 7, lines: '#L1-L12' },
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
