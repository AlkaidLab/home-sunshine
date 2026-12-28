---
description: 用 VoidLink 和 USB 数据线连接 Windows 与 iPhone 或 iPad，在没有 Wi-Fi 时配对和串流。
---

# USB 有线串流

用 iPhone 或 iPad 在电脑旁玩游戏时，可以用数据线传输画面、声音和输入。Foundation Sunshine {{release.host}} 对接的是 **VoidLink**。Android 和 PC V+ 暂不支持这条直连方式。想把手机上的手柄交给 Windows 使用，请看 [USB 外设转发](./usb-forwarding.md)。

## 在 Windows 上开启

1. 准备能传输数据的 USB 线，在 Windows 服务列表中确认 **Apple Mobile Device Service** 已安装并运行。先让 Windows 识别解锁后的设备，在自己的电脑上确认设备的信任提示。
2. 结束正在进行的串流。在主机浏览器中打开 Sunshine 管理页，进入 **主机设置 → 网络**，打开 **启用 USB 有线串流**。首次安装时它默认关闭。
3. 保存并应用，然后**重启 Sunshine**。重新打开管理页，确认开关仍处于开启状态。

## 用 iPad 完成第一次连接

1. 安装带 USB 入口的 [VoidLink](../clients/harmony-apple.md#apple-devices)，用数据线直连电脑。
2. 在 VoidLink 主机页点 **USB**，选择这台电脑。首次配对时，把 iPad 显示的 PIN 填入电脑上 Sunshine 的 **PIN 码** 页面。
3. 打开 **Desktop**，拖动一个窗口、播放一段声音。确认输入、画面和声音都能持续更新。

<SunshineTip title="薇薇的验线技巧">
  <p>连接前先在 iPad 设置里关闭 Wi-Fi，再从 USB 入口选主机。这样连首次发现和 PIN 配对也可以一起验证。</p>
</SunshineTip>

## 切回无线

先保存游戏并断开会话，再拔线、打开 Wi-Fi，从局域网主机列表连接。长期不用有线模式时，关闭主机开关并保存、重启 Sunshine。只有充电提示或列表为空时，按[有线连接排查](../troubleshooting/transfers.md)检查。

[VoidLink 与 Windows 连接说明](https://github.com/AlkaidLab/foundation-sunshine/blob/v2026.1202.61647.%E6%9D%82%E9%B1%BC/docs/usb-stream-tunnel.md)
