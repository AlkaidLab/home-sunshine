---
description: 按用途查找基地版特色功能，了解 Foundation Sunshine、Android V+、PC V+ 和其他客户端的平台与组件条件。
---

# 功能与平台支持

完成[第一次串流](./index.md)后，从下面选一项增强功能。按使用场景选择教程，并先确认主机、客户端和组件条件。各章提供配置、验证和恢复步骤。

不确定从哪里开始？先按[手机、电视和远程桌面的推荐配置](./presets.md)建立一套稳定设置。

## 按你想做的事查找

也可以打开<a target="_self" href="/features/">官网功能中心</a>搜索功能。下表的「Windows 主机」表示在运行游戏的电脑上配置，其他平台指接收画面的设备。点击功能名称，直接查看操作步骤。

- **在电视上玩，书房保持熄屏**　先[配置虚拟屏](../server/display.md#screen-off)，再测试[手柄输入](../server/audio-input.md#基础手柄输入)。退出游戏后检查原显示器是否恢复。
- **用手机玩没有触控支持的游戏**　先[创建王冠布局](../clients/crown.md#create)，只放移动和一个动作键。验证这两个键后，再[导入或分享完整布局](../clients/crown.md#share)。
- **从笔记本处理工作站文件**　临时取一个文件用[文件剪贴板](../server/collaboration.md#file-clipboard)，经常查阅资料用[只读目录](../server/collaboration.md#files)。需要改稿时，先保存本地副本。
- **出门后画面时好时坏**　先查[直连与中继](../server/network.md#直连与中继的区别)，然后[定位卡顿](../troubleshooting/performance.md#latency-check)。确认是网络波动后，再调[自动码率和丢包保护](../clients/settings.md#自动码率与丢包保护-fec)。

<!-- feature-index -->

## 如何阅读平台支持

以下说明适用于 Foundation Sunshine **{{release.host}}**、Android V+ **{{release.android}}** 和 PC V+ **{{release.pc}}**。主机、桌面控制面板和可选组件分别更新，配置时请同时确认各自版本及组件状态。

- **支持**：所列版本提供对应功能，使用前请确认教程中的硬件、权限与连接条件。
- **需配套组件**：还需指定驱动、硬件、配套主机或第三方服务。先检查教程列出的条件。
- **实验性**：建议在普通串流稳定后单独测试，并保留原设置以便恢复。
- **兼容性待确认**：该客户端的功能入口或行为尚未确认，请先使用已有指南的路径。
- **不支持**：所列版本或视频路径明确不提供该功能；升级前可查看目标版本说明。

### Android V+ 与 PC V+

下表的扩展均指连接兼容的 **Foundation Sunshine**。普通 Sunshine 可以提供基础串流，不能自动获得所有基地版扩展。

| 功能 | Android V+ {{release.android}} | PC V+ {{release.pc}} |
| --- | --- | --- |
| 主机显示控制、麦克风回传 | 支持 | 支持 |
| ABR、FEC | 支持 | 支持 |
| 文本剪贴板 | 支持，双向 | 支持，双向 |
| 图片剪贴板 | 支持，手机图片发往主机 | 支持，双向 PNG 图片 |
| [触控与悬浮球](../clients/input.md) | 三指平移缩放、三击动作 | 使用桌面悬浮菜单 |
| [10 位 SDR](../clients/settings.md#sdr10) | HEVC 或 AV1 | 同名开关兼容性待确认 |
| [性能统计条](../clients/settings.md#stats-bar) | 使用性能浮窗 | 可编辑，部分设备显示文字 |
| [Apple 空间音频](../clients/spatial-audio.md) | 不适用 | macOS 多声道 |
| [文件剪贴板](../server/collaboration.md#file-clipboard) | 兼容性待确认 | Windows、macOS 双向复制 |
| USB 有线串流（VoidLink 协议） | 不支持 | 不支持 |
| [DualSense 蓝牙物理触觉](../clients/controllers.md#pc-dualsense) | 兼容性待确认 | Windows，需支持的主机 |
| [DualSense 扬声器](../clients/controllers.md#pc-dualsense) | 兼容性待确认 | Windows、macOS，USB 有线 |
| 主机文件访问 | 兼容性待确认 | 支持；桌面控制面板只读共享 |
| 王冠与社区布局 | 支持 | 兼容性待确认 |
| USB 设备转发 | 实验性；ARMv7 实机支持仍待验证 | 支持，依赖客户端系统组件 |
| PyroWave | 实验性 Vulkan 路径 | 实验性，Windows、Linux、Apple Silicon Mac |
| PyroWave 帧生成 | 不支持 | 兼容性待确认 |
| 客户端插帧 | 实验性；普通支持路径，需设备检查与引擎 | 暂无对应配置指南 |

### 其他系统与客户端

| 项目 | 安装与入门 | 增强功能如何判断 |
| --- | --- | --- |
| PC V+ 的 Windows／macOS／Linux 包 | [下载、架构与运行库](../clients/desktop.md) | 同一项目也会受系统挂载、驱动和硬解能力限制 |
| macOS Enhanced | [独立客户端安装](../clients/desktop.md#macos) | 使用独立的菜单、快捷键与扩展功能 |
| 鸿蒙 NEXT 月光薇薇 | [安装与显示能力](../clients/harmony-apple.md#鸿蒙-next) | HLG／HDR Vivid 需配套主机、解码及显示路径，使用前请验证设备兼容性 |
| VoidLink／其他 Apple 客户端 | [iPhone、iPad 与 Apple TV](../clients/harmony-apple.md#apple-devices) | iPhone、iPad 用 VoidLink 可走 USB 直连。Apple TV 请使用网络连接 |
| 普通 Moonlight | 对应平台的基础串流 | 剪贴板、USB、超级指令等扩展需另查对应客户端支持范围 |

## 开启后如何确认

每次只增加一项功能，保存原配置。先看主机的组件与当前会话状态，再看客户端的实际格式、性能数据或外设行为，最后测试断开重连及结束后的恢复。设置开关和能力检测可用于准备配置，最终请以实际画面、声音或外设行为确认效果。

找不到入口时，先核对项目名、版本和教程标注的平台；[故障排查](../troubleshooting/index.md)保留了普通 SDR 对照配置。无需为了尝试所有功能同时安装全部组件。

## 参考

- [Foundation Sunshine 功能说明](https://github.com/AlkaidLab/foundation-sunshine/blob/04d9188a5da6985e6d2423040e8ded903d7f0365/docs/zh-CN/features.md)
- [Android {{release.android}} 功能指南](https://github.com/qiin2333/moonlight-vplus/blob/v{{release.android}}/docs/VPLUS_FEATURES.md)与[兼容说明](https://github.com/qiin2333/moonlight-vplus/blob/v{{release.android}}/docs/COMPATIBILITY.md)
- [PC V+ {{release.pc}} 增强说明](https://github.com/qiin2333/moonlight-qt/blob/v{{release.pc}}/README.md)
