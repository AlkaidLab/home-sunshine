import { createRenderer, ground, route, slimes, start } from './valleyRenderer.js'
const { sin, cos, PI } = Math

export function createValley(canvas) {
  const sky = new Image()
  const draw = createRenderer(canvas, sky)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0,
    last = 0,
    target = 0,
    distance = 0,
    motion = 0,
    visible = false
  // The player jumps in place while scrolling carries the whole party forward.
  let clock = 0,
    tapped = -99,
    height = 0,
    speed = 0,
    jumps = 0,
    facing = 1
  let coins = 0,
    pulse = 0,
    combo = 0,
    wins = 0,
    hurt = 0,
    spawn = 0,
    rocket = 0
  let foes = [],
    bits = [],
    prize = null
  const pet = { x: -46, height: 0, speed: 0, jump: 0 }
  const playing = () => clock - tapped < 8
  const pick = (n) => Math.floor(Math.random() * n)
  function burst(x, y, colors, count, force) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * PI * 2,
        v = force * (0.55 + Math.random() * 0.45)
      bits.push({
        x,
        y,
        vx: cos(a) * v,
        vy: sin(a) * v - force * 0.3,
        life: 0.8,
        pull: 110,
        color: colors[i % colors.length],
      })
    }
  }
  function earn(amount, x, y) {
    coins += amount
    pulse = 1
    bits.push({ x, y: y - 20, vx: 0, vy: -24, life: 0.9, pull: 0, text: '+' + amount })
    for (let i = 0; i < Math.min(amount, 7); i++)
      bits.push({
        x,
        y: y - 8,
        vx: (i % 2 ? 1 : -1) * (12 + i * 9),
        vy: -110 - i * 9,
        life: 0.9,
        pull: 300,
        coin: i,
      })
  }
  function firework() {
    const colors = [
      ['#ffe27a', '#ff8f5a'],
      ['#ff9fc8', '#fff0f7'],
      ['#8ff0dc', '#e8fffa'],
    ][pick(3)]
    burst(distance + 120 + pick(170), 32 + pick(32), colors, 22, 58)
  }
  function defeat(foe) {
    const y = ground(foe.x)
    foe.gone = true
    combo++
    wins++
    burst(foe.x, y - 6, slimes[foe.look], 12, 70)
    earn(Math.min(combo, 5), foe.x, y)
    if (wins % 4 === 0 && !prize) prize = { x: start + distance + 215 }
  }
  function update(dt, from) {
    const hero = start + distance
    clock += dt
    hurt = Math.max(0, hurt - dt)
    pulse = Math.max(0, pulse - dt * 4)
    if (height || speed) {
      speed -= 560 * dt
      height += speed * dt
      if (height <= 0) height = speed = jumps = 0
    }
    if (pet.jump && clock >= pet.jump) {
      pet.jump = 0
      pet.speed = 150
    }
    if (pet.height || pet.speed) {
      pet.speed -= 560 * dt
      pet.height += pet.speed * dt
      if (pet.height <= 0) pet.height = pet.speed = 0
    }
    pet.x += (-46 * facing - pet.x) * (1 - Math.exp(-dt * 7))
    const dash = target - distance > 3
    let queue = 0
    for (const foe of foes) {
      const gap = foe.x - hero
      // Until someone plays, the slimes wait politely within reach of one jump.
      if (playing() || foe.passed || gap < 0 || gap > 34 + 22 * queue) foe.x -= foe.pace * dt
      if (gap > 0) queue++
      if (foe.passed) continue
      const swept = foe.x > start + from - 11 && foe.x < hero + 11
      if (dash && swept) defeat(foe)
      else if (Math.abs(foe.x - hero) < 12) {
        if (speed < 0 && height < 17) {
          defeat(foe)
          speed = 150
          jumps = 1
        } else if (height < 9) {
          foe.passed = true
          combo = 0
          hurt = 0.9
        }
      }
    }
    foes = foes.filter((foe) => !foe.gone && foe.x > hero - 150 && foe.x < hero + 270)
    const ahead = foes.some((foe) => foe.x > hero && !foe.passed)
    if (clock >= spawn && (playing() || !ahead)) {
      foes.push({ x: hero + (clock < 0.1 ? 100 : 225), pace: playing() ? 52 + pick(20) : 55, look: pick(4) })
      spawn = clock + 1.3 + Math.random() * 0.9
    }
    if (prize) {
      prize.x -= 42 * dt
      if (Math.abs(prize.x - hero) < 15 && height > 36) {
        burst(prize.x, ground(prize.x) - 80, ['#ff6f7d', '#ffe27a', '#8ff0dc', '#fff6db'], 20, 90)
        earn(10, prize.x, ground(prize.x) - 74)
        prize = null
      } else if (prize.x < hero - 140 || prize.x > hero + 300) prize = null
    }
    if (!reduced.matches && distance > route - 20 && clock > rocket) {
      rocket = clock + 2.4
      firework()
    }
    for (const bit of bits) {
      bit.life -= dt
      bit.vy += bit.pull * dt
      bit.x += bit.vx * dt
      bit.y += bit.vy * dt
    }
    bits = bits.filter((bit) => bit.life > 0)
  }
  function animate(now) {
    frame = 0
    if (!visible) return
    const dt = Math.min(64, now - last)
    const still = reduced.matches && !playing()
    const idle = !playing() && Math.abs(target - distance) < 0.1
    if (!still && dt < (idle ? 32 : 15)) {
      frame = requestAnimationFrame(animate)
      return
    }
    last = now
    const delta = target - distance,
      from = distance
    if (Math.abs(delta) > 2) facing = delta < 0 ? -1 : 1
    if (reduced.matches || Math.abs(delta) < 0.1) distance = target
    else distance += delta * (1 - Math.exp(-dt / 72))
    motion = reduced.matches ? 0 : Math.min(1, Math.abs(delta) / 4)
    if (still) {
      foes = [{ x: start + distance + 34, pace: 55, look: 0 }]
      bits = []
      prize = null
      height = speed = jumps = hurt = 0
    } else update(dt / 1000, from)
    draw(reduced.matches ? 0 : now / 1000, {
      distance,
      motion,
      clock,
      facing,
      foes,
      prize,
      pet,
      hurt,
      height,
      bits,
      coins,
      pulse,
      combo: playing() ? combo : 0,
    })
    if (!still) frame = requestAnimationFrame(animate)
  }
  function wake() {
    if (visible && !frame) frame = requestAnimationFrame(animate)
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) {
      distance = target
      last = performance.now()
      wake()
    }
  })
  observer.observe(canvas)
  sky.onload = wake
  sky.src = '/evening/valley.webp'
  reduced.addEventListener('change', wake)
  return {
    seek(progress) {
      target = progress * route
      if (!visible) distance = target
      wake()
    },
    jump() {
      tapped = clock
      if (jumps < 2) {
        speed = jumps ? 175 : 190
        height = Math.max(height, 0.1)
        jumps++
        pet.jump = clock + 0.12
        if (distance > route - 20 && !reduced.matches) firework()
      }
      if (reduced.matches) last = performance.now()
      wake()
    },
    cheer() {
      if (reduced.matches) return
      for (let i = 0; i < 4; i++)
        bits.push({
          x: start + distance + pet.x + i * 6 - 9,
          y: ground(start + distance) - 20 - (i % 2) * 6,
          vx: i * 4 - 6,
          vy: -22,
          life: 1.2,
          pull: 0,
          heart: true,
        })
      pet.jump = clock + 0.01
    },
    destroy() {
      observer.disconnect()
      reduced.removeEventListener('change', wake)
      sky.onload = null
      cancelAnimationFrame(frame)
    },
  }
}
