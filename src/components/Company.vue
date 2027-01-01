<script setup vapor>
import { ref } from 'vue'
import { pagePath } from '../pages.js'
const props = defineProps({ lang: String, page: String })
const en = props.lang === 'en'
const home = pagePath(props.lang)
const industries = en
  ? [
      [
        'Cloud PCs and gaming',
        'Plan host capacity, hardware encoding and deployment. Test the first session under realistic network loads.',
      ],
      [
        'Remote workstations',
        'Check text clarity, pen input, shared folders and device forwarding in real creative workflows.',
      ],
      [
        'Game development and QA',
        'Set up remote playtests and isolate differences in resolution, controllers and latency.',
      ],
      [
        'Phones and tablets',
        'Tune hardware decoding, touch response, thermals and battery use for specific models.',
      ],
      ['TV and home entertainment', 'Verify HDMI, HDR, surround sound and controller navigation across devices.'],
      [
        'Network infrastructure',
        'Explore acceleration and relay partnerships using cross-carrier latency, jitter and loss traces.',
      ],
      ['Controllers and haptics', 'Adapt USB and Bluetooth input, motion controls and audio-driven feedback.'],
      ['Silicon and displays', 'Investigate GPU capture, frame pacing, color mapping and high refresh rates.'],
    ]
  : [
      ['云电脑与云游戏', '从主机选型、硬件编码到批量部署，验证用户从首次连接到进入游戏的等待时间和操作响应。'],
      ['远程办公与专业工作站', '围绕设计与剪辑流程，验证小字号清晰度、手写笔压感、文件共享和外设转发。'],
      ['游戏研发与测试', '搭建远程试玩环境，复现不同分辨率、手柄和网络条件下的操作差异。'],
      ['手机、平板与掌机', '针对具体机型调试硬件解码、触控和高刷新率，兼顾持续运行时的发热与功耗。'],
      ['电视与家庭娱乐', '逐项验证 HDMI 输出、HDR 显示、环绕声和手柄导航，排查黑屏与音画不同步。'],
      ['网络加速与基础设施', '分析跨地域、跨运营商的时延、抖动与丢包，寻求智能选路、加速与中继合作。'],
      ['游戏外设与触觉交互', '适配 USB 和蓝牙输入、体感操控及音频振动，按设备调校反馈时机和力度。'],
      ['芯片与显示技术', '沿 GPU 采集、编解码和终端渲染定位瓶颈，验证色彩映射与高刷显示效果。'],
    ]
const email = 'alkaidlab@sky-hua.xyz'
const result = ref('')
const address = ref(null)
async function copy() {
  try {
    await navigator.clipboard.writeText(email)
    result.value = en ? 'Copied' : '已复制'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(address.value)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    result.value = en ? 'Selected, copy manually' : '已选中，请手动复制'
  }
}
</script>
<template>
  <section class="wrap band company">
    <div v-if="page === 'about'" class="prose">
      <h2>{{ en ? 'It started with “almost.”' : '总觉得，还差一点。' }}</h2>
      <p>
        {{
          en
            ? 'The game looked great on a tablet, but the jump button was just out of reach. The living room TV worked, but the monitor in the study stayed lit.'
            : '躺在沙发上玩游戏，平板画面够清楚了，跳跃键却总差半个指头才够得着。好不容易把游戏搬到客厅，回头一看，书房的屏幕还亮着。'
        }}
      </p>
      <p>
        {{
          en
            ? 'Those small annoyances led us to movable touch controls and virtual displays. Today we work on hosts, drivers and clients, often starting with a single report from a player.'
            : '这些小麻烦，让我们琢磨怎么让按键跟着拇指走，怎么让电脑关掉显示器还能串流。从主机端、虚拟设备驱动到各平台客户端，许多改进都始于玩家的一句「能不能再方便一点？」'
        }}
      </p>
    </div>
    <div v-if="page === 'business'" class="prose">
      <h2>{{ en ? 'Talk to our engineers' : '与 AlkaidLab 团队合作' }}</h2>
      <p>
        {{
          en
            ? 'We have worked on cloud PC development and launch, from technology choices and deployment to user experience and marketing. To investigate stutter, we compare capture, encoding, transport, decoding and display timings across regions and networks.'
            : '我们曾深度参与云电脑项目的研发与商业落地，从技术选型、系统部署、产品体验优化到市场推广，为合作伙伴提供完整方案。遇到跨地域连接卡顿，我们会对照采集、编码、传输、解码和显示耗时，判断问题来自网络丢包、设备性能还是画面排队。'
        }}
      </p>
      <p>
        {{
          en
            ? 'We have also tuned video, controls, audio and hardware compatibility across multiple TV and leading phone brands. Send us your target devices, usage scenario and the problem you want to solve.'
            : '我们还为多个电视品牌及主流手机品牌的设备做过深度适配，重点改善画面表现、操作响应、音频体验和硬件兼容性。欢迎带上目标设备、使用场景和当前遇到的问题，直接和我们聊聊。'
        }}
      </p>
      <div class="links">
        <span>{{ en ? 'Contact: ' : '联系方式：' }}<a ref="address" :href="'mailto:' + email">{{ email }}</a></span>
        <button @click="copy" aria-live="polite">{{ result || (en ? 'Copy email' : '复制邮箱') }}</button>
      </div>
    </div>
    <div id="stats" class="metrics">
      <strong>{{ en ? '3 years of development' : '持续研发 3 年' }}</strong>
      <strong>{{ en ? '5,000+ user issues resolved' : '协助解决 5,000+ 个用户问题' }}</strong>
      <strong>{{ en ? '17K+ GitHub Stars' : '1.7 万+ GitHub Stars' }}</strong>
      <strong>{{ en ? '1.4M+ GitHub downloads' : '140 万+ 次 GitHub 下载' }}</strong>
    </div>
    <p class="hint">
      {{
        en
          ? 'Downloads count remaining GitHub release assets only. CNB and AppGallery are excluded.'
          : '下载量仅统计 GitHub Releases 现存版本的附件下载次数，不含 CNB、华为应用市场等其他渠道。'
      }}
      <a v-if="page !== 'stats'" :href="home + 'stats/'">{{ en ? 'Star history' : '查看 Star 趋势' }} →</a>
    </p>
    <p v-if="page === 'stats'">
      {{
        en
          ? 'Separately, the HarmonyOS client has over 170,000 AppGallery downloads.'
          : '月光薇薇在华为应用市场的累计下载量超过 17 万次，未计入上述 GitHub 下载量。'
      }}
    </p>
    <template v-if="page === 'business'">
      <h2>{{ en ? 'Industry solutions' : '行业应用与解决方案' }}</h2>
      <div class="tiles industries">
        <article v-for="item in industries" :key="item[0]">
          <h3>{{ item[0] }}</h3>
          <p>{{ item[1] }}</p>
        </article>
      </div>
      <div class="links">
        <a class="action" :href="'mailto:' + email">{{ en ? 'Contact us' : '联系团队' }} ↗</a>
      </div>
    </template>
    <div v-else class="links">
      <a href="https://github.com/AlkaidLab">GitHub ↗</a>
      <a :href="home + '#sponsors'">{{ en ? 'Sponsor us' : '赞助我们' }}</a>
      <a v-if="!page" :href="home + 'about/'">{{ en ? 'Our story' : '团队故事' }}</a>
    </div>
    <div v-if="!page || page === 'about'" class="callout">
      <div>
        <h2>{{ en ? 'Work with AlkaidLab' : '与 AlkaidLab 合作' }}</h2>
        <p>
          {{
            en
              ? 'Building a cloud PC or a new device? Talk to our streaming engineers.'
              : '做云电脑、远程工作站，或想让电视、手机和手柄更好地支持串流？欢迎和我们聊聊。'
          }}
        </p>
        <span>{{ en ? 'Contact: ' : '联系方式：' }}<a :href="'mailto:' + email">{{ email }}</a></span>
      </div>
      <a :href="home + 'business/'" class="action">{{ en ? 'Explore solutions' : '行业应用与解决方案' }} →</a>
    </div>
  </section>
</template>
