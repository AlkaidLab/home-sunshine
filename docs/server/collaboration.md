---
description: 配置文本、图片和文件剪贴板，管理只读共享目录和访问权限。
---

# 剪贴板与文件传输

这些能力把客户端与主机的桌面工作流连接起来，需要兼容的主机与客户端，并先完成配对。先查[平台支持](../getting-started/features.md)，再按下面的客户端范围操作。

## 文本与图片剪贴板 {#clipboard}

1. 在主机保持 Foundation 桌面控制面板运行，查看 **剪贴板同步** 工具的状态。若提示本地代理未运行，先重开控制面板；若服务配置强制关闭，先按对应配置恢复允许。
2. Android V+ 在设置中分别开启 **同步剪贴板文本**、**同步剪贴板图片**；PC V+ 使用其剪贴板同步选项。文本与图片同步分别控制，请按需要开启。
3. 开始串流，在客户端复制一段测试文本并粘贴到主机记事本，再从主机复制另一段文字粘贴回客户端。
4. 再用小图片测试。PC V+ 支持双向 PNG 图片同步。Android V+ {{release.android}} 请先测试从本机发送图片到主机；主机图片回传 Android 的兼容性尚未确认。

Android 的系统剪贴板访问与应用前后台限制也会影响表现。主机工具显示已激活后仍不同步时，检查客户端类型、复制格式及当前会话；先用纯文本排除图片格式问题。大截图会增加流量，先用小图。

同步的复制内容会离开当前设备，包括密码或验证码。结束工作时关闭不需要的同步选项，重新连接后验证停止同步；同步范围是设备剪贴板，请留意复制内容中的私人信息。

## 在两台电脑之间复制文件 {#file-clipboard}

偶尔传一份存档或一组截图时，直接复制文件即可。要长期浏览主机目录，使用下方的只读共享。

1. 在支持文件剪贴板的 Foundation Sunshine 和桌面控制面板上启用剪贴板同步，保持面板运行。用 Windows 或 macOS 的 PC V+ 连接 Desktop，确认文本能双向复制。
2. 在客户端的资源管理器或 Finder 中复制一个小文件，切到主机桌面，在可写的测试目录里粘贴。Windows 使用 Ctrl+C 和 Ctrl+V，Mac 本地使用 Command+C 和 Command+V。
3. 打开目标文件确认内容，再反向复制一个文件夹。Windows 在粘贴时传输内容，传输完成前请保留源文件，复制其他内容会中止原传输。Mac 接收主机文件时要允许自动下载并等下载完成，才能在 Finder 中粘贴。
4. 传输结束后关闭不需要的同步选项。撤销共享或断开串流后，已粘贴的副本仍保留在目标设备。

文件剪贴板不会改变共享目录的只读权限。只有文字能粘贴时，见[文件传输排查](../troubleshooting/transfers.md#clipboard)。

## 共享主机文件夹给 PC V+ {#files}

以下步骤适用于 **Foundation 桌面控制面板 + PC V+**。通过该入口添加的共享文件夹为**只读模式**：客户端可以读取共享文件，不能修改或删除主机文件。

1. 在 Windows 主机的桌面 GUI **设置 → 文件夹共享** 中选择 **添加／选择文件夹**，选一个专门的测试目录，放入小文本文件。
2. 检查列表中的路径、只读状态和已配对设备范围。界面支持单独授权时只开放给需要的设备；若显示“所有已配对设备”，应按这个实际范围判断。
3. PC V+ 连接主机后，从悬浮菜单的 **主机文件** 入口查看共享。跨平台挂载方式受系统与客户端运行环境影响，不要求所有系统出现同一个盘符。
4. 打开或读取测试文件，再试着写入，确认只读限制。主机上未共享的目录不应因此可访问。
5. 在主机列表 **撤销共享**，重新访问或重连确认授权已撤销。撤销访问不会收回客户端之前已经读取或复制的文件。

可选的资源管理器 **通过 Sunshine 共享** 右键入口也创建只读共享。共享请使用“文件夹共享”入口；“文件”配置页用于设置 `apps.json`、证书等路径。共享目录受 symlink／junction 等重解析路径限制，目录不可用时先换普通测试目录。

## 把 Android USB 外设转发到主机 {#usb-forwarding}

要让 Windows 直接使用手机接入的外设，请按 [USB 转发与自动共享](./usb-forwarding.md)安装组件、授权并释放设备。使用 iPad 通过数据线连接电脑，请看 [USB 有线串流](./usb-stream.md)。

## 参考

- [Windows 文件剪贴板](https://github.com/qiin2333/moonlight-qt/releases/tag/v6.5.9)与 [macOS 文件剪贴板](https://github.com/qiin2333/moonlight-qt/releases/tag/v6.5.11)
- [Foundation：桌面协作](https://github.com/AlkaidLab/foundation-sunshine/blob/04d9188a5da6985e6d2423040e8ded903d7f0365/docs/zh-CN/features.md#桌面协作与连接管理)
- [PC V+ 6.6.2 协议与串流能力](https://github.com/qiin2333/moonlight-qt/blob/v6.6.2/README.md)
- [GUI 文件共享与 USB 的范围说明](https://github.com/qiin2333/sunshine-control-panel/blob/6b5b810722fc589558a82d7aa0f5b3b087e540ea/src/renderer/desktop/i18n/zh.js)
- [Android 12.19.0：剪贴板设置](https://github.com/qiin2333/moonlight-vplus/blob/v12.19.0/app/src/main/res/values-zh-rCN/strings.xml)与[USB 转发状态说明](https://github.com/qiin2333/moonlight-vplus/blob/v12.19.0/app/src/main/res/values-zh/usb_forwarding.xml)
