<script setup vapor>
import { ref, watch } from 'vue'
import art from '../assets/home-stream.svg'
import { useHomeMotion } from './homeMotion.js'

const props = defineProps({ scene: String, en: Boolean })
const { panel, visible } = useHomeMotion()
const active = ref(false)
const level = ref(55)
const pulse = ref(0)
const selected = ref('')
const defaults = [
  [73, 66],
  [87, 47],
  [59, 47],
  [73, 28],
]
const positions = ref(defaults.slice())
function reset() {
  pulse.value = 0
  active.value = false
  level.value = 55
  selected.value = ''
  positions.value = defaults.slice()
}
watch(() => props.scene, reset)

function move(index, x, y) {
  positions.value[index] = [Math.max(8, Math.min(92, x)), Math.max(13, Math.min(87, y))]
}
function drag(event, index) {
  const button = event.currentTarget
  if (!button.hasPointerCapture(event.pointerId)) return
  const rect = button.parentElement.getBoundingClientRect()
  move(index, ((event.clientX - rect.left) * 100) / rect.width, ((event.clientY - rect.top) * 100) / rect.height)
}
function keyboard(event, index) {
  const delta = { ArrowDown: [0, 3], ArrowUp: [0, -3], ArrowLeft: [-3, 0], ArrowRight: [3, 0] }[event.key]
  if (!delta) return
  event.preventDefault()
  const [x, y] = positions.value[index]
  move(index, x + delta[0], y + delta[1])
}
function feedback(key) {
  selected.value = key
  pulse.value++
}
function chooseKey(n) {
  selected.value = String(n)
  active.value = false
}
</script>

<template>
  <div
    ref="panel"
    class="demo"
    role="group"
    :aria-label="en ? 'Interactive illustration' : '交互示意'"
    :class="{ visible, active }"
  >
    <template v-if="scene === 'display'">
      <svg class="stage" viewBox="0 0 460 250" aria-hidden="true">
        <use :href="art + '#monitor'" x="24" y="40" width="252" height="174" />
        <use class="power" :href="art + '#view'" x="30" y="45" width="240" height="135" />
        <path v-if="active" d="M150 95v17m-7-12a15 15 0 1 0 14 0" fill="none" stroke="#597884" stroke-width="3" />

        <use :href="art + '#tablet'" x="222" y="114" width="213" height="124" />
        <g v-if="active">
          <rect x="238" y="128" width="54" height="20" rx="10" fill="#092736" />
          <circle class="signal" cx="248" cy="138" r="4" fill="#63ffcd" />
          <text x="256" y="142" fill="white" font-size="12">LIVE</text>
        </g>
      </svg>
      <div class="controls">
        <span aria-live="polite">{{
          active ? (en ? 'Tablet still playing' : '平板继续串流') : en ? 'Both screens on' : '双屏显示中'
        }}</span>
        <button @click="active = !active">
          {{ active ? (en ? 'Wake monitor' : '点亮电脑屏幕') : en ? 'Turn off monitor' : '关闭电脑屏幕' }}
        </button>
      </div>
    </template>
    <template v-else-if="scene === 'crown'">
      <div class="stage layout">
        <svg viewBox="0 0 460 250" aria-hidden="true">
          <use :href="art + '#view'" width="460" height="259" opacity=".58" />
          <circle cx="91" cy="134" r="55" fill="#12283888" stroke="#ffffffe0" />
          <circle cx="91" cy="134" r="30" fill="#ffffff55" stroke="white" />
        </svg>
        <button
          v-for="(key, n) in ['A', 'B', 'X', 'Y']"
          :key="key"
          class="key"
          :style="{ left: positions[n][0] + '%', top: positions[n][1] + '%' }"
          :aria-label="key + (en ? ' · Move with arrow keys' : ' · 方向键移动')"
          @pointerdown="$event.currentTarget.setPointerCapture($event.pointerId)"
          @pointermove="drag($event, n)"
          @keydown="keyboard($event, n)"
        >
          {{ key }}
        </button>
        <div v-if="active" class="wheel">
          <button v-for="n in [1, 2, 3, 4]" :key="n" @click="chooseKey(n)">
            {{ n }}
          </button>
        </div>
      </div>
      <div class="controls">
        <span>{{ selected ? (en ? 'Key ' : '按键 ') + selected : en ? 'Drag A/B/X/Y' : '拖动按键' }}</span>
        <button @click="active = !active">
          {{ active ? (en ? 'Close' : '收起轮盘') : en ? 'Radial menu' : '展开轮盘' }}
        </button>
        <button @click="reset">{{ en ? 'Reset' : '重置' }}</button>
      </div>
    </template>
    <template v-else-if="scene === 'vibration'">
      <svg class="stage" viewBox="0 0 460 250" aria-hidden="true">
        <g v-for="n in 43" :key="n">
          <rect
            :x="31 + n * 9"
            :y="91 - ((n * 17) % 49)"
            width="5"
            :height="12 + 2 * ((n * 17) % 49)"
            rx="3"
            fill="#6de9de"
            class="wave"
            :style="{ animationDelay: -n * 0.11 + 's' }"
          />
        </g>
        <g class="buzz">
          <rect x="176" y="170" width="108" height="55" rx="12" fill="#102332" stroke="#fff" stroke-width="3" />
          <path d="M195 198h11l5-9 9 22 9-31 9 25 5-7h22" stroke="#69e1d6" stroke-width="3" fill="none" />
          <path
            v-if="active"
            d="M164 185q-7 13 0 25m-12-32q-11 20 0 39m144-32q7 13 0 25m12-32q11 20 0 39"
            fill="none"
            stroke="#6de9de"
            stroke-width="3"
          />
        </g>
      </svg>
      <div class="controls">
        <span>{{ en ? 'Silent visualization' : '静音示意' }}</span>
        <button @click="active = !active">
          {{ active ? (en ? 'Pause' : '暂停') : en ? 'Play waveform' : '播放波形' }}
        </button>
      </div>
    </template>
    <template v-else-if="scene === 'copy-files'">
      <svg class="stage" viewBox="0 0 460 250" aria-hidden="true">
        <g v-for="x in [24, 266]" :key="x" :transform="'translate(' + x + ' 65)'">
          <rect width="170" height="128" rx="12" fill="#e5f6f6" />
          <path d="M0 28h170" stroke="#9dbfca" />
          <circle v-for="n in 3" :key="n" :cx="n * 13 + 4" cy="15" r="3" fill="#438488" />
          <path fill="#1eb2a7" d="M25 51h32l8 8h27v42H25Z" />
          <path fill="#69e1ce" d="M25 101l8-35h67l-8 35z" />
        </g>
        <path class="route" d="M196 131h65" />
        <g v-for="n in active ? 2 : 1" :key="n" :transform="'translate(' + (n === 1 ? 134 : 376) + ' 113)'">
          <g :class="{ transfer: n === 2 }">
            <path d="M0 0h23l12 12v39H0z" fill="white" stroke="#598597" />
            <path fill="#84cec6" d="M22 0v13h13z" />
            <path d="M7 21h20M7 29h20M7 37h13" stroke="#428085" stroke-width="3" />
          </g>
        </g>
      </svg>
      <div class="controls">
        <span aria-live="polite">{{
          active ? (en ? 'Copy complete' : '复制演示完成') : en ? 'Workstation → Laptop' : '工作站 → 笔记本'
        }}</span>
        <button @click="active = !active">
          {{ active ? (en ? 'Reset' : '重置') : en ? 'Simulate copy' : '模拟复制' }}
        </button>
      </div>
    </template>
    <template v-else-if="scene === 'pad'">
      <svg class="stage" viewBox="0 0 460 250" aria-hidden="true">
        <g :class="{ kick: pulse % 2 === 1, rebound: pulse > 0 && pulse % 2 === 0 }">
          <use :href="art + '#pad'" x="70" y="24" width="320" height="200" />
          <path v-if="selected === 'L2'" d="M119 49q16-27 48-4" stroke="#61ffc9" stroke-width="9" fill="none" />
          <path v-if="selected === 'R2'" d="M294 45q32-23 48 4" stroke="#61ffc9" stroke-width="9" fill="none" />
          <circle v-if="selected === '×'" cx="318" cy="122" r="10" fill="#61ffc9" />
        </g>
        <path
          v-if="selected"
          stroke="#52f0dd"
          stroke-width="4"
          fill="none"
          d="M66 130q-18 21-10 49m-5-59q-24 28-12 66m355-56q18 21 10 49m5-59q24 28 12 66"
        />
      </svg>
      <div class="controls">
        <span>{{ en ? 'Try a button' : '试试按键' }}</span>
        <button
          v-for="key in ['L2', '×', 'R2']"
          :key="key"
          :aria-pressed="selected === key"
          @click="feedback(key)"
        >
          {{ key }}
        </button>
      </div>
    </template>
    <template v-else-if="scene === 'hdr'">
      <svg class="stage" viewBox="0 0 460 250" aria-hidden="true">
        <use :href="art + '#view'" width="460" height="259" />
        <clipPath id="tone-mask"><rect :width="level * 4.6" height="250" /></clipPath>
        <g clip-path="url(#tone-mask)">
          <use :href="art + '#view'" width="460" height="259" style="filter: saturate(0.4) contrast(0.68)" />
        </g>
        <path :d="'M' + level * 4.6 + ' 0v250'" stroke="white" stroke-width="3" />
      </svg>
      <div class="controls">
        <label for="tone">{{ en ? 'Illustration only' : '明暗示意' }}</label>
        <input id="tone" type="range" min="0" max="100" v-model.number="level" />
      </div>
    </template>
    <template v-else-if="scene === 'remote'">
      <svg class="stage" viewBox="0 0 460 250" aria-hidden="true">
        <g fill="none" stroke="#86e2dc" opacity=".22">
          <circle cx="230" cy="125" r="112" />
          <ellipse cx="230" cy="125" ry="112" rx="57" />
          <ellipse cx="230" cy="125" ry="54" rx="112" />
          <path d="M118 125h224M230 13v224" />
        </g>
        <path d="M105 110Q225 -12 357 140" class="route" />
        <use :href="art + '#monitor'" x="18" y="104" width="140" height="97" />
        <use :href="art + '#view'" x="22" y="107" width="132" height="74" />
        <rect x="308" y="131" width="138" height="79" rx="10" fill="#152837" stroke="#9dbbbf" stroke-width="3" />
        <use v-if="active" :href="art + '#view'" x="318" y="137" width="118" height="67" />
      </svg>
      <div class="controls">
        <span>{{ en ? 'Home PC → Away' : '家中电脑 → 异地设备' }}</span>
        <button @click="active = !active">
          {{ active ? (en ? 'Disconnect' : '断开') : en ? 'Simulate link' : '模拟直连' }}
        </button>
      </div>
    </template>
  </div>
</template>
<style scoped lang="less">
.demo {
  border-radius: 22px;
  overflow: hidden;
  background: radial-gradient(ellipse at 50% 55%, #2b2d35, #101113 78%);
  color: #f5ffff;
  min-width: 0;
  width: 100%;
  align-self: center;
}
.power {
  transition: opacity 0.45s;
}
.active .power {
  opacity: 0;
}
.stage {
  display: block;
  width: 100%;
  aspect-ratio: 460/250;
  overflow: hidden;
}
.controls {
  display: flex;
  margin-top: 14px;
  border-radius: 16px;
  gap: 6px;
  align-items: center;
  padding: 12px;
  background: #1e2024;
  min-height: 62px;
  font-size: clamp(12px, 1vw, 14px);
  span {
    margin-right: auto;
  }
  button {
    transition: none;
    background: #35373b;
    color: white;
    border-radius: 9px;
    padding: 9px 12px;
    font-weight: 600;
  }
  button:hover,
  button[aria-pressed='true'],
  button:only-of-type {
    background: #8cebdc;
    color: #122e38;
  }
  input {
    min-width: 0;
    flex: 1;
    accent-color: #70f4de;
    cursor: ew-resize;
  }
}
.layout {
  position: relative;
  user-select: none;
}
.layout svg {
  width: 100%;
}
.key,
.wheel button {
  position: absolute;
  width: 13%;
  aspect-ratio: 1;
  border: 1px solid white;
  border-radius: 50%;
  background: #0e243288;
  color: white;
  font-weight: 700;
  transform: translate(-50%, -50%);
  transition: none;
  touch-action: none;
  cursor: grab;
}
.key:active,
.key:focus-visible,
.wheel button:hover {
  background: #abfff3;
  color: #072634;
  z-index: 1;
}
.wheel {
  position: absolute;
  left: 20%;
  top: 54%;
  width: 34%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: #081c2ce0;
}
.wheel button {
  width: 29%;
  cursor: pointer;
  background: #266877;
}
.wheel button:nth-child(1) {
  left: 50%;
  top: 19%;
}
.wheel button:nth-child(2) {
  left: 81%;
  top: 50%;
}
.wheel button:nth-child(3) {
  left: 50%;
  top: 81%;
}
.wheel button:nth-child(4) {
  left: 19%;
  top: 50%;
}
.route {
  stroke: #90acb4;
  stroke-width: 4;
  stroke-dasharray: 4 9;
  stroke-linecap: round;
  fill: none;
}
.active .route {
  stroke: #61ffdb;
  animation: stream 1s linear infinite;
}
.wave {
  transform-origin: 0 97px;
  transform: scaleY(0.14);
}
.active .wave {
  animation: beat 0.6s ease-in-out infinite alternate;
}
.active .buzz {
  animation: buzz 0.18s linear infinite;
}
.kick {
  animation: buzz 0.1s 3;
}
.rebound {
  animation: recoil 0.1s 3;
}
@keyframes recoil {
  25% {
    transform: translateY(-2px);
  }
  75% {
    transform: translateY(2px);
  }
}
.transfer {
  animation: copy 0.65s ease-out;
}
.demo:not(.visible) * {
  animation-play-state: paused;
}
.signal {
  animation: signal 1s ease-in-out infinite alternate;
}
@keyframes signal {
  to {
    opacity: 0.35;
  }
}
@keyframes stream {
  to {
    stroke-dashoffset: -39;
  }
}
@keyframes beat {
  from {
    transform: scaleY(0.22);
  }
  to {
    transform: scaleY(1.2);
  }
}
@keyframes buzz {
  25% {
    transform: translateX(-2px);
  }
  75% {
    transform: translateX(2px);
  }
}
@keyframes copy {
  from {
    transform: translateX(-242px);
  }
  50% {
    transform: translate(-121px, -45px);
  }
  to {
    transform: translateX(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .demo * {
    animation: none !important;
    transition: none !important;
  }
  .active .wave {
    transform: scaleY(1);
  }
}
@media (max-width: 480px) {
  .controls {
    padding: 9px;
    button {
      padding: 10px;
    }
  }
}
</style>
