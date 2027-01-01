// 首页新增区块的中英文文案；产品链接复用 App.vue 中的客户端数据。
export const showcaseContent = {
  zh: {
    stories: '开发手记',
    storiesSubtitle: '手柄振动怎么调，平板黑屏怎么查，开发者在这里写下了调试过程。',
    read: '阅读全文',
    items: [
      { category: '开发手记', title: '什么时候该让手柄振动？', description: '手机和手柄同时连接时，怎么分配触觉反馈？这篇手记聊聊振动的强弱、节奏和停顿。', url: '/docs/haptics-dev-journal-zh.html' },
      { category: '开发手记', title: '开启杜比视界后，平板为什么黑屏？', description: '我们在联想「无极」平板上排查黑屏，分别测试了 Profile 8.1 和 8.4 的原生输出。', url: '/docs/dolby-vision-dev-journal-zh.html' },
      { category: '研发进展 · 2026 年 7 月 23 日', title: '手柄支持与自研触觉 SDK', description: '为什么要自己写触觉 SDK？我们打算支持哪些设备？', url: '/docs/razer-haptics-sdk-announcement-zh.html' },
    ],
  },
  en: {
    stories: 'Developer journal',
    storiesSubtitle: 'How we fine-tuned controller feedback and found out why a tablet screen went black.',
    read: 'Read in Chinese',
    items: [
      { category: 'Developer journal', title: 'When should a controller vibrate?', description: 'How we decide which device should vibrate, how strong the feedback should be, and when it should stop.', url: '/docs/haptics-dev-journal-zh.html' },
      { category: 'Developer journal', title: 'Why did the screen go black with Dolby Vision on?', description: 'We traced the problem on a Lenovo tablet and tested native output for Dolby Vision Profiles 8.1 and 8.4.', url: '/docs/dolby-vision-dev-journal-zh.html' },
      { category: 'Development update · July 23, 2026', title: 'Controller support and our haptics SDK', description: 'Why we decided to build our own haptics SDK and which devices we plan to support.', url: '/docs/razer-haptics-sdk-announcement-zh.html' },
    ],
  },
}
