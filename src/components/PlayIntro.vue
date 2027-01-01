<script setup vapor>
import { ref } from 'vue'
import art from '../assets/home-stream.svg'
import { useHomeMotion } from './homeMotion.js'

defineProps({ en: Boolean })
const { panel, visible } = useHomeMotion()
const devices = [
  ['手机', 'Phone'],
  ['平板', 'Tablet'],
  ['电视', 'TV'],
]
const device = ref(0)
const lane = ref(0)
function steer(direction) {
  lane.value = Math.max(-1, Math.min(1, lane.value + direction))
}
</script>

<template>
  <section ref="panel" class="intro" :class="{ visible }">
    <div class="wrap">
      <div class="product">Foundation Sunshine <span>×</span> Moonlight V+</div>
      <h1>
        {{ en ? 'Your PC games,' : '电脑游戏，' }}<span>{{ en ? ' on more screens.' : '换个屏幕玩。' }}</span>
      </h1>
      <p class="lead">
        {{ en ? 'Your Windows PC runs the game.' : '游戏在 Windows 电脑上运行。' }}
        <span>{{ en ? 'Play on your phone, tablet, or TV.' : '用手机、平板或电视就能玩。' }}</span>
      </p>
      <div class="links">
        <a class="action" href="#stream-guide">{{ en ? 'Get started' : '开始使用' }}</a>
        <a href="#features">{{ en ? 'Explore features' : '查看功能' }} <span aria-hidden="true">›</span></a>
      </div>
      <div class="stage">
        <div
          class="device"
          :class="['phone', 'tablet', 'tv'][device]"
          role="group"
          :aria-label="en ? 'Steering demo' : '赛车操控示意'"
          @keydown.left.prevent="steer(-1)"
          @keydown.right.prevent="steer(1)"
        >
          <div class="glass">
            <svg class="race" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <use :href="art + '#track'" width="400" height="225" />
              <g class="markers">
                <path
                  v-for="n in [0, 1, 2]"
                  :key="n"
                  :style="{ animationDelay: -n * 0.42 + 's' }"
                  fill="#fff6cf"
                  d="M184 137l-4 3h1l4-3zm32 0 4 3h-1l-4-3z"
                />
              </g>
              <path
                class="streak"
                d="M186 130L-14 177M214 130L414 177"
                fill="none"
                stroke="#fffadc"
                stroke-width="1.4"
              />
              <g class="car" :style="{ transform: 'translateX(' + lane * 56 + 'px)' }">
                <use :href="art + '#racer'" width="400" height="225" />
              </g>
            </svg>
            <div class="lap" aria-hidden="true">LAP　<b>02</b> / 03</div>
            <div class="race-name" aria-hidden="true">ALKAID <b>GT</b></div>
            <button
              v-for="d in [-1, 1]"
              :key="d"
              class="steer"
              :class="{ right: d === 1 }"
              :aria-label="d === 1 ? (en ? 'Steer right' : '向右变道') : en ? 'Steer left' : '向左变道'"
              :aria-disabled="lane === d"
              @click="steer(d)"
            >
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path
                  d="M19 7 10 16l9 9"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  fill="none"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div class="switcher" role="group" :aria-label="en ? 'Switch screens' : '切换屏幕'">
        <button v-for="(label, n) in devices" :key="n" :aria-pressed="device === n" @click="device = n">
          {{ label[en ? 1 : 0] }}
        </button>
      </div>
      <p class="hint">
        {{
          en ? 'Use the arrows to change lanes. Try switching screens as you drive.' : '点按箭头变道，再换个屏幕接着开。'
        }}
      </p>
      <p class="requirements">
        {{
          en
            ? 'Pair your devices on the same local network. Keep your PC on while you play.'
            : '首次配对时，两台设备需连接同一局域网。串流时，电脑需保持开机。'
        }}
      </p>
    </div>
  </section>
</template>
<style scoped lang="less">
.intro {
  overflow: hidden;
  text-align: center;
  padding: clamp(32px, 3.2vw, 56px) 0 40px;
  background: linear-gradient(var(--background-primary) 40%, var(--background-secondary));
}
.product {
  font-weight: 600;
  font-size: clamp(13px, 1.2vw, 18px);
  margin-bottom: 14px;
  color: var(--primary-strong);
}
.product span {
  margin-inline: 4px;
}
.intro h1 {
  font-size: clamp(38px, 5.2vw, 80px);
  font-weight: 800;
  letter-spacing: -0.054em;
  line-height: 1.15;
  margin: 0;
  span {
    white-space: nowrap;
  }
}
.intro .lead {
  font-size: clamp(17px, 1.65vw, 24px);
  line-height: 1.5;
  margin: 17px auto 0;
  letter-spacing: -0.015em;
}
.intro .links {
  justify-content: center;
  margin: 24px 0 0;
  gap: 26px;
  font-size: 16px;
}
.links .action {
  border-radius: 40px;
  padding: 11px 24px;
  font-weight: 600;
}
.links a:last-child {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
}
.links a:last-child span {
  font-size: 1.5em;
  line-height: 1;
}
.stage {
  position: relative;
  display: grid;
  place-items: center;
  margin: clamp(36px, 3.5vw, 64px) auto 28px;
  width: min(100%, 850px);
  aspect-ratio: 2.12;
  container-type: inline-size;
}
.device {
  position: absolute;
  display: grid;
  width: 98%;
  aspect-ratio: 2.15;
  padding: 1.52%;
  border-radius: 7.6cqw;
  background: linear-gradient(155deg, #2c3034, #e4e3df 6%, #666969 11%, #282b30 45%, #b9b8b4 91%, #303135);
  box-shadow:
    inset 0 0 0 1px #303134,
    inset 0 0 0 2px #ffffff53,
    0 2px 2px #02081346,
    0 24px 28px -18px #1914295c;
  transition:
    width 0.65s,
    aspect-ratio 0.65s,
    border-radius 0.65s,
    padding 0.65s;
  &::before {
    content: '';
    position: absolute;
    inset: 0.45cqw;
    border-radius: inherit;
    background: #08090a;
  }
  &::after {
    content: '';
    position: absolute;
    inset: auto 7% -1.1cqw;
    height: 1.3cqw;
    background: #1a162a50;
    border-radius: 50%;
    filter: blur(7px);
  }
}
.glass {
  inset: 1.53cqw;
  position: absolute;
  overflow: hidden;
  border-radius: 6.3cqw;
  background: #100f2a;
  transition:
    border-radius 0.6s,
    inset 0.6s;
}
.phone .glass:before {
  content: '';
  position: absolute;
  z-index: 1;
  width: 2.1%;
  height: 24%;
  left: 1.6%;
  top: 38%;
  border-radius: 30px;
  background: radial-gradient(circle at 50% 15%, #1a283d 1%, #05070d 5%, black 9%);
}
.tablet {
  width: 69%;
  aspect-ratio: 1.48;
  border-radius: 3cqw;
}
.tablet .glass {
  inset: 1.9cqw;
  border-radius: 1.4cqw;
}
.tv {
  width: 79%;
  aspect-ratio: 1.78;
  border-radius: 0.65cqw;
  &:before {
    inset: 0.12cqw;
  }
  &:after {
    inset: auto 8% -2.5cqw;
    height: 3cqw;
    background:
      linear-gradient(115deg, transparent 9%, #31363e 9% 10%, transparent 10%),
      linear-gradient(-115deg, transparent 9%, #31363e 9% 10%, transparent 10%);
    filter: none;
    border-radius: 0;
  }
  .glass {
    inset: 0.53cqw;
    border-radius: 0.24cqw;
  }
}
.race {
  display: block;
  width: 100%;
  height: 100%;
}
.car {
  transition: transform 0.45s cubic-bezier(0.25, 0.74, 0.32, 1);
}
.streak {
  stroke-dasharray: 24 200;
  animation: dash 1.15s cubic-bezier(0.6, 0.08, 0.82, 0.25) infinite paused;
}
.markers path {
  transform-origin: 200px 126px;
  animation: travel 1.26s cubic-bezier(0.8, 0.05, 0.96, 0.44) infinite paused;
}
.visible .streak,
.visible .markers path {
  animation-play-state: running;
}
@keyframes travel {
  from {
    transform: scale(0.12);
  }
  to {
    transform: scale(9.5);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -224;
  }
}
.lap,
.race-name {
  position: absolute;
  top: 9%;
  color: white;
  font:
    italic 600 1.7cqw/1 Arial,
    sans-serif;
  letter-spacing: 0.06em;
  text-shadow: 0 1px 6px #1a112c;
}
.lap {
  left: 8%;
}
.lap b {
  font-size: 1.6em;
}
.race-name {
  right: 8%;
  font-weight: 900;
  top: 10%;
}
.race-name b {
  color: #ffb363;
}
.steer {
  color: white;
  background: #1010203d;
  position: absolute;
  bottom: 12%;
  left: 8%;
  border: 1px solid #fff9;
  border-radius: 50%;
  width: 8cqw;
  min-width: 32px;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  padding: 0;
  touch-action: manipulation;
  svg {
    width: 55%;
  }
  &.right {
    left: auto;
    right: 8%;
    transform: rotate(180deg);
  }
  &:hover,
  &:active {
    background: #ffffff42;
  }
  &[aria-disabled='true'] {
    opacity: 0.45;
  }
}
.switcher {
  display: inline-flex;
  padding: 4px;
  background: var(--background-tertiary);
  border-radius: 100px;
  gap: 2px;
}
.switcher button {
  padding: 9px 24px;
  border-radius: 32px;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 600;
  &[aria-pressed='true'] {
    background: var(--background-primary);
    color: var(--text-primary);
    box-shadow: 0 1px 5px #0002;
  }
}
.intro .hint {
  margin: 12px 0 0;
  font-size: 14px;
  color: var(--text-primary);
}
.intro .requirements {
  font-size: 13px;
  margin: 14px auto 0;
  text-wrap: balance;
}
.intro button:focus:not(:focus-visible) {
  outline: none;
}
@media (max-width: 700px) {
  .intro h1 {
    font-size: clamp(34px, 10.8vw, 59px);
  }
  .intro h1 span,
  .lead span {
    display: block;
  }
  .intro .lead {
    max-width: 18em;
    text-wrap: balance;
  }
  .intro .links {
    font-size: 15px;
    gap: 18px;
  }
  .stage {
    width: 104%;
    margin-left: -2%;
  }
  .switcher button {
    padding: 10px 18px;
  }
  .intro {
    padding-bottom: 28px;
  }
  .device::before {
    inset: 0.65cqw;
  }
  .tv::before {
    inset: 0.2cqw;
  }
}
@media (prefers-reduced-motion: reduce) {
  .device,
  .glass,
  .car {
    transition: none;
  }
  .streak,
  .markers path {
    animation: none;
  }
}
</style>
