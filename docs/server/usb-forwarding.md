---
description: 将 Android 或 PC 上的 USB 设备交给 Windows 使用，设置按电脑自动共享，区分手动 USB/IP 挂载。
---

# USB 外设转发

将手柄等外设插到手机或客户端电脑上，串流时让电脑直接识别它。要用数据线传输整个串流会话，请看 [VoidLink 有线串流](./usb-stream.md)。

## 准备主机

1. 保存正在使用 USB 设备的工作并结束活动串流，在桌面 GUI **设备中心 → USB 透传／组件管理** 检查共享 USB 驱动。
2. 按 GUI 提示安装或修复 USB/IP 传输，提示重启时先完成重启，再确认状态就绪。安装过程可能让本机 USB 设备短暂重连。
3. 开启 **允许已配对客户端转发 USB 设备**，保存后按提示重启 Sunshine。WebUI 的输入设置也可能提供同一配置入口。
4. 使用客户端自动发现的转发端口；不要把 Moonlight 转发通道与高级“手动 USB/IP”端口混用。

## 从 PC V+ 转发外设

1. 配对完成后，在**客户端电脑**的设置中打开 **启用 USB 设备转发**。
2. Windows 客户端检查 usbipd-win 是否已安装、服务是否运行。Linux 客户端按发行版安装 USB/IP 工具（usbip-utils 或 linux-tools）。Mac 上若设备正被本机占用，先退出使用它的应用。
3. 开始串流，打开 **USB 设备**，选择测试外设并共享。只授权目标设备，按系统提示确认管理员权限。在主机设备管理器中确认它已出现。
4. 用完点 **停止共享**，刷新列表并在客户端本机测试。需要游戏语音时，直接开启[麦克风回传](./audio-input.md)，无需转发整个麦克风设备。

## 把 Android USB 外设转发到主机 {#usb-forwarding}

Android V+ 的 USB 转发仍为实验性功能。需要 Android 9 或更高版本及 ARM64 或 ARMv7 设备。ARMv7 设备的兼容性尚未完成实机验证。主机需提供运行时 USB 转发配置及可用的 USB/IP 接收组件。

### 选择设备并验证

1. 将一个普通测试外设接到 Android，确认它在本机可用；先与目标 Sunshine 主机完成配对。
2. 打开客户端的 **USB 外设／USB 共享** 面板，对当前主机启用转发，核对 **共享到** 的主机名称。
3. 选择外设，点 **共享到电脑**，接受 Android 对这台设备的 USB 授权。
4. 等待“连接已建立”，再在 Windows 设备管理器和目标应用确认设备可用；客户端显示成功并不替代主机的实际使用验证。
5. 点 **停止共享**，确认 Windows 中的挂载释放、Android 恢复本机使用，再测试正常结束串流后的恢复。

共享期间设备交由主机使用，不应同时让 Android 本地手柄驱动占用。该版不支持转发蓝牙 USB 适配器；多个相同厂商／产品 ID 的设备还可能受 Android 设备区分限制。出现等待授权、主机不可用或挂载失败时，保留面板错误信息，并检查对应权限与组件状态。

### 只让指定电脑自动接管

先手动共享一次。确认电脑名称和外设后，在该设备的选项里开启 **自动与此电脑共享**。结束串流，确认外设恢复本地使用，再连接同一台主机检查是否自动挂载。如果 Android 询问 USB 权限，仍需确认。

临时借用其他电脑时，保留手动共享。取消自动连接时，先关闭该设备的自动共享，再点 **停止共享**。若释放失败，见[设备占用排查](../troubleshooting/transfers.md#device)。

### 手动 USB/IP 是另一条路径

GUI 的高级区域可以挂载可信导出主机明确开放的设备。这条手动连接独立于串流，**不会随串流退出自动释放**，应在主机的“已挂载到本机”中手动释放。标准 USB/IP 本身不提供额外加密与客户端认证，只在可信局域网或受控 VPN 中使用。

共享 USB 驱动也可能供 HD Haptics 或实验性麦克风后端使用。排查时先停止设备共享并保存错误信息，再按组件提示修复，保留其他功能需要的驱动。

## 参考

- [PC V+ USB 设备与组件提示](https://github.com/qiin2333/moonlight-qt/blob/v6.6.2/app/languages/qml_zh_CN.ts)
- [Foundation：桌面协作](https://github.com/AlkaidLab/foundation-sunshine/blob/04d9188a5da6985e6d2423040e8ded903d7f0365/docs/zh-CN/features.md#桌面协作与连接管理)
- [PC V+ 6.6.2 协议与串流能力](https://github.com/qiin2333/moonlight-qt/blob/v6.6.2/README.md)
- [GUI 文件共享与 USB 的范围说明](https://github.com/qiin2333/sunshine-control-panel/blob/6b5b810722fc589558a82d7aa0f5b3b087e540ea/src/renderer/desktop/i18n/zh.js)
- [Android 12.19.0 界面](https://github.com/qiin2333/moonlight-vplus/blob/v12.19.0/app/src/main/res/values-zh-rCN/strings.xml)与[USB 转发状态说明](https://github.com/qiin2333/moonlight-vplus/blob/v12.19.0/app/src/main/res/values-zh/usb_forwarding.xml)
