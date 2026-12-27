---
description: 在 PC 和 Android V+ 启用实验性 PyroWave，选择 Vulkan 渲染、调整推荐码率并检查实际解码格式。
---

# PyroWave 视频编码

PyroWave 是实验性视频编码选项。准备支持 PyroWave 的 Foundation Sunshine 和匹配的运行组件。先用普通编码连接 Desktop，记下分辨率、帧率和延迟，方便比较。

## PC V+ 设置

1. 使用官方 Windows x64／ARM64、Linux x86_64／ARM64 或 Apple Silicon Mac 构建。Intel Mac 能安装通用 DMG，但不在上述 PyroWave 运行库支持范围内。
2. 在客户端允许硬件解码，渲染器选择 **自动** 或 **Vulkan**。打开串流质量设置，在视频编码器下拉框中选择 **PyroWave**。
3. 先保持 SDR。选好分辨率与帧率，查看推荐码率，确认后主动应用推荐值。普通编码和 PyroWave 各自保存手动码率，切换后请重新看一眼 Mbps。
4. 连接同一应用，打开[性能统计条](./settings.md#stats-bar)，确认编码格式。比较快速转动视角时的解码耗时和丢帧。兼容的 Vulkan 设备可将解码画面直接交给 GPU 渲染。
5. SDR 稳定后，再按显示设备测试 HDR10 或 HLG。若出现解码失败或花屏，改回自动编码并重连。

## Android V+ 的 Vulkan 路径 {#pyrowave}

### 先检查条件

1. 保留一套已验证的 H.264／HEVC 或 AV1、SDR 配置，并记录画面与性能统计。
2. 在 Android 设置中打开 **PyroWave 能力检测**，检查 Vulkan、GPU 呈现模块和当前运行库的要求，保存报告。
3. 能力报告只检查驱动声明，不保证目标窗口、分辨率、HDR 呈现和性能都能工作。GPU 呈现需要 Android 10 及以上、arm64-v8a 与 Vulkan 1.3。SDR 备用路径需要 Vulkan 1.2 及检测页列出的解码功能。
4. 确认主机具备 PyroWave 编码支持和匹配运行组件；这是与客户端 Vulkan 解码配合的路径，不是普通 H.264 的显示滤镜。

### 开启、验证与回退

1. 在客户端视频编解码器设置选择标为实验性的 **PyroWave**，先关闭 HDR 和帧生成，保持原来的基础分辨率／帧率。
2. 重新连接 Desktop，查看实际协商格式。出现“PyroWave 协商失败，已回退”时，记录实际使用的编码，不能按 PyroWave 已成功评价性能。
3. 用持续运动场景观察解码、渲染和丢帧，再比较相同设置下的普通路径。普通 SDR 正常后，才单独验证该版本允许的 HDR 呈现。
4. 黑屏、异常颜色或性能下降时，恢复之前的视频格式，重连确认普通路径恢复，再提供能力报告与双方日志。

Android V+ 的 PyroWave 不支持客户端帧生成。需要[插帧](./advanced-video.md#frame-generation)时先切换到兼容的常规编码。需要动态 HDR 时，按[格式与回退说明](../server/hdr.md#hdr-formats)核对终端输出，HDR10 成功并不能确认 HDR10+ 或 Dolby Vision 动态信息已生效。

[PC 解码条件](https://github.com/qiin2333/moonlight-qt/releases/tag/v6.5.9) · [推荐码率](https://github.com/qiin2333/moonlight-qt/releases/tag/v6.5.11)
