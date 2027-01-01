import records from '../archive/timeline.json' with { type: 'json' }

export const projects = {
  'foundation-sunshine': 'Foundation Sunshine',
  'moonlight-vplus': 'Moonlight V+',
  'moonlight-qt': 'Moonlight V+ PC',
  'zako-vdd': 'ZakoVDD',
}

// Stable GitHub identifiers double as fragment IDs. Release credits follow the changelog.
const stories = {
  'foundation-sunshine-347': [
    '把实时码率调整扩展到 AMD', 'Live bitrate changes on AMD',
    '主机为 AMF 编码器增加串流中的码率调整。',
    'AMF encoders can now apply bitrate changes during a session.',
  ],
  'foundation-sunshine-494': [
    '为 HLG 补充元数据', 'Adding metadata to HLG',
    '主机为 HLG 视频附加 HDR Vivid 和静态 HDR 元数据。',
    'The host attaches HDR Vivid and static HDR metadata to HLG streams.',
  ],
  'foundation-sunshine-541': [
    '在 NVENC 编码时写入动态元数据', 'Dynamic metadata in NVENC',
    '主机通过 SEI 消息写入 HDR10+ 或 HDR Vivid 动态元数据。',
    'The host embeds HDR10+ or HDR Vivid dynamic metadata in SEI messages.',
  ],
  'foundation-sunshine-620': [
    '接入剪贴板同步协议', 'Connecting the clipboard bridge',
    '主机将剪贴板桥接服务接入串流协议，向客户端声明同步能力。',
    'The host connects the clipboard bridge to the streaming protocol and advertises sync support.',
  ],
  'moonlight-qt-67': [
    '双向同步文字', 'Two-way text sync',
    '电脑端通过控制通道与主机交换剪贴板文字。',
    'The desktop client exchanges clipboard text with the host over the control channel.',
  ],
  'moonlight-vplus-296': [
    '安卓端同步文字和图片', 'Text and images on Android',
    '安卓端加入文字与 PNG 图片的剪贴板同步逻辑。',
    'Android adds clipboard handling for text and PNG images.',
  ],
  'moonlight-qt-74': [
    '电脑端同步 PNG 图片', 'PNG sync on desktop',
    '电脑端加入 PNG 图片的双向复制。',
    'The desktop client adds two-way PNG clipboard support.',
  ],
  'foundation-sunshine-643': [
    '接通大图传输接口', 'Connecting the large transfer endpoints',
    '主机在 nvhttp 中注册剪贴板数据的上传与下载路由。',
    'The host registers clipboard upload and download routes in nvhttp.',
  ],
  'foundation-sunshine-950': [
    '主机模拟 DualSense', 'DualSense emulation on the host',
    'Windows 主机加入可选的 DualSense 模拟和触觉反馈处理。',
    'Windows hosts gain optional DualSense emulation and haptic feedback processing.',
  ],
  'moonlight-vplus-501': [
    '传递自适应扳机效果', 'Routing adaptive trigger effects',
    '安卓端把自适应扳机指令传给 DualSense 手柄。',
    'Android forwards adaptive trigger commands to the DualSense controller.',
  ],
  'moonlight-vplus-515': [
    '通过 USB 音频传递触觉信号', 'Haptics over USB audio',
    '安卓端把触觉反馈的 PCM 数据送到有线手柄。',
    'Android sends haptic PCM data to a wired controller.',
  ],
  'moonlight-vplus-524': [
    '试验蓝牙输出', 'Experimental Bluetooth output',
    '安卓端增加直接向蓝牙 DualSense 发送输出报告的路径。',
    'Android adds a direct path for sending output reports to a DualSense over Bluetooth.',
  ],
  'foundation-sunshine-1017': [
    '主机接入 USB/IP 桥接', 'USB/IP bridge on the host',
    '主机加入带身份验证的 USB/IP 桥接服务。',
    'The host adds an authenticated USB/IP bridge.',
  ],
  'moonlight-qt-204': [
    '电脑端接入 USB 桥接', 'Desktop USB bridge',
    '电脑端增加 USB 设备发现和桥接会话管理。',
    'The desktop client adds USB device discovery and bridge session management.',
  ],
  'foundation-sunshine-1034': [
    '主机改用反向隧道', 'Reverse tunnel on the host',
    '主机将原有桥接服务替换为反向隧道端点。',
    'Reverse tunnel endpoints replace the earlier bridge service on the host.',
  ],
  'moonlight-qt-219': [
    '接入 macOS 后端', 'A macOS backend',
    'macOS 客户端通过辅助进程接入 usbipdcpp。',
    'The macOS client connects to usbipdcpp through a helper process.',
  ],
  'moonlight-vplus-483': [
    '安卓端处理 HDR10+', 'HDR10+ on Android',
    '安卓端跟踪 HDR10+ 元数据并接入解码流程。',
    'Android tracks HDR10+ metadata and passes it to the decoder.',
  ],
  'zako-vdd-41': [
    '允许配置杜比视界声明', 'Configurable Dolby Vision declaration',
    '驱动加入可选的 EDID 能力声明，默认关闭。',
    'The driver adds an optional Dolby Vision EDID declaration, disabled by default.',
  ],
  'zako-vdd-42': [
    '同步客户端亮度', 'Synchronizing client luminance',
    '驱动根据客户端亮度更新 HDR 与杜比视界声明。',
    'The driver updates HDR and Dolby Vision declarations using client luminance.',
  ],
  'zako-vdd-57': [
    '隔离交换链会话', 'Isolating swap-chain sessions',
    '驱动隔离不同会话的交换链，并在导出画面时检查会话状态。',
    'The driver isolates swap chains by session and checks session state before exporting frames.',
  ],
  'moonlight-vplus-295': [
    '安卓端接入音频直通', 'Audio passthrough on Android',
    '安卓端加入 AC3 和 E-AC3 直通渲染器。',
    'Android adds a passthrough renderer for AC3 and E-AC3.',
  ],
  'foundation-sunshine-621': [
    '主机接入音频直通', 'Audio passthrough on the host',
    '主机增加 AC3、E-AC3 和 PCM S16 的协商与传输。',
    'The host negotiates and transports AC3, E-AC3 and PCM S16 audio.',
  ],
  'moonlight-vplus-9': [
    '在主机列表切换预设', 'Switch presets from the PC list',
    '安卓端可保存并应用多组配置，包括分辨率、帧率、码率和 HDR 设置。',
    'Android users can save and apply profiles with resolution, frame rate, bitrate and HDR settings.',
  ],
  'foundation-sunshine-78': [
    '主机读取客户端的显示模式', 'Honoring display choices on the host',
    '启动串流时，主机根据客户端传来的模式调整显示器配置。',
    'The host uses the display mode sent by the client when starting a session.',
  ],
  'moonlight-qt-1': [
    '电脑端增加屏幕模式选择', 'Adding display modes on desktop',
    '可以把指定屏幕设为主屏，也可以选择只启用这块屏幕。',
    'Set the selected screen as primary or make it the only active display.',
  ],
  'moonlight-vplus-119': [
    '安卓端选择串流屏幕', 'Picking a screen on Android',
    '主机连接多台显示器时，安卓端可以列出屏幕名称并选择要串流的一块。',
    'On multi-monitor hosts, Android can list the displays by name and select one for streaming.',
  ],
  'moonlight-qt-4': [
    '单独设置远端分辨率和帧率', 'Separate remote resolution and frame rate',
    '电脑端可单独指定远端显示器的分辨率和刷新率，保留独立的串流参数。',
    'The desktop client can request a separate resolution and refresh rate for the remote display.',
  ],
  'moonlight-qt-25': [
    '按比例缩放串流分辨率', 'Scaling the video stream',
    '客户端按所选比例调整串流宽高，并将尺寸对齐到 8 的倍数。',
    'The client scales the video dimensions by the selected ratio and rounds them down to multiples of eight.',
  ],
  'foundation-sunshine-144': [
    '让主机接收麦克风音频', 'Receiving microphone audio',
    '主机接入来自客户端的麦克风音频流，增加接收和处理逻辑。',
    'The host added a receive path to process microphone audio from the client.',
  ],
  'moonlight-vplus-20': [
    '从安卓设备回传语音', 'Sending voice from Android',
    '安卓客户端可以采集本机麦克风的声音并传回主机。',
    'Android can capture sound from its microphone and send it to the host.',
  ],
  'moonlight-qt-15': [
    '电脑端接入麦克风回传', 'Bringing microphone forwarding to desktop',
    '电脑端加入麦克风设置和音频发送逻辑。',
    'The desktop client added microphone controls and an audio send path.',
  ],
  'moonlight-vplus-64': [
    '在安卓采集端消除回声', 'Reducing echo on Android',
    '设备支持时，客户端可在录音阶段调用安卓系统的回声消除功能。',
    'On supported devices, the client can apply Android echo cancellation during recording.',
  ],
  'foundation-sunshine-193': [
    '主机处理实时码率变更', 'Applying bitrate changes on the host',
    '主机增加码率变更事件，并接入 NVENC 编码器的参数调整。',
    'A new host event passes bitrate changes to the NVENC encoder.',
  ],
  'moonlight-vplus-22': [
    '在安卓串流菜单调整码率', 'An Android bitrate slider',
    '安卓端加入码率滑块，可以在串流时把新设定发送给主机。',
    'A slider in the streaming menu sends a new bitrate to the host during play.',
  ],
  'moonlight-vplus-32': [
    '用手柄调节滑块', 'Moving the slider with a controller',
    '打开码率调节界面后，可用方向键左右调整数值。',
    'In the bitrate dialog, press left or right on the directional pad to adjust the value.',
  ],
  'moonlight-vplus-36': [
    '新增触控轮盘', 'Adding a touch wheel',
    '玩家可以在布局编辑器中配置轮盘按键，在游戏中呼出轮盘。',
    'Players can configure a wheel in the layout editor and open it during play.',
  ],
  'moonlight-vplus-39': [
    '轮盘支持组合键', 'Adding key combinations',
    '轮盘可以配置组合键，方便在触屏上触发多键操作。',
    'A wheel selection can trigger a shortcut that normally takes several keys.',
  ],
  'foundation-sunshine-237': [
    '接入 DSU 体感服务', 'Adding the DSU motion server',
    '主机把手柄运动数据通过 DSU 协议提供给兼容应用。',
    'The host exposes motion samples to compatible software over DSU.',
  ],
  'foundation-sunshine-248': [
    '托盘菜单加入配置管理', 'Settings management in the tray',
    '系统托盘加入配置导入、导出和还原入口。',
    'The system tray gained commands to import, export and restore settings.',
  ],
  'moonlight-vplus-128': [
    '扩展安卓 USB 手柄驱动', 'Extending Android USB drivers',
    '加入 DualShock 4 和 DualSense 的 USB 驱动，并改进已有的 Switch Pro 支持。',
    'New USB drivers support DualShock 4 and DualSense, alongside improvements to the existing Switch Pro driver.',
  ],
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
    '在 Windows 上用反向隧道转发 USB 外设', 'USB forwarding through a reverse tunnel on Windows',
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
    '发布可配置的杜比视界声明', 'Shipping configurable Dolby Vision declarations',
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
    time: source.published_at ?? source.implementation.authored_at,
    implementation: source.implementation && source.html_url.replace(/pull\/\d+$/, 'commit/' + source.implementation.sha),
    merged: source.merged_at,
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
  milestone('scene-presets', ['moonlight-vplus-9'], [
    '按场景切换串流设置', 'Streaming presets for different setups',
    '在家用 Wi-Fi 和外出用移动网络时，可以分别保存一套串流参数，切换时不用逐项重设。',
    'Save separate settings for home Wi-Fi and mobile data, then switch without adjusting each option again.',
  ]),
  milestone('display-selection', ['foundation-sunshine-78', 'moonlight-qt-1', 'moonlight-vplus-119'], [
    '从客户端选择主机屏幕', 'Choosing a host display from the client',
    '在电脑端指定串流时怎样安排主机的显示器。后来，安卓端也能列出主机屏幕供玩家选择。',
    'Desktop users could choose how the host arranged its displays. Android later gained a list of host screens to pick from.',
  ]),
  milestone('stream-scaling', ['moonlight-qt-4', 'moonlight-qt-25'], [
    '分开设置桌面与串流画面', 'Separate display and stream settings',
    '主机显示器和串流画面不必使用同一套参数。电脑端后来还支持按比例缩放串流分辨率。',
    'The host display and the stream can use different settings. Desktop clients later gained a scaling control for the stream.',
  ]),
  milestone('microphone-return', ['foundation-sunshine-144', 'moonlight-vplus-20', 'moonlight-qt-15', 'moonlight-vplus-64'], [
    '把身边的麦克风接到远端', 'Using a local microphone on the host',
    '主机接收麦克风音频后，安卓端和电脑端先后接入，安卓端又加入了回声消除。',
    'The host gained microphone audio input, followed by Android and desktop support and echo cancellation on Android.',
  ]),
  milestone('live-bitrate', ['foundation-sunshine-193', 'moonlight-vplus-22', 'moonlight-vplus-32', 'foundation-sunshine-347'], [
    '边玩边调码率', 'Changing bitrate mid-stream',
    '从主机接受码率变更，到安卓端加入滑块和手柄操作，玩家可以在串流中手动调整画质与带宽的取舍。',
    'The host accepts bitrate changes during a session. Android added a slider and controller input so players can adjust bandwidth while playing.',
  ]),
  milestone('wheel-pad', ['moonlight-vplus-36', 'moonlight-vplus-39'], [
    '触控轮盘与组合键', 'Touch wheel and key combinations',
    '安卓端先加入可配置的轮盘按键，随后支持把多个按键组合到一个选项里。',
    'The Android touch wheel started with configurable buttons and soon added key combinations.',
  ]),
  milestone('motion-server', ['foundation-sunshine-237'], [
    '把手柄体感传给模拟器', 'Sharing motion data with emulators',
    '主机加入 DSU 服务，让支持 CemuHook 协议的应用可以接收手柄体感数据。',
    'A DSU server on the host makes controller motion data available to apps that support the CemuHook protocol.',
  ]),
  milestone('settings-backup', ['foundation-sunshine-248'], [
    '从托盘备份主机配置', 'Backing up host settings from the tray',
    '调整主机设置前，可以先导出当前配置，需要时再从托盘菜单恢复。',
    'Export the current host configuration before changing settings and restore it later from the tray.',
  ]),
  milestone('android-usb-gamepads', ['moonlight-vplus-128'], [
    '用 USB 连接更多手柄', 'More USB controllers on Android',
    '安卓端扩展了有线手柄支持，覆盖 DualShock 4、DualSense 和 Switch Pro。',
    'Android expanded wired controller support for DualShock 4, DualSense and Switch Pro.',
  ]),
  milestone('hlg', ['foundation-sunshine-471', 'foundation-sunshine-494', 'foundation-sunshine-875', 'foundation-sunshine-1755'], [
    'HLG 高动态范围串流', 'HLG streaming',
    '主机增加 HLG 编码后，我们继续按屏幕亮度调整画面，修复了 HDR Vivid 首次连接时偶尔过曝的问题。',
    'After adding HLG encoding, we matched brightness to the display and corrected occasional overexposure when starting an HDR Vivid stream.',
  ]),
  milestone('image-clipboard', ['foundation-sunshine-620', 'moonlight-qt-67', 'moonlight-vplus-296', 'moonlight-qt-74', 'foundation-sunshine-633', 'moonlight-qt-75', 'foundation-sunshine-643'], [
    '跨设备同步剪贴板', 'Clipboard sync across devices',
    '主机接入同步协议后，电脑端可以双向复制文字。随后安卓端和电脑端加入 PNG 支持，大图改走单独的传输通道。',
    'The host bridge enabled two-way text sync on desktop. Android and desktop clients later added PNG support, with a separate channel for large images.',
  ]),
  milestone('nvenc-metadata', ['foundation-sunshine-541'], [
    '在 NVENC 编码时加入 HDR10+ 和 HDR Vivid', 'HDR10+ and HDR Vivid in NVENC',
    '主机通过 NVIDIA 编码器把动态元数据写入视频流，供支持相应格式的设备读取。',
    'The host uses the NVIDIA encoder to embed dynamic metadata in the video stream for compatible devices.',
  ]),
  milestone('android-hdr10-plus', ['moonlight-vplus-483', 'moonlight-vplus-507'], [
    '安卓端解码 HDR10+', 'HDR10+ decoding on Android',
    '安卓端接入 HDR10+ 动态元数据，随后修复了部分高通解码器丢失逐帧信息的问题。',
    'Android added HDR10+ metadata handling and later fixed per-frame metadata loss on some Qualcomm decoders.',
  ]),
  milestone('usb-forwarding', ['moonlight-qt-204', 'foundation-sunshine-1017', 'moonlight-qt-209', 'foundation-sunshine-1034', 'moonlight-qt-219', 'moonlight-qt-242'], [
    '远程使用本地 USB 外设', 'Using local USB devices remotely',
    '主机与电脑端先通过桥接转发 USB 设备，随后改用反向 USB/IP 隧道，并陆续接入 macOS 和 Linux 后端。',
    'The host and desktop client started with a USB bridge, then moved to a reverse USB/IP tunnel and added macOS and Linux backends.',
  ]),
  milestone('dolby-digital', ['moonlight-vplus-295', 'foundation-sunshine-621', 'moonlight-vplus-617'], [
    '杜比数字音频直通', 'Dolby Digital passthrough',
    '安卓端与主机加入 AC3 和 E-AC3 直通。针对部分电视盒会把 AC3 转成 PCM 的情况，安卓端后来增加了可选的 IEC 61937 兼容模式。',
    'Android and the host gained AC3 and E-AC3 passthrough. Android later added an optional IEC 61937 mode for TV boxes that convert AC3 to PCM.',
  ]),
  milestone('dynamic-fec', ['foundation-sunshine-1118', 'moonlight-qt-256', 'foundation-sunshine-1129', 'foundation-sunshine-1467'], [
    '动态前向纠错（FEC）', 'Adaptive forward error correction (FEC)',
    '主机在视频和纠错之间分配码率。后续改进中，丢包反复出现时，主机会延长撤除冗余前的观察时间。电脑端也可以指定固定比例。',
    'The host splits the bitrate between video and error correction. With later updates, if losses return soon after protection ends, it waits longer before removing redundancy next time. Desktop clients can also request a fixed ratio.',
  ]),
  milestone('virtual-vsync', ['foundation-sunshine-1155'], [
    '虚拟屏按需开启垂直同步', 'VSync for virtual display sessions',
    '玩家可以只在虚拟屏串流期间开启 NVIDIA 垂直同步，结束后无需手动改回桌面设置。',
    'Players can enable NVIDIA VSync for virtual display sessions and leave the host to restore desktop settings afterward.',
  ]),
  milestone('virtual-hdr', ['zako-vdd-41', 'zako-vdd-v0.18.0', 'zako-vdd-42', 'zako-vdd-v0.18.1'], [
    '虚拟屏的 HDR 与杜比视界能力声明', 'HDR and Dolby Vision declarations for virtual displays',
    '启用可选设置后，虚拟屏可在内置 EDID 中声明杜比视界能力。后续版本还把客户端亮度同步到 HDR 和杜比视界声明中。',
    'An opt-in setting adds a Dolby Vision capability declaration to the built-in EDID. A later update uses client brightness values for both HDR and Dolby Vision metadata.',
  ]),
  milestone('hdr-to-sdr', ['foundation-sunshine-1387'], [
    '改进 HDR 桌面到 SDR 的色彩转换', 'Improving HDR desktop conversion to SDR',
    'Windows 主机按 BT.2446-1 方法 B 将 HDR 高光映射到 SDR 范围。对同一输入，系统的 SDR 白色亮度滑块不再影响转换结果。',
    'Windows hosts use BT.2446-1 Method B to map HDR highlights into the SDR range. For identical input, the conversion no longer varies with the Windows SDR white level.',
  ]),
  milestone('file-clipboard', ['foundation-sunshine-1385', 'moonlight-qt-306'], [
    '双向复制文件和文件夹', 'A two-way clipboard for files and folders',
    '在主机或 Windows 客户端复制文件，到另一端选好目录再粘贴。只有粘贴时才开始传输，复制后改变主意也不占用大笔带宽。',
    'Copy files on the host or Windows client and choose a destination on the other computer. The transfer starts only when you paste, saving bandwidth if you change your mind.',
  ]),
  milestone('touch-edges', ['moonlight-vplus-1069'], [
    '触屏操作更容易点中边角', 'Reaching the edges of a touchscreen',
    '安卓端的绝对鼠标模式将画面边缘的触控范围向外扩展 24 dp，三指平移和缩放等本地手势仍然优先。',
    'In absolute mouse mode on Android, touches up to 24 dp outside the image map to its edges. Local three-finger pan and zoom gestures still take priority.',
  ]),
  milestone('dualsense', ['foundation-sunshine-950', 'moonlight-vplus-501', 'moonlight-vplus-515', 'moonlight-vplus-524', 'foundation-sunshine-1772', 'moonlight-vplus-1108'], [
    'DualSense 模拟与触觉反馈', 'DualSense emulation and haptics',
    '主机加入可选的手柄模拟与触觉反馈。安卓端随后支持自适应扳机和 USB 触觉反馈，后来又修复了两只蓝牙手柄同时使用时的问题。',
    'The host gained optional controller emulation and haptics. Android added adaptive triggers and USB haptics, then fixed feedback when two Bluetooth controllers were connected.',
  ]),
  milestone('spatial-audio', ['moonlight-qt-351'], [
    'Mac 上的空间音频', 'Spatial audio on Mac',
    '电脑端在 macOS 上接入 CoreAudio，使用苹果空间音频将 5.1、7.1 或 7.1.4 声道串流渲染到立体声耳机或内置扬声器。',
    'On macOS, the CoreAudio renderer uses Apple spatial audio to play 5.1, 7.1 or 7.1.4 streams on stereo headphones or built-in speakers.',
  ]),
  milestone('virtual-reconnect', ['zako-vdd-55', 'zako-vdd-57', 'zako-vdd-v0.18.5'], [
    '隔离虚拟屏重建前的旧回调', 'Guarding recreated virtual displays against stale callbacks',
    'Windows 11 驱动为每次创建的虚拟屏分配序号，避免旧交换链的回调误操作已移除或重新创建的屏幕。',
    'On Windows 11, the driver assigns a new sequence number to each display to keep stale swap-chain callbacks from acting on removed or recreated displays.',
  ]),
].sort((a, b) => b.time.localeCompare(a.time))
