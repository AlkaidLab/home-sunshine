---
description: 为手机、电视、掌机及远程桌面选择首次串流参数，并根据网络和性能调整。
---

# 按场景选择配置

完成[首次配对](./index.md)后，先用 **1080p、60 FPS、10 Mbps、SDR、立体声 / Opus** 连接 Desktop。编码用自动，兼容性有问题时改 H.264。保存这组参数，方便随时恢复。

| 使用场景 | 第一步 | 怎么判断 |
| --- | --- | --- |
| 手机玩动作游戏 | 先保持 60 FPS，打开[性能统计](../clients/settings.md#打开性能统计) | 转动视角时没有丢帧，再尝试 120 FPS，屏幕与主机都要跟得上 |
| 电视玩单机游戏 | 打开电视游戏模式，先比较 10 和 20 Mbps | 画面稳定后再试 HEVC、[HDR](../server/hdr.md) 和多声道 |
| iPad 在电脑旁使用 | 通过 [VoidLink 有线连接](../server/usb-stream.md) | 关闭 Wi-Fi 后仍能发现主机、配对并操作桌面 |
| 手机远程办公 | 使用[虚拟屏](../server/display.md)匹配长宽比，再调整 Windows 缩放 | 检查文字大小、指针定位和[剪贴板](../server/collaboration.md) |
| 外网或拥挤 Wi-Fi | 先降到 720p、60 FPS，再按网络情况降低码率 | 查看抖动和丢包，分别测试[自动码率和 FEC](../clients/settings.md#自动码率与丢包保护-fec) |

每次只改一个选项，重连后在同一场景对比。卡顿从哪一步开始，就先撤销那一步。基础配置也不稳定时，按[性能排查](../troubleshooting/performance.md)检查。
