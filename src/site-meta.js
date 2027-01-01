/**
 * 站点级 SEO 元信息，供客户端（App.vue）与构建脚本（scripts/*.mjs）共用。
 * 这里只依赖纯 JS，Node 可以直接 import，避免两边各写一份导致漂移。
 */

export const SITE_URL = 'https://www.alkaidlab.com'
export const ogImageFor = () => `${SITE_URL}/share-logo.png`

export const LANGUAGES = ['zh', 'en']

/** 每种语言对应的入口路径，同时也是 hreflang / canonical 的依据。 */
export const LANG_PATHS = {
  zh: '/',
  en: '/en/',
}

export const HTML_LANG = {
  zh: 'zh-CN',
  en: 'en',
}

export const siteMeta = {
  zh: {
    title: 'AlkaidLab 瑶光流梦 · 基地串流官网｜Foundation Sunshine 与 Moonlight V+',
    description:
      '用 Foundation Sunshine（Sunshine 基地版）和 Moonlight V+，在手机、平板或电视上玩 Windows 电脑游戏。下载应用，按教程配对，了解如何设置 HDR、虚拟显示器和远程麦克风。',
    keywords:
      'AlkaidLab,瑶光流梦,游戏串流,Sunshine,Moonlight,HDR串流,虚拟显示器,远程串流,游戏流媒体,串流服务端',
    ogLocale: 'zh_CN',
    ogLocaleAlternate: 'en_US',
    siteName: '瑶光流梦',
  },
  en: {
    title: 'AlkaidLab · PC Game Streaming with Foundation Sunshine & Moonlight V+',
    description:
      'Stream games from your Windows PC to your phone, tablet, or TV with Foundation Sunshine and Moonlight V+. Download the apps, pair your devices, and set up HDR, a virtual display, or a remote microphone.',
    keywords:
      'AlkaidLab,Sunshine,game streaming,Moonlight,HDR streaming,virtual display,remote play,self-hosted game stream',
    ogLocale: 'en_US',
    ogLocaleAlternate: 'zh_CN',
    siteName: 'AlkaidLab Sunshine',
  },
}

// Both domains serve the same static build; .com is canonical for every language.
// Pages redirects .html to extensionless URLs; keep internal legacy links intact.
export const absoluteUrl = (path = '/') => {
  const pathname = (path.startsWith('/') ? path : `/${path}`).replace(/\.html$/, '')
  return `${SITE_URL}${pathname}`
}

/** 结构化数据：这是一个可下载的 Windows 软件，用 SoftwareApplication 最贴切。 */
export const buildJsonLd = (lang) => {
  const meta = siteMeta[lang]
  const url = absoluteUrl(LANG_PATHS[lang])

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: meta.siteName,
      alternateName: lang === 'zh' ? 'AlkaidLab Sunshine' : '瑶光流梦',
      description: meta.description,
      url,
      image: ogImageFor(lang),
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Windows 10 22H2 or later',
      softwareRequirements:
        lang === 'zh'
          ? '支持硬件编码的显卡（Intel VAAPI / AMD VCE 1.0+ / NVIDIA NVENC），4GB 以上内存'
          : 'A GPU with hardware encoding (Intel VAAPI / AMD VCE 1.0+ / NVIDIA NVENC) and 4GB+ RAM',
      downloadUrl: 'https://github.com/AlkaidLab/foundation-sunshine/releases/latest',
      softwareHelp: absoluteUrl(lang === 'en' ? '/docs/en/' : '/docs/'),
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'CNY',
      },
      author: {
        '@type': 'Organization',
        name: 'AlkaidLab',
        url: SITE_URL,
      },
      isBasedOn: 'https://github.com/LizardByte/Sunshine',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: meta.siteName,
      url,
      inLanguage: HTML_LANG[lang],
      publisher: {
        '@type': 'Organization',
        name: 'AlkaidLab',
        url: SITE_URL,
        logo: ogImageFor(lang),
      },
    },
  ]
}
