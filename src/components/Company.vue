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
        'Choose host hardware and encoders, plan large deployments, and measure how long it takes to get into a game and how quickly it responds.',
      ],
      [
        'Remote workstations',
        'Test small text, pen pressure, file sharing, and peripheral forwarding in design and video editing apps.',
      ],
      [
        'Game development and QA',
        'Run remote playtests to see how resolution, controller choice, and network conditions affect gameplay.',
      ],
      [
        'Phones, tablets, and handhelds',
        'Tune hardware decoding, touch response, and refresh rates for each device. Measure heat and power use during longer sessions.',
      ],
      ['TV and home entertainment', 'Test HDMI output, HDR, surround sound, and controller navigation. Troubleshoot blank screens and audio sync issues.'],
      [
        'Network infrastructure',
        'Measure latency, jitter, and packet loss across regions and carriers. Test routing, acceleration, and relay options.',
      ],
      ['Controllers and haptics', 'Add support for USB and Bluetooth controllers, motion controls, and audio haptics. Tune the timing and intensity of feedback for each device.'],
      ['Silicon and displays', 'Measure how long GPU capture, encoding, decoding, and rendering take. Check color mapping and image quality at high refresh rates.'],
    ]
  : [
      ['云电脑与云游戏', '选择主机和硬件编码方案，规划批量部署。实测玩家从连接到进入游戏要等多久，按下按键后多久能看到响应。'],
      ['远程办公与专业工作站', '在设计和剪辑软件里检查小字是否清晰、笔压是否准确，并测试文件共享和外设转发。'],
      ['游戏研发与测试', '搭建远程试玩环境，复现不同分辨率、手柄和网络条件下的操作差异。'],
      ['手机、平板与掌机', '针对具体机型调试硬件解码、触控和高刷新率，兼顾持续运行时的发热与功耗。'],
      ['电视与家庭娱乐', '逐项验证 HDMI 输出、HDR 显示、环绕声和手柄导航，排查黑屏与音画不同步。'],
      ['网络加速与基础设施', '分析跨地域、跨运营商的时延、抖动与丢包，一起测试选路、加速和中继方案。'],
      ['游戏外设与触觉交互', '适配 USB 和蓝牙输入、体感操控及音频振动，按设备调校反馈时机和力度。'],
      ['芯片与显示技术', '分别测量 GPU 采集、编解码和渲染耗时，检查色彩映射和高刷新率下的显示效果。'],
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
    result.value = en ? 'Email selected. Copy it manually.' : '已选中，请手动复制'
  }
}
</script>
<template>
  <section class="wrap band company">
    <div v-if="page === 'about'" class="prose">
      <h2>{{ en ? 'Could we move the jump button?' : '跳跃键能不能挪一下？' }}</h2>
      <p>
        {{
          en
            ? 'On a tablet, the jump button was just out of reach. And when we played on the living room TV, the monitor in the study stayed on.'
            : '用平板玩游戏，拇指总差一点才够得着跳跃键。换到客厅的电视上玩，书房的显示器又一直亮着。'
        }}
      </p>
      <p>
        {{
          en
            ? 'That’s why we made touch controls movable and added a virtual display. Many of the changes we make to Sunshine, its drivers, and the Moonlight clients start with a player telling us what got in the way.'
            : '于是，我们让玩家自己拖动按键，也加了虚拟显示器，关掉电脑屏幕照样能玩。如今，玩家提到的这些小麻烦，常常是我们改进 Sunshine、驱动和客户端的起点。'
        }}
      </p>
    </div>
    <div v-if="page === 'business'" class="prose">
      <h2>{{ en ? 'What’s causing the stutter?' : '画面为什么会卡？' }}</h2>
      <p>
        {{
          en
            ? 'We’ve helped launch cloud PC services and adapted streaming software for TVs and phones. When a game stutters, we measure how long each frame takes to capture, encode, transmit, decode, and display.'
            : '我们参与过云电脑服务的开发和部署，也为多个品牌的电视和手机适配过串流软件。比如遇到画面卡顿，我们会逐帧测量采集、编码、传输、解码和显示各用了多久。'
        }}
      </p>
      <p>
        {{
          en
            ? 'That helps us tell whether the network is dropping packets, the device is struggling to keep up, or frames are waiting to be displayed. Email us the device model, what you’re trying to do, and where you’re running into trouble.'
            : '对照这些数据，就能判断是网络丢包、设备处理不过来，还是画面在排队等着显示。来信时，请告诉我们设备型号、使用场景和想解决的问题。'
        }}
      </p>
      <div class="links">
        <span>{{ en ? 'Contact: ' : '联系方式：' }}<a ref="address" :href="'mailto:' + email">{{ email }}</a></span>
        <button @click="copy" aria-live="polite">{{ result || (en ? 'Copy email' : '复制邮箱') }}</button>
      </div>
    </div>
    <div id="stats" class="metrics">
      <strong>{{ en ? '3 years of development' : '持续开发 3 年' }}</strong>
      <strong>{{ en ? '5,000+ user issues resolved' : '帮助用户解决了 5,000 多个问题' }}</strong>
      <strong>{{ en ? '17K+ GitHub stars' : '超过 1.7 万个 GitHub Star' }}</strong>
      <strong>{{ en ? '1.4M+ GitHub downloads' : 'GitHub 下载量超过 140 万次' }}</strong>
    </div>
    <p class="hint">
      {{
        en
          ? 'We count downloads of files still available on GitHub Releases. Downloads from CNB, AppGallery, and other sources are excluded.'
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
      <h2>{{ en ? 'How we can help' : '合作方向' }}</h2>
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
              ? 'We can help you add streaming to a device or track down lag in a cloud PC or remote workstation.'
              : '我们可以帮你为电视、手机和手柄适配串流，也能一起排查云电脑和远程工作站的延迟问题。'
          }}
        </p>
        <span>{{ en ? 'Contact: ' : '联系方式：' }}<a :href="'mailto:' + email">{{ email }}</a></span>
      </div>
      <a :href="home + 'business/'" class="action">{{ en ? 'Explore partnerships' : '合作方向' }} →</a>
    </div>
  </section>
</template>
