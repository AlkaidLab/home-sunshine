---
description: Android V+ 插帧引擎导入、设备检查、120 Hz 输出与弱网补帧。
---

# 客户端插帧与弱网补帧

以下步骤适用于 Android V+ {{release.android}}。先让普通串流稳定，再测试帧生成。

## PyroWave 与插帧 {#pyrowave}

使用 [PyroWave 视频编码](./pyrowave.md)时请关闭插帧。要测试插帧，先切换到设备支持的常规编码并重连。

## 客户端插帧 {#frame-generation}

这项实验功能在客户端生成额外显示帧，不会提高主机游戏实际模拟帧率，也不能消除网络或输入瓶颈。

### 准备设备与引擎

1. 在 **设置 → 解锁开发者功能** 按客户端提示完成验证。解锁时需要通过 GitHub 登录并验证项目 Star；基础串流不要求解锁。
2. 进入 **帧生成 → 检查设备支持**。该版要求 Android 10+、64 位 ARM 与 Vulkan 1.1 等条件；仍以检测结果和串流实测为准。
3. 从自己 Windows 电脑上已安装的 **Lossless Scaling** 中取得 `Lossless.dll` 并复制到手机，在 **导入插帧引擎文件** 中选择。先检查导入结果，不从不明来源获取 DLL。
4. 选择普通支持路径，关闭 PyroWave，先让真实串流帧率稳定；记录设备温度与解码／渲染耗时。

### 以 120 Hz 输出为例

1. 确认手机系统与屏幕已使用合适的刷新率，将串流请求设为 **60 FPS**，目标输出为 **120 Hz**。
2. 开启 **插帧增强**，从客户端推荐的性能优先配置开始，**下次串流**重新连接生效。
3. 对比开关前后的运动连贯性、边缘伪影、触控感受和设备温度。界面显示更高输出帧率，不等于主机游戏已运行在相同帧率。
4. 有余量再调整插帧画质或渲染比例；不要同时提高串流分辨率和所有质量参数。

“自定义渲染比例”作用于客户端插帧处理，与[主机渲染分辨率比例](./settings.md#render-resolution)不同。黑屏、伪影或发热明显时关闭插帧并重连，必要时回到推荐质量与原串流帧率。

## 弱网补帧 {#adaptive-frame-generation}

**弱网补帧**针对丢帧或接收帧率不稳，尝试把显示补偿到接近目标帧率；它不要求固定使用 60 FPS，也不能补回丢失的输入和网络数据。

先用[ABR／FEC 和网络排查](./settings.md#自动码率与丢包保护-fec)改善链路，再单独试这一项。若画面看起来更顺但操作仍延迟，仍需处理传输瓶颈。关闭后重连验证普通路径，记录效果后决定是否保留。

## 参考

- [Android 12.19.0 发行说明](https://github.com/qiin2333/moonlight-vplus/releases/tag/v12.19.0)
- [Android 功能指南：插帧](https://github.com/qiin2333/moonlight-vplus/blob/v12.19.0/docs/VPLUS_FEATURES.md)
- [Android 12.19.0：设备检测与引擎导入设置](https://github.com/qiin2333/moonlight-vplus/blob/v12.19.0/app/src/main/res/values-zh-rCN/strings.xml)
