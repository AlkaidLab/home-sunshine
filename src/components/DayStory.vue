<script setup vapor>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { storyStops } from './storyStops.js'
import { createValley } from './valley.js'

const { en } = defineProps({ en: Boolean })
const pick = (zh, english) => (en ? english : zh)
const stops = storyStops(pick)
const gameCanvas = ref(null)
let valley
const story = ref(null)
const focusMode = ref(false)
const sleepy = ref(-1)
const played = ref(false)
const stage = ref(null)
const current = ref(0)
const requested = ref(new Set([0]))
const ready = new Set()
const failed = ref(new Set())
let lastReady = 0
const step = 0.78
let frame
let resize
let timeout
let pointer = ''
function jump() {
  played.value = true
  valley.jump()
}
// A mouse jumps on press. Touch waits for the click so a swipe still scrolls the page.
function press(event) {
  pointer = event.pointerType
  if (pointer === 'mouse' && event.button === 0) jump()
}
function tap(event) {
  if (event.detail === 0 || pointer !== 'mouse') jump()
}
function pet(n) {
  valley.cheer()
  clearTimeout(timeout)
  sleepy.value = n
  timeout = setTimeout(() => {
    sleepy.value = -1
  }, 1800)
}
let layers = []
function loaded(n) {
  failed.value.delete(n)
  ready.add(n)
  schedule()
}

// All seven images occupy the same viewport, so native lazy loading would fetch them together.
function prepareScenes(from, to) {
  requested.value.add(from)
  if (ready.has(from) || current.value === to) requested.value.add(to)
  if (from > 0 && ready.has(from)) requested.value.add(from - 1)
  if (ready.has(from)) lastReady = from
  else if (ready.has(to)) lastReady = to
}

const clamp = (n) => Math.max(0, Math.min(1, n))
function smooth(n) {
  const t = clamp(n)
  return t * t * (3 - 2 * t)
}
function measure() {
  frame = 0
  const canvas = stage.value
  const height = canvas.offsetHeight
  if (!height) return
  const top = parseFloat(getComputedStyle(canvas).top)
  const offset = top - story.value.getBoundingClientRect().top
  const position = clamp(offset / (height * step * (stops.length - 1))) * (stops.length - 1)
  valley.seek(position / (stops.length - 1))
  const from = Math.floor(position)
  const to = Math.min(from + 1, stops.length - 1)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const mix = reduced ? Math.round(position - from) : smooth((position - from - 0.12) / 0.76)
  if (Math.abs(position - current.value) > 0.54) current.value = Math.round(position)
  prepareScenes(from, to)
  const style = canvas.style
  for (const kind of ['monitor', 'pad', 'tablet', 'phone']) {
    const start = Number(stops[from].hardware === kind)
    const end = Number(stops[to].hardware === kind)
    style.setProperty('--' + kind, start + (end - start) * mix)
  }
  // Reveal the new setting behind the device without double-exposing the ink lines.
  layers.forEach((layer, index) => {
    const reveal = index === lastReady ? 1 : index === to && ready.has(to) ? mix : 0
    layer.style.opacity = reveal > 0 ? 1 : 0
    if (!reveal) return
    layer.style.setProperty('--reveal', reveal)
  })
  style.setProperty('--drift', reduced ? 0 : position - current.value)
  style.setProperty('--direction', position < current.value ? 1 : -1)
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(measure)
}
function go(n) {
  const top = parseFloat(getComputedStyle(stage.value).top)
  const offset = story.value.getBoundingClientRect().top - top + stage.value.offsetHeight * step * n
  window.scrollBy({
    top: offset,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
onMounted(() => {
  valley = createValley(gameCanvas.value)
  layers = Array.from(stage.value.querySelectorAll('.landscape'))
  // The prerendered first image can finish loading before hydration attaches the handler.
  if (layers[0].querySelector('img')?.naturalWidth) ready.add(0)
  const header = story.value.closest('.website').querySelector('.header')
  resize = new ResizeObserver(() => {
    story.value.style.setProperty('--header', header.offsetHeight + 'px')
    schedule()
  })
  resize.observe(header)
  resize.observe(story.value)
  window.addEventListener('scroll', schedule, { passive: true })
  schedule()
})
onBeforeUnmount(() => {
  clearTimeout(timeout)
  cancelAnimationFrame(frame)
  valley?.destroy()
  resize?.disconnect()
  window.removeEventListener('scroll', schedule)
})
</script>

<template>
  <div
    class="day"
    ref="story"
    :style="{ '--length': 1 + (stops.length - 1) * step + 0.24 }"
    :class="{ english: en, focus: focusMode || failed.has(current) }"
  >
    <div ref="stage" class="canvas">
      <div class="window">
        <div class="world">
          <div v-for="(stop, n) in stops" :key="stop.time" class="landscape" :inert="current !== n">
            <div class="viewpoint" :style="stop.framing">
              <img
                v-if="requested.has(n)"
                sizes="(max-aspect-ratio: 11/10), (max-width: 760px) min(100vw, 63svh), min(60vw, 115svh)"
                :srcset="stop.image.replace('.webp', '-864.webp') + ' 864w, ' + stop.image + ' 1254w'"
                :src="stop.image"
                :fetchpriority="n === 0 ? 'high' : 'auto'"
                decoding="async"
                alt=""
                @load="loaded(n)"
                @error="failed.add(n)"
              />
              <button
                v-if="stop.cat && !focusMode && !failed.has(n)"
                class="cat"
                :class="{ sleepy: sleepy === n }"
                :style="{ left: stop.cat[0] + '%', top: stop.cat[1] + '%' }"
                :aria-label="pick('摸摸猫', 'Pet the cat')"
                @click="pet(n)"
              >
                <span>{{ sleepy === n ? pick('呼噜呼噜…', 'Purrr…') : '♡' }}</span>
              </button>
            </div>
          </div>
        </div>
        <div class="rig">
          <div class="stand"></div>
          <div class="shell"></div>
          <div class="grip left"><i></i><b></b></div>
          <div class="grip right"><i></i><b></b></div>
          <button
            type="button"
            class="glass"
            :aria-label="
              pick(
                '小游戏，按下跳跃，空中再按一次二段跳',
                'Mini game. Press to jump, press again in the air to double jump',
              )
            "
            @pointerdown="press"
            @click="tap"
          >
            <canvas ref="gameCanvas" width="320" height="180" aria-hidden="true"></canvas>
            <span class="hint" :class="{ played: played || current !== 0 }" aria-hidden="true">{{
              pick('点一下，踩史莱姆', 'Tap to stomp the slime')
            }}</span>
          </button>
        </div>
      </div>
      <section
        v-for="(stop, n) in stops"
        :key="stop.time"
        class="chapter"
        :class="{ active: n === current, home: n === 0 }"
        :inert="n !== current"
        :style="{ '--hue': stop.hue }"
        :aria-label="stop.name"
      >
        <div class="sky" aria-hidden="true"></div>
        <div class="wrap">
          <div class="caption">
            <div class="location">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path v-if="n < 5" d="M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 3v4M3 8l2 2m16-2-2 2" />
                <path v-else d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11ZM17 3v6m-3-3h6" />
              </svg>
              <time>{{ stop.time }}</time
              ><b></b>{{ stop.name }} · {{ stop.device }}
            </div>
            <h1 v-if="n === 0">
              {{ stop.title }}<br /><em>{{ stop.accent }}</em>
            </h1>
            <h2 v-else>
              {{ stop.title }}<br /><em>{{ stop.accent }}</em>
            </h2>
            <p>{{ stop.copy }}</p>
            <div class="choices">
              <a v-if="n === 0 || n === stops.length - 1" class="action" href="#stream-guide">{{
                pick('开始串流', 'Get started')
              }}</a>
              <button v-else class="next" @click="go(n + 1)">
                {{ pick('下一站', 'Next stop') }}<span> · {{ stops[n + 1].name }}</span> →
              </button>
              <button v-if="!failed.has(n)" class="toggle" :aria-pressed="focusMode" @click="focusMode = !focusMode">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="14" rx="3" />
                  <path d="M8 21h8M12 18v3" />
                </svg>
                {{ focusMode ? pick('返回场景', 'View scene') : pick('只看设备', 'Focus on device') }}
              </button>
            </div>
          </div>
        </div>
        <button v-if="n === 0" class="scroll" @click="go(1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17m-6-6 6 6 6-6" /></svg>
          {{ pick('向下滚动，出发吧', 'Scroll to start') }}
        </button>
      </section>
    </div>
  </div>
</template>

<style scoped lang="less">
.day {
  --header: 65px;
  --page: max(540px, calc(100svh - var(--header)));
  height: calc(var(--length) * var(--page));
  background: var(--background-primary);
}
.canvas {
  --drift: 0;
  --direction: 1;
  --monitor: 1;
  --phone: 0;
  --pad: 0;
  --tablet: 0;
  position: sticky;
  top: var(--header);
  height: var(--page);
  overflow: clip;
  isolation: isolate;
}
.chapter {
  position: absolute;
  inset: 0;
  pointer-events: none;
  visibility: hidden;
  transition: visibility 0s 0.65s;
  &.active {
    visibility: visible;
    transition-delay: 0s;
  }
  button {
    background: transparent;
    border: 0;
    box-shadow: none;
  }
  button:focus:not(:focus-visible) {
    outline: none;
  }
}
.sky {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at 92% 65%,
    color-mix(in srgb, var(--hue) 35%, transparent),
    transparent 70%
  );
  opacity: 0;
  transition: opacity 0.6s;
}
.active .sky {
  opacity: 1;
}
.window {
  position: absolute;
  z-index: 1;
  width: min(56vw, calc(var(--page) * 1.15));
  height: min(60vw, var(--page));
  top: 50%;
  left: 72%;
  translate: -50% -50%;
  container-type: size;
  overflow: hidden;
  border-radius: 9% 0 0 9% / 48% 0 0 48%;
}
.world {
  position: absolute;
  left: 50%;
  top: 50%;
  translate: -50% -50%;
  width: 100cqw;
  height: max(100cqh, 100cqw);
  transition: opacity 0.4s;
}
.focus .world {
  opacity: 0.06;
}
.landscape {
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
  opacity: 0;
  --edge: calc(var(--reveal, 1) * 122% - 11%);
  mask-image: linear-gradient(12deg, black calc(var(--edge) - 10%), transparent calc(var(--edge) + 10%));
}
.landscape:first-child {
  opacity: 1;
}
.viewpoint {
  position: absolute;
}
.viewpoint img {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.cat {
  pointer-events: auto;
  position: absolute;
  width: 18%;
  height: 12%;
  translate: -50% -50%;
  color: white;
  background: none;
  span {
    position: absolute;
    left: 50%;
    bottom: 95%;
    translate: -50% 0;
    background: #20162ccc;
    padding: 4px 10px;
    border-radius: 20px;
    white-space: nowrap;
    font-size: 14px;
    transition: opacity 0.2s;
  }
  &:not(.sleepy):not(:hover):not(:focus-visible) span {
    opacity: 0;
  }
}
.rig {
  position: absolute;
  top: calc(50% - max(4cqw, 4cqh));
  left: 50%;
  translate: -50% -50%;
  width: 50cqw;
  height: max(25.25cqw, 25.25cqh);
  container-type: inline-size;
}
.rig > :not(.glass) {
  visibility: hidden;
}
.focus .rig > :not(.glass) {
  visibility: visible;
}
.glass {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 1cqw;
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  background: none;
  box-shadow: none;
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  &,
  &:hover,
  &:active {
    transform: none;
  }
  &:focus-visible {
    outline: 3px solid #ffd76a;
    outline-offset: -3px;
  }
  outline: 0.6cqw solid #111422;
  canvas {
    display: block;
    width: 100%;
    height: 100%;
    image-rendering: pixelated;
    background: url(/evening/valley.webp) left center/cover;
  }
}
.hint {
  position: absolute;
  left: 50%;
  top: 19%;
  translate: -50% 0;
  padding: 0.25em 0.9em;
  border-radius: 2em;
  background: #20162cd9;
  color: #fff6db;
  font-size: max(11px, 3.5cqw);
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  animation: drift 1.6s ease-in-out 3;
  transition: opacity 0.25s;
  &.played {
    opacity: 0;
    animation: none;
  }
}
.shell {
  --side: calc(2cqw + 15cqw * var(--pad) + 3cqw * var(--tablet) + 5cqw * var(--phone));
  --rim: calc(2cqw + 3cqw * var(--tablet) + 1.5cqw * var(--pad));
  position: absolute;
  inset: calc(-1 * var(--rim)) calc(-1 * var(--side));
  border-radius: calc(1.4cqw + 10cqw * var(--phone) + 11cqw * var(--pad) + 4cqw * var(--tablet));
  background: linear-gradient(130deg, #33374a, #101322 62%, #292d3d);
  border: 0.55cqw solid #101322;
  box-shadow:
    inset 0 0.45cqw 0.1cqw #ffffff6b,
    inset 0 -0.75cqw 0.1cqw #090b1b,
    0 0.34cqw #aaaaba,
    0 1cqw 0 #111426,
    0 2cqw 5cqw #10112255;
  &::after {
    content: '';
    position: absolute;
    left: 2%;
    top: 48%;
    width: 1.8cqw;
    aspect-ratio: 1;
    background: #0a0a1e;
    box-shadow: inset 0.3cqw 0.3cqw 0.2cqw #71728e;
    border-radius: 50%;
    opacity: var(--phone);
  }
}
.stand {
  position: absolute;
  top: 100%;
  left: 26%;
  width: 48%;
  height: 34%;
  transform-origin: top;
  transform: scaleY(var(--monitor));
  opacity: var(--monitor);
  background: linear-gradient(#0c0b1a, #555a75 40%, #24233a 84%, #9398ac 85%, #393e59 92%, #18172c 93%);
  clip-path: polygon(36% 0, 64% 0, 68% 77%, 98% 86%, 100% 100%, 0 100%, 2% 86%, 32% 77%);
}
.grip {
  position: absolute;
  top: -5%;
  width: 15%;
  height: 110%;
  opacity: var(--pad);
  background: linear-gradient(115deg, #fff9e7, #eee9de 65%, #a4a3ab);
  box-shadow: inset 0 -1.6cqw #858293;
  i,
  b {
    position: absolute;
    left: 24%;
    width: 54%;
    aspect-ratio: 1;
    top: 23%;
    border-radius: 50%;
    background: #272a3f;
    box-shadow:
      inset 0 0.5cqw #525871,
      0 0.65cqw #10121b,
      0 0 0 0.5cqw #787588;
  }
  b {
    top: 61%;
    clip-path: polygon(
      34% 0,
      66% 0,
      66% 34%,
      100% 34%,
      100% 66%,
      66% 66%,
      66% 100%,
      34% 100%,
      34% 66%,
      0 66%,
      0 34%,
      34% 34%
    );
  }
  &.left {
    right: calc(86% + 15% * var(--pad));
    border-radius: 12cqw 0 0 12cqw;
  }
  &.right {
    left: calc(86% + 15% * var(--pad));
    border-radius: 0 12cqw 12cqw 0;
    i {
      top: 60%;
    }
    b {
      clip-path: none;
      top: 25%;
      width: 21%;
      left: 40%;
      background: #ff7b51;
      box-shadow:
        3cqw 3cqw #188b85,
        -3cqw 3cqw #3367b8,
        0 6cqw #ebad28;
    }
  }
}
.chapter .wrap,
.scroll {
  z-index: 2;
}
.scroll {
  pointer-events: auto;
}
@keyframes drift {
  50% {
    transform: translateY(5px);
  }
}
.chapter .wrap {
  display: flex;
  align-items: center;
  height: 100%;
  position: relative;
  pointer-events: none;
}
.caption {
  width: 39%;
  transform: translateY(calc(var(--direction) * -18px));
  opacity: 0;
  transition:
    opacity 0.2s ease-out,
    transform 0.32s ease-out;
}
.active .caption {
  opacity: 1;
  transform: translateY(calc(var(--drift) * -18px));
  transition:
    opacity 0.36s 0.18s,
    transform 0.62s cubic-bezier(0.2, 0.75, 0.25, 1);
  pointer-events: auto;
}
.location,
.choices,
.choices button,
.scroll {
  display: flex;
  align-items: center;
}
.location {
  gap: 12px;
  font-size: 15px;
  font-weight: 600;
  color: var(--primary-strong);
}
.location b {
  height: 1px;
  width: 32px;
  background: currentColor;
  opacity: 0.55;
}
svg {
  width: 21px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.caption h1,
.caption h2 {
  font-size: clamp(38px, 5vw, 74px);
  line-height: 1.2;
  letter-spacing: -0.04em;
  margin: 26px 0;
}
em {
  font-style: normal;
  color: var(--primary-strong);
}
.english .caption :is(h1, h2) {
  font-size: clamp(32px, 4vw, 54px);
}
.caption p {
  font-size: clamp(16px, 1.24vw, 19px);
  max-width: 21em;
  line-height: 1.9;
  text-wrap: pretty;
}
.choices {
  gap: 25px;
  margin-top: 34px;
  font-size: 15px;
  font-weight: 600;
  flex-wrap: wrap;
}
.choices button {
  padding: 8px 0;
  gap: 8px;
  color: var(--primary-strong);
}
.choices button:hover {
  color: var(--primary-hover);
  transform: translateY(-2px);
}
.choices .toggle {
  color: var(--text-secondary);
}
.toggle svg {
  width: 17px;
}
.scroll {
  position: absolute;
  bottom: 6%;
  left: max(24px, calc(50% - 576px));
  color: var(--text-secondary);
  font-size: 14px;
  gap: 10px;
  padding: 0;
  opacity: 0;
  transition: opacity 0.3s;
}
.active .scroll {
  opacity: 1;
}
.scroll svg {
  animation: drift 2s ease-in-out infinite;
}

@media (min-aspect-ratio: 19/10) {
  .window {
    border-radius: 12%;
  }
}
@media (max-aspect-ratio: 11/10), (max-width: 760px) {
  .day {
    --page: max(610px, calc(100svh - var(--header)));
  }
  .chapter .wrap {
    align-items: flex-start;
    justify-content: center;
    text-align: center;
    padding-top: 5svh;
  }
  .caption {
    width: min(100%, 500px);
  }
  .caption h1,
  .caption h2 {
    font-size: clamp(27px, 7.5vw, 46px);
    margin: 14px 0;
  }
  .caption br {
    display: none;
  }
  .english .caption :is(h1, h2) {
    font-size: clamp(24px, 5.5vw, 40px);
  }
  .english em {
    margin-inline-start: 0.23em;
  }
  .location,
  .choices {
    justify-content: center;
    font-size: 14px;
  }
  .caption p {
    font-size: 15px;
    line-height: 1.6;
    margin: 0 auto;
    max-width: 30em;
  }
  .choices {
    margin-top: 18px;
    gap: 18px;
  }
  .choices .action {
    padding: 10px 18px;
  }

  .window {
    left: 50%;
    top: auto;
    bottom: 0;
    translate: -50% 0;
    width: min(100vw, calc(var(--page) * 0.63));
    height: min(112vw, calc(var(--page) * 0.58));
    border-radius: 48% 48% 0 0 / 9% 9% 0 0;
  }
  .scroll {
    display: none;
  }
}
@media (max-height: 720px) and (orientation: portrait) {
  .chapter .wrap {
    padding-top: 3svh;
  }
  .caption p {
    font-size: 14px;
  }
  .choices {
    margin-top: 10px;
  }
  .caption h1,
  .caption h2 {
    margin: 10px 0;
  }
}
@media (max-width: 430px) {
  .choices .next span {
    display: none;
  }
  .choices {
    gap: 10px;
  }
  .choices button {
    min-height: 44px;
  }
}
@media (max-width: 360px) {
  .chapter .wrap {
    padding-top: 12px;
  }
  .caption p {
    font-size: 13px;
    line-height: 1.5;
  }
  .english .caption :is(h1, h2) {
    font-size: 21px;
  }
  .choices, .location {
    font-size: 13px;
  }
}
@media (max-height: 590px) and (orientation: landscape) {
  .english em {
    margin-inline-start: 0;
  }
  .day {
    --page: max(320px, calc(100svh - var(--header)));
  }
  .chapter .wrap {
    padding-top: 0;
    align-items: center;
    justify-content: flex-start;
    text-align: left;
  }
  .chapter .caption {
    width: 40%;
  }
  .chapter .caption :is(h1, h2) {
    font-size: clamp(22px, 4vw, 33px);
    margin: 10px 0;
  }
  .caption br {
    display: block;
  }
  .caption p {
    font-size: 13px;
    line-height: 1.5;
  }
  .choices,
  .location {
    font-size: 12px;
    gap: 10px;
    justify-content: flex-start;
    margin-top: 10px;
  }
  .choices .action {
    padding: 8px 12px;
  }

  .window {
    left: 72%;
    top: 50%;
    bottom: auto;
    translate: -50% -50%;
    width: min(56vw, calc(var(--page) * 1.2));
    height: 100%;
    border-radius: 8%;
  }
  .scroll {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .canvas * {
    animation: none !important;
    transition: none !important;
  }
}
</style>
