import records from '../archive/timeline.json' with { type: 'json' }

export const projects = {
  'foundation-sunshine': 'Foundation Sunshine',
  'moonlight-vplus': 'Moonlight V+',
  'moonlight-qt': 'Moonlight V+ PC',
  'zako-vdd': 'ZakoVDD',
}

// Stable GitHub identifiers double as fragment IDs. Release credits follow the changelog.
const stories = {
  'foundation-sunshine-471': [
    '为 HDR 串流增加 HLG 编码', 'Adding HLG encoding for HDR streams',
    '在原有 PQ 编码之外，客户端可以请求 HLG，让主机按另一条亮度曲线编码 HDR 画面。',
    'Clients can request Hybrid Log-Gamma (HLG) alongside the existing PQ option, giving the host a second way to encode HDR brightness.',
  ],
  'moonlight-qt-75': [
    '让大图跨过剪贴板的单包限制', 'Moving large images across the clipboard',
    '一张 PNG 很容易超过控制通道的单包上限。电脑端改用 HTTPS 上传大图，只在控制通道里传取图凭据。',
    'A PNG can easily exceed the control packet limit. The desktop client uploads large images over HTTPS and sends a small reference through the control channel.',
  ],
  'foundation-sunshine-633': [
    '主机接手大块剪贴板数据', 'Giving clipboard data a separate route',
    '配合电脑端的改动，主机提供上传和取回接口。两端凭同一个标识符交换大图，不再受 65,500 字节的单帧限制。',
    'Matching the desktop change, the host provides upload and download endpoints. Both ends use the same identifier to exchange images larger than the 65,500-byte frame limit.',
  ],
  'foundation-sunshine-875': [
    '让 HLG 跟随屏幕亮度', 'Matching HLG to the display',
    '同一幅高光在不同屏幕上能有多亮？主机按采集屏幕的峰值调整转换曲线，虚拟屏则采用客户端映射的亮度。',
    'The host adjusts its HLG curve to the peak brightness of the captured display. Virtual displays use brightness values mapped from the client.',
  ],
  'moonlight-vplus-507': [
    '在高通设备上保留逐帧 HDR10+ 信息', 'Keeping HDR10+ metadata on Qualcomm devices',
    '部分高通解码器在两组选项同时启用时会丢失动态元数据。客户端保留画面排序，停用冲突的输出同步选项。',
    'Two decoder options together could strip per-frame metadata. The Android client keeps picture ordering and drops the conflicting output fence settings.',
  ],
  'moonlight-qt-209': [
    '用反向隧道转发 USB 外设', 'Forwarding USB devices through a reverse tunnel',
    '电脑端把设备共享交给系统的 USB/IP 服务，通过配对证书核对主机，再用 TLS 隧道转发数据。',
    'The desktop client delegates device sharing to the platform USB/IP service, checks the paired host certificate and forwards traffic through a TLS tunnel.',
  ],
  'moonlight-vplus-617': [
    '让功放识别安卓盒子的杜比数字信号', 'Helping receivers recognize Dolby Digital',
    '部分电视盒会把 AC3 转成 PCM。遇到这种情况，可以手动开启 IEC 61937 兼容输出，原有通路仍可回退。',
    'Some TV boxes convert AC3 to PCM before it reaches the receiver. An optional IEC 61937 mode gives users another path while keeping the original output as a fallback.',
  ],
  'moonlight-qt-242': [
    'Linux 客户端接入 USB 转发', 'Extending USB forwarding to Linux',
    '沿用反向隧道，Linux 端通过发行版提供的 usbip-host 和 usbipd 共享外设，并从系统设备列表识别共享状态。',
    'Linux clients reuse the reverse tunnel with the distribution’s usbip-host module and usbipd service. The client reads sharing status from sysfs.',
  ],
  'foundation-sunshine-1118': [
    '在画质和丢包保护之间动态分配带宽', 'Sharing bandwidth between video and loss recovery',
    '主机按会话调整前向纠错（FEC）比例。冗余包和视频共用目标码率，客户端也可以指定固定比例。',
    'The host adjusts forward error correction (FEC) per session. Recovery packets share the video bitrate budget, and clients can request a fixed ratio.',
  ],
  'moonlight-qt-256': [
    '把纠错比例交给玩家选择', 'Choosing a recovery mode on the desktop',
    '下次连接时可以跟随主机、自动调整或固定纠错比例。设置独立于自动码率，方便单独比较网络表现。',
    'For the next connection, follow the host, choose automatic protection or set a fixed percentage. Adaptive bitrate remains a separate control.',
  ],
  'foundation-sunshine-1129': [
    '网络恢复后，把带宽还给画面', 'Returning bandwidth to video after recovery',
    '旧的丢包记录会让纠错持续占用带宽。主机改用十秒滚动窗口，同时区分没有反馈和确实没有丢包。',
    'Old packet losses could keep consuming bandwidth. A ten-second window lets them expire and distinguishes missing feedback from measured zero loss.',
  ],
  'foundation-sunshine-1155': [
    '只在虚拟屏会话期间开启垂直同步', 'Limiting VSync changes to virtual display sessions',
    '可选设置让主机在游戏启动前临时开启 NVIDIA 全局垂直同步。最后一个相关会话结束时恢复原设置，并保留用户中途的修改。',
    'An opt-in setting enables NVIDIA global VSync before the game starts. When the last relevant session ends, the host restores prior settings and respects manual changes.',
  ],
  'zako-vdd-v0.18.0': [
    '让虚拟屏声明杜比视界能力', 'Advertising Dolby Vision on a virtual display',
    '用户可以配置虚拟显示器的 EDID，决定它是否向系统声明支持杜比视界。',
    'A configurable EDID lets users decide whether the virtual display reports Dolby Vision support to the operating system.',
  ],
  'zako-vdd-v0.18.1': [
    '把客户端亮度同步到虚拟屏', 'Matching virtual display brightness to the client',
    '上一版可以声明显示能力，这一版继续把客户端的 HDR 和杜比视界亮度同步到显示器描述中。',
    'Building on the display capability setting, the driver now reflects the client’s HDR and Dolby Vision brightness in the display description.',
  ],
  'foundation-sunshine-1387': [
    '在 SDR 屏幕上看清 HDR 桌面的高光', 'Fitting HDR highlights onto an SDR screen',
    'Windows 主机按 BT.2446 方法 B 压缩高光，再将颜色转换到客户端协商的色域。相同输入不再随系统 SDR 白色滑块变化。',
    'Windows hosts compress highlights with BT.2446 Method B and map color to the negotiated gamut. Identical input stays consistent as the Windows SDR white slider moves.',
  ],
  'foundation-sunshine-1467': [
    '避免纠错刚撤掉就再次丢包', 'Keeping protection when recovery masks losses',
    '冗余包补回数据时，反馈可能看起来一切正常。主机会记住保护期间的最高损失估计，延长观察时间再撤掉冗余。',
    'Recovery packets can hide continuing losses. The host retains the peak loss estimate during protection and waits longer before reducing redundancy.',
  ],
  'foundation-sunshine-1385': [
    '复制文件夹，粘贴时才传内容', 'Transferring folders only when pasted',
    '在主机和客户端之间双向复制文件或文件夹时，先交换名称和大小。真正粘贴时再传内容，系统进度框显示传输状态。',
    'Copying files or folders in either direction sends names and sizes first. The transfer starts on paste, with progress shown by the operating system.',
  ],
  'moonlight-qt-306': [
    '让文件落在选好的目录', 'Pasting files into the chosen folder',
    'Windows 客户端接入双向文件剪贴板，可以直接在目标文件夹粘贴，同时兼容旧版的单文件发送。',
    'The Windows client joins the two-way file clipboard. Users can paste into a chosen folder and still receive single files from older hosts.',
  ],
  'moonlight-vplus-1069': [
    '让贴边按钮更容易点中', 'Making screen-edge controls easier to tap',
    '绝对鼠标模式下，手指稍微点出画面也能命中边缘。缓冲区宽 24 dp，三指缩放等本地手势仍然优先。',
    'In absolute mouse mode, a 24 dp margin maps near misses back to the picture edge. Local gestures such as three-finger zoom still take priority.',
  ],
  'foundation-sunshine-1755': [
    '修复 HDR Vivid 首次连接时的过曝', 'Correcting overexposure on the first HDR Vivid connection',
    '屏幕刚启动时可能只报告 80 尼特。主机会校验 HLG 采集峰值，也能识别首次轮询前已恢复的亮度。',
    'A display can briefly report only 80 nits at startup. The host validates the HLG capture peak and detects brightness recovery even before the first poll.',
  ],
  'foundation-sunshine-1772': [
    '让 DualSense 触觉数据连续传输', 'Pipelining DualSense haptics',
    '对协商支持的 USB 转发连接，主机提前读取手柄报告，允许多批触觉数据同时在途。其余连接保留原有转发方式。',
    'On compatible USB tunnels the host reads controller reports ahead and allows several batches of haptic data in flight. Other connections keep the standard forwarding path.',
  ],
  'moonlight-qt-351': [
    '在 Mac 耳机上听到环绕声方位', 'Hearing surround sound through Mac headphones',
    '新增原生 CoreAudio 渲染器，借助苹果空间音频在耳机和内置扬声器上播放 5.1、7.1 和 7.1.4 声道串流。',
    'A native CoreAudio renderer uses Apple spatial audio to play 5.1, 7.1 and 7.1.4 streams through headphones and built-in speakers.',
  ],
  'moonlight-vplus-1108': [
    '两只蓝牙手柄各自保留触觉反馈', 'Keeping feedback on two Bluetooth controllers',
    '安卓端用输入设备描述符区分两只 DualSense，让双人同玩时两边都能用自适应扳机和触觉反馈。',
    'Android input descriptors distinguish two connected DualSense controllers so both players can use adaptive triggers and haptic feedback.',
  ],
  'zako-vdd-55': [
    '重连时区分新旧虚拟屏', 'Telling a new virtual display from its predecessor',
    'Windows 11 可能复用旧显示器的句柄。驱动为每次创建分配序号，挡住上一次连接迟到的画面和 HDR 回调。',
    'Windows 11 can reuse a display handle. A new sequence number on each creation keeps late swap-chain and HDR callbacks away from the replacement display.',
  ],
  'zako-vdd-v0.18.5': [
    '发布 Windows 11 虚拟屏重连修复', 'Shipping the Windows 11 reconnection fixes',
    '这一版带上了新旧显示器隔离修复，还整理了共享通道的生命周期，让驱动可以回收空闲资源。',
    'This driver release includes the display isolation fix, repairs the shared channel and lets the driver reclaim idle resources.',
  ],
}

function readRecord(id) {
  const source = records[id]
  const copy = stories[id]
  const project = id.slice(0, id.lastIndexOf('-'))
  const sha = source.merge_commit_sha
  return {
    id, project, copy, sha,
    time: source.published_at ?? source.merged_at,
    opened: source.created_at,
    url: source.html_url,
    tag: source.tag_name,
    author: source.tag_name ? source.body.match(/by @([\w-]+)/)[1] : source.author,
    commit: sha && source.html_url.replace(/pull\/\d+$/, 'commit/' + sha),
  }
}

// A milestone keeps its place on the timeline when later refinements are added.
function milestone(id, ids, copy) {
  const entries = ids.map(readRecord).sort((a, b) => a.time.localeCompare(b.time))
  return {
    id, copy, entries,
    time: entries[0].time,
    projects: [...new Set(entries.map(entry => entry.project))],
    authors: [...new Set(entries.map(entry => entry.author))],
  }
}

export const milestones = [
  milestone('hlg', ['foundation-sunshine-471', 'foundation-sunshine-875', 'foundation-sunshine-1755'], [
    'HLG 高动态范围串流', 'HLG streaming',
    '主机增加 HLG 编码后，我们继续按屏幕亮度调整画面，修复了 HDR Vivid 首次连接时偶尔过曝的问题。',
    'After adding HLG encoding, we matched brightness to the display and corrected occasional overexposure when starting an HDR Vivid stream.',
  ]),
  milestone('image-clipboard', ['moonlight-qt-75', 'foundation-sunshine-633'], [
    '跨设备复制大图', 'Copying large images between computers',
    '在一台电脑上复制截图，直接在另一台粘贴。主机和电脑客户端为大图开辟了单独的传输通道。',
    'Copy a screenshot on one computer and paste it on the other. The host and desktop client use a separate transfer channel for large images.',
  ]),
  milestone('android-hdr10-plus', ['moonlight-vplus-507'], [
    '安卓端的 HDR10+ 动态亮度', 'Dynamic HDR10+ brightness on Android',
    '部分高通设备会在解码时丢掉每帧的亮度信息。调整解码设置后，画面可以随场景明暗变化。',
    'A decoder adjustment preserves the brightness information for each frame on affected Qualcomm devices, letting HDR10+ adapt as scenes change.',
  ]),
  milestone('usb-forwarding', ['moonlight-qt-209', 'moonlight-qt-242'], [
    '跨平台 USB 外设转发', 'USB forwarding across platforms',
    '外设插在手边的电脑上，远端主机也能使用。电脑端接入反向 USB/IP 隧道，随后把设备共享扩展到 Linux。',
    'Use a USB device plugged into the computer beside you on the remote host. A reverse USB/IP tunnel brought device sharing to Windows and later Linux.',
  ]),
  milestone('dolby-digital', ['moonlight-vplus-617'], [
    '电视盒的杜比数字音频直通', 'Dolby Digital passthrough on TV boxes',
    '遇到安卓电视盒自动转换音频格式时，玩家可以切换输出模式，让功放直接识别杜比数字信号。',
    'When an Android TV box converts audio automatically, an optional output mode helps the receiver recognize the original Dolby Digital signal.',
  ]),
  milestone('dynamic-fec', ['foundation-sunshine-1118', 'moonlight-qt-256', 'foundation-sunshine-1129', 'foundation-sunshine-1467'], [
    '动态前向纠错（FEC）', 'Adaptive forward error correction (FEC)',
    '网络丢包时，主机分出一部分带宽保护画面。链路恢复后再逐步把带宽还给视频，减少反复卡顿。电脑端也可以手动设定纠错比例。',
    'The host reserves bandwidth for recovery when packets go missing. It waits for sustained improvement before returning bandwidth to video to avoid repeated stalls. Desktop users can also set a fixed ratio.',
  ]),
  milestone('virtual-vsync', ['foundation-sunshine-1155'], [
    '虚拟屏按需开启垂直同步', 'VSync for virtual display sessions',
    '玩家可以只在虚拟屏串流期间开启 NVIDIA 垂直同步，结束后无需手动改回桌面设置。',
    'Players can enable NVIDIA VSync for virtual display sessions and leave the host to restore desktop settings afterward.',
  ]),
  milestone('virtual-hdr', ['zako-vdd-v0.18.0', 'zako-vdd-v0.18.1'], [
    '虚拟屏匹配客户端的 HDR 显示能力', 'Matching virtual HDR displays to the client',
    '虚拟屏可以向系统报告杜比视界支持情况，并同步客户端的亮度，让主机知道远端屏幕能显示多亮。',
    'The virtual display reports Dolby Vision support and mirrors the client’s brightness so the host knows how bright the remote screen can get.',
  ]),
  milestone('hdr-to-sdr', ['foundation-sunshine-1387'], [
    '把 HDR 桌面串流到 SDR 屏幕', 'Streaming HDR desktops to SDR screens',
    '主机保持 HDR 开启，普通屏幕也能看清亮部细节。调整 Windows 桌面的 SDR 白色亮度时，同一画面的转换结果保持一致。',
    'Keep HDR on at the host and preserve highlights on an SDR screen. Adjusting the Windows SDR white level no longer changes the conversion for the same input.',
  ]),
  milestone('file-clipboard', ['foundation-sunshine-1385', 'moonlight-qt-306'], [
    '双向复制文件和文件夹', 'A two-way clipboard for files and folders',
    '在主机或 Windows 客户端复制文件，到另一端选好目录再粘贴。只有粘贴时才开始传输，复制后改变主意也不占用大笔带宽。',
    'Copy files on the host or Windows client and choose a destination on the other computer. The transfer starts only when you paste, saving bandwidth if you change your mind.',
  ]),
  milestone('touch-edges', ['moonlight-vplus-1069'], [
    '触屏操作更容易点中边角', 'Reaching the edges of a touchscreen',
    '用手机控制远端鼠标时，手指稍微越过画面也能点中贴边的按钮，三指缩放照常使用。',
    'When controlling the remote pointer from a phone, a tap just outside the picture can still reach an edge button. Three-finger zoom stays available.',
  ]),
  milestone('dualsense', ['foundation-sunshine-1772', 'moonlight-vplus-1108'], [
    'DualSense 手柄的触觉反馈', 'DualSense haptic feedback',
    '主机改进了 USB 转发时的触觉数据传输。安卓端也能区分两只蓝牙手柄，让双人同玩时双方都能感受扳机阻力和振动。',
    'The host improved haptic delivery over USB forwarding. Android also distinguishes two Bluetooth controllers so both players can feel trigger resistance and vibration.',
  ]),
  milestone('spatial-audio', ['moonlight-qt-351'], [
    'Mac 上的空间音频', 'Spatial audio on Mac',
    '戴上耳机或使用 Mac 内置扬声器，就能在支持环绕声的串流中听出脚步和环境音的方向。',
    'With a surround stream, Mac headphones or built-in speakers can convey the direction of footsteps and ambient sounds.',
  ]),
  milestone('virtual-reconnect', ['zako-vdd-55', 'zako-vdd-v0.18.5'], [
    '虚拟屏断线重连更稳定', 'More reliable virtual display reconnections',
    '快速断开再连接时，旧会话的画面更新可能干扰新屏幕。Windows 11 驱动现在会区分每次创建的虚拟屏，隔离迟到的更新。',
    'After a quick reconnect, late updates from the previous session could reach the new display. The Windows 11 driver now identifies each display separately to keep those updates out.',
  ]),
].sort((a, b) => b.time.localeCompare(a.time))
