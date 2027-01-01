<script setup vapor>
import { ref, shallowRef, watch } from 'vue'
import { useHomeMotion } from './homeMotion.js'
import { features, deviceName } from '../features.js'
import { pagePath } from '../pages.js'
import { docsUrl } from '../docs-links.js'
const props = defineProps({ lang: String })
const en = props.lang === 'en'
const scenes = [
  [
    'display',
    '熄屏串流',
    'Screen off',
    '书房熄了灯，客厅接着玩。',
    'Lights out in the study. Game on in the living room.',
    '在电脑上启用虚拟显示器，关掉书房的屏幕。游戏照常运行，画面继续传到你手里的平板。',
    'Switch to a virtual display and turn off the monitor in your study. The game keeps running on your PC and streaming to your tablet.',
  ],
  [
    'crown',
    '触控',
    'Touch',
    '按键放哪儿，拇指说了算。',
    'Make room for your thumbs.',
    '把刹车键往左挪一点，再把换挡键放进轮盘。王冠布局可以按游戏保存，下一次上车，按键还在老地方。',
    'Move the brake button closer or put your gear shifts on the wheel. Save a Crown layout for each game.',
  ],
  [
    'vibration',
    '音频振动',
    'Haptics',
    '引擎一响，手心一震。',
    'Feel the engine rev.',
    '开启音频振动，手机会跟着引擎声一起振动。踩下油门和松开油门，掌心的感觉也跟着变。',
    'Audio haptics turn changes in sound into vibrations. Feel the engine go from idle to full throttle, even with headphones on.',
  ],
  [
    'pad',
    '手柄',
    'Controller',
    '熟悉的手感，跟着你走。',
    'Bring your favorite controller.',
    '在 Windows 上用蓝牙连接 DualSense，感受游戏里的路面变化。想听见手柄扬声器的声音，换上 USB 线。',
    'On Windows, connect a DualSense over Bluetooth for tactile feedback in compatible games. Use USB for the controller speaker.',
  ],
  [
    'hdr',
    'HDR 画质',
    'HDR',
    '落日够亮，车身的细节也看得清。',
    'Bright skies. Detail in the shadows.',
    '客厅电视和手边的平板，亮度各有不同。分别校准一次，换屏幕时就能沿用各自的设置。',
    'Your TV and tablet have different brightness limits. Calibrate each once and keep its own settings.',
  ],
  [
    'remote',
    '异地连接',
    'Remote play',
    '住进酒店，连回家里的电脑。',
    'Hotel room. Home PC.',
    '出发前先在家完成配对，再通过 EasyTier 等工具组网。电脑留在家里开着，到了酒店就能试着连回去。',
    'Pair at home and set up a private network with a tool like EasyTier. Leave your PC running so you can connect on the road.',
  ],
  [
    'copy-files',
    '桌面协同',
    'Desktop',
    '在工作站上复制，在笔记本上粘贴。',
    'Copy on your workstation. Paste on your laptop.',
    '剪完片子，想把成片带走？用 PC V+ 复制文件，再粘贴到本机文件夹。偶尔传一份文件，省去配置共享目录的步骤。',
    'Finished an edit? Copy the export in PC V+ and paste it into a local folder without setting up a network share.',
  ],
].map(([id, label, englishLabel, title, englishTitle, body, englishBody]) => ({
  ...features.find((f) => f.id === id),
  label: en ? englishLabel : label,
  headline: en ? englishTitle : title,
  description: en ? englishBody : body,
}))
const active = ref(scenes[0])
const demo = shallowRef(null)
const { panel, visible } = useHomeMotion()
let loading = false
async function loadDemo() {
  if (loading || demo.value) return
  loading = true
  try {
    demo.value = (await import('./HomeDemo.vue')).default
  } catch {
    // The setup guides remain usable if the optional illustration fails.
  } finally {
    loading = false
  }
}
watch(visible, (shown) => {
  if (shown) loadDemo()
})
function selectScene(scene) {
  active.value = scene
  loadDemo()
}
</script>
<template>
  <section id="features" class="theater">
    <div class="wrap band">
      <h2>{{ en ? 'Take it for a spin.' : '看看怎么玩。' }}</h2>
      <div ref="panel" class="scene">
        <div class="choices">
          <button
            v-for="scene in scenes"
            :key="scene.id"
            :aria-pressed="active.id === scene.id"
            @click="selectScene(scene)"
          >
            {{ scene.label }}
          </button>
        </div>
        <div class="spotlight">
          <div class="description" aria-live="polite">
            <small>{{ active.platforms.map((d) => deviceName(d, en)).join(' · ') }}</small>
            <h3>{{ active.headline }}</h3>
            <p>{{ active.description }}</p>
            <p v-if="active.id === 'hdr'" class="note">
              {{
                en
                  ? 'Simulated contrast only. This is not HDR output.'
                  : '滑块只演示明暗变化，实际 HDR 效果取决于设备。'
              }}
            </p>
            <div class="links">
              <a v-if="active.id === 'vibration'" class="action" href="/audio-haptics-demo.html"
                >{{ en ? 'Try audio haptics' : '体验音频振动' }} →</a
              >
              <a :href="active.url">{{ en ? 'Setup guide (中文)' : '查看设置教程' }} ↗</a>
            </div>
          </div>
          <component v-if="demo" :is="demo" :scene="active.id" :en="en" />
          <button v-else class="preview" @click="loadDemo">{{ en ? 'Load preview' : '加载交互示意' }}</button>
        </div>
      </div>
      <div id="docs" class="links">
        <a :href="pagePath(lang, 'features')">{{ en ? 'Explore all features' : '探索全部功能' }} →</a>
        <a href="/docs/getting-started/features.html">{{ en ? 'Support matrix (中文)' : '功能与平台支持手册' }}</a>
        <a :href="docsUrl(lang, '/getting-started/')">{{ en ? 'First stream' : '第一次串流' }}</a>
      </div>
    </div>
  </section>
</template>
<style scoped lang="less">
.theater {
  background: #101113;
  color: #f5f5f7;
  --primary-strong: #78e3cf;
  --primary-action: #78e3cf;
  --primary-action-text: #091917;
  --primary-action-hover: #a7efdf;
  h2,
  h3 {
    color: inherit;
  }
  h2 {
    font-size: clamp(34px, 4vw, 58px);
    letter-spacing: -0.04em;
    margin: 0;
  }
  .links a {
    color: var(--primary-strong);
  }
  .links a.action {
    color: var(--primary-action-text);
    padding: 11px 19px;
    border-radius: 99px;
  }
}
.choices {
  display: flex;
  gap: clamp(12px, 3vw, 44px);
  margin: 20px 0 0;
  border-bottom: 1px solid #ffffff29;
  flex-wrap: wrap;
}
.theater .choices button {
  background: none;
  color: #b1b2b8;
  font-size: 16px;
  font-weight: 500;
  padding: 14px 0;
  border: none;
  border-radius: 0;
  position: relative;
  &:focus:not(:focus-visible) {
    outline: none;
  }
  &:hover,
  &[aria-pressed='true'] {
    color: white;
  }
  &[aria-pressed='true']::after {
    content: '';
    position: absolute;
    bottom: -1px;
    height: 2px;
    background: currentColor;
    left: 0;
    right: 0;
  }
}
.spotlight {
  display: grid;
  grid-template-columns: 0.85fr 1.35fr;
  align-items: center;
  gap: 6%;
  margin-block: clamp(32px, 5vw, 72px);
}
.preview {
  aspect-ratio: 1.55;
  color: var(--primary-strong);
}
.description {
  small {
    color: #a9aaae;
    font-weight: 500;
  }
  h3 {
    font-size: clamp(32px, 3.2vw, 48px);
    line-height: 1.21;
    text-wrap: balance;
    letter-spacing: -0.04em;
    margin: 16px 0;
  }
  p {
    color: #bfc0c6;
    font-size: 17px;
  }
  .note {
    font-size: 13px;
  }
}
#docs {
  border-top: 1px solid #ffffff29;
  padding-top: 28px;
}
@media (max-width: 850px) {
  .spotlight {
    grid-template-columns: 1fr;
    gap: 26px;
    margin-block: 28px;
  }
  .theater .choices {
    gap: 0 20px;
    border: none;
  }
  .theater .choices button {
    font-size: 14px;
    padding: 10px 0;
  }
  .description {
    h3 {
      margin: 10px 0;
      font-size: 30px;
    }
    p {
      font-size: 15px;
      line-height: 1.65;
    }
  }
  .description .links {
    margin-top: 12px;
  }
}
</style>
