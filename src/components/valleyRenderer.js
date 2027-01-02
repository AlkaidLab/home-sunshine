// A single side-scrolling world. All locations and gait phases are in world pixels.
const W = 320,
  H = 180
export const route = 1056,
  start = 104
const stones = [122, 302, 478, 654, 830, 1012]
const ink = '#241e3a'
const { sin, cos, round, PI } = Math
const noise = (n) => Math.abs(sin(n * 128.72 + 3.1) * 43758.5453) % 1
export const ground = (x) => 142 + round(5 * sin(x / 74) + 2 * cos(x / 31))
const bridge = (x) => x >= 384 && x < 624

function box(c, color, x, y, w, h) {
  c.fillStyle = color
  c.fillRect(round(x), round(y), w, h)
}
function poly(c, color, ...coords) {
  c.fillStyle = color
  c.beginPath()
  for (let i = 0; i < coords.length; i += 2) c.lineTo(round(coords[i]), round(coords[i + 1]))
  c.closePath()
  c.fill()
}
function line(c, color, width, x, y, endX, endY) {
  c.strokeStyle = color
  c.lineWidth = width
  c.beginPath()
  c.moveTo(round(x), round(y))
  c.lineTo(round(endX), round(endY))
  c.stroke()
}
function flower(c, x, y, seed) {
  const size = 3 + round(noise(seed) * 8)
  line(c, '#447138', 1, x, y, x + 2, y - size)
  box(c, '#a2c54b', x - 1, y - size / 2, 3, 2)
  const color = ['#fff7ce', '#ffd04e', '#ff7054', '#fedb99'][seed % 4]
  box(c, color, x, y - size, 5, 2)
  box(c, color, x + 1, y - size - 1, 2, 4)
  box(c, '#ffaf42', x + 2, y - size, 1, 1)
}
function pine(c, x, y, h) {
  box(c, '#473543', x - 2, y - h, 4, h)
  for (let i = 0; i < 5; i++) {
    const r = h * (0.1 + i * 0.03),
      a = y - h + i * h * 0.14
    poly(c, '#174354', x, a - 6, x - r, a + 15, x + r, a + 15)
    poly(c, '#338375', x, a - 6, x + 2, a + 9, x + r, a + 15)
    line(c, '#8ab950', 1, x, a - 5, x + r, a + 14)
  }
}
function house(c, x, y, w) {
  const h = round(w * 0.7)
  box(c, '#f7cc8d', x, y - h, w, h)
  box(c, '#b16257', x, y - h, round(w * 0.38), h)
  box(c, '#9e5351', x + w - 7, y - h - 12, 4, 13)
  poly(c, '#9c3743', x - 5, y - h, x + w * 0.3, y - h - 16, x + w - 6, y - h - 16, x + w + 6, y - h)
  poly(c, '#ff794a', x + w * 0.3, y - h - 16, x + w - 6, y - h - 16, x + w + 6, y - h, x + w * 0.64, y - h)
  box(c, ink, x + 4, y - 13, 6, 13)
  box(c, '#673f55', x + w - 12, y - 15, 7, 9)
  box(c, '#fff3a6', x + w - 11, y - 14, 5, 6)
}
function terrain() {
  const layer = document.createElement('canvas')
  layer.width = W + route
  layer.height = H
  const c = layer.getContext('2d')
  for (const x of [6, 42, 290, 334, 640, 672, 865, 926, 1300, 1350]) pine(c, x, ground(x), 45 + noise(x) * 52)
  for (const x of [735, 791, 956, 1088, 1324]) house(c, x, ground(x), 34)
  for (let x = 0; x < layer.width; x++) {
    const y = ground(x)
    if (bridge(x)) {
      const dx = (x % 60) - 30
      const arch = 32 - Math.sqrt(Math.max(0, 25 * 25 - dx * dx))
      box(c, '#594757', x, y, 1, Math.ceil(arch + 5))
      box(c, '#c18c6b', x, y, 1, Math.ceil(arch))
      if (Math.abs(dx) > 24) box(c, '#7d5c60', x, y, 1, 44)
      box(c, x % 13 ? '#ffe3a8' : '#9b6560', x, y - 3, 1, 5)
      if (x % 30 === 0) {
        box(c, '#675059', x - 2, y - 19, 5, 16)
        box(c, '#ffc483', x - 3, y - 21, 7, 3)
        line(c, '#78535c', 2, x, y - 15, x + 30, ground(x + 30) - 15)
      }
      continue
    }
    const depth = round(3 * noise(x))
    box(c, '#193e43', x, y, 1, 55)
    box(c, '#508737', x, y - 6 - depth, 1, 19 + depth * 3)
    box(c, '#a0bd3f', x, y - 6 - depth, 1, 15)
    box(c, '#c5814a', x, y - 2, 1, 7 + depth)
    box(c, '#ffcf80', x, y - 2, 1, 5)
    if (noise(x + 7) > 0.76) box(c, '#fff3a4', x, y - 1, 2, 1)
    if (noise(x + 12) > 0.82) flower(c, x, y - 4, x)
    if (noise(x + 4) > 0.6) line(c, '#2e6d40', 2, x, y + 18, x + 3, y + 6 + depth * 3)
  }
  for (const x of [185, 365, 710, 988]) {
    const y = ground(x)
    box(c, '#624137', x, y - 24, 4, 22)
    poly(c, '#ad6537', x - 8, y - 25, x + 12, y - 25, x + 17, y - 20, x + 12, y - 15, x - 8, y - 15)
    box(c, '#ffd28d', x - 8, y - 25, 20, 2)
    box(c, '#ffecc3', x - 3, y - 21, 12, 2)
  }
  return layer
}

function mill(c, x, time) {
  const y = ground(1235)
  c.save()
  c.translate(x, y)
  poly(c, '#a35e57', -21, 0, -13, -68, 13, -68, 21, 0)
  poly(c, '#ffe0a2', -6, 0, -4, -68, 13, -68, 21, 0)
  poly(c, '#933445', -21, -66, 0, -90, 21, -66)
  poly(c, '#ff7850', 0, -90, 21, -66, 8, -66)
  box(c, ink, -5, -19, 12, 19)
  box(c, '#673446', 0, -45, 7, 10)
  box(c, '#ffd351', 1, -44, 5, 8)
  c.translate(0, -68)
  c.rotate(time * 0.48)
  for (let n = 0; n < 4; n++) {
    c.rotate(PI / 2)
    box(c, '#633540', 0, -1, 49, 3)
    box(c, '#fff4cb', 14, -11, 34, 10)
    for (let j = 14; j <= 48; j += 7) box(c, '#cf8650', j, -11, 1, 10)
    box(c, '#ff935f', 14, -11, 34, 2)
  }
  box(c, '#4c2b41', -4, -4, 8, 8)
  box(c, '#f8b65f', -2, -2, 4, 4)
  c.restore()
}

// Hand-drawn pixel head, facing right. Boots and arms are posed separately.
const face = [
  '     kk   k     ',
  '   kkbbkkkbkk   ',
  '  kbhhhhhhhhbk  ',
  ' kbbbhbbbhbbbhk ',
  'kkbbbbbbbbbkbkk ',
  ' kdbbbkbbbkssk  ',
  'kddbbdskbbsssk  ',
  ' kddbdsskskssk  ',
  '  kddbksssksssk ',
  '  kkddkssssssk  ',
  '   kdkkaaaask   ',
  '      kkkkkk    ',
]
const palette = { k: ink, b: '#62303a', h: '#b55736', d: '#39223b', s: '#ffce91', a: '#e58659' }
function traveler(c, x, y, distance, time, motion, height, facing) {
  // A fixed stride in the air reads as a leap.
  const phase = height ? 0.5 : (distance * facing * PI) / 20
  if (height) motion = 1
  const wave = sin(time * 3.8)
  const hip = -14 - round(Math.abs(sin(phase)) * 2 * motion)
  c.save()
  c.translate(round(x), y)
  box(c, '#66323977', -12 + height / 6, -1, 25 - height / 3, 3)
  c.translate(0, -round(height))
  c.scale(facing, 1)
  function leg(side) {
    const t = phase + (side < 0 ? PI : 0)
    const foot = round(9 * cos(t) * motion + side * 2 * (1 - motion))
    const lift = round(Math.max(0, -sin(t)) * 6 * motion)
    const knee = foot * 0.46 + 2 + lift * 0.7
    line(c, ink, 6, 0, hip, knee, -8 - lift * 0.5)
    line(c, ink, 5, knee, -8 - lift * 0.5, foot, -2 - lift)
    line(c, side > 0 ? '#4a5373' : '#323854', 3, 0, hip, knee, -8 - lift * 0.5)
    box(c, ink, foot - 2, -4 - lift, 8, 4)
    box(c, '#ad5e3d', foot - 2, -5 - lift, 5, 2)
  }
  leg(-1)
  leg(1)
  c.translate(0, hip)
  poly(c, ink, -5, -13, 4, -13, 7, 2, -7, 2)
  box(c, '#375779', -4, -10, 8, 10)
  box(c, '#ed9844', -5, -3, 11, 2)
  const wind = round(wave * 2 + motion * 4)
  poly(c, '#781635', -4, -14, -14, -8, -23 - wind, 2 - wind, -12, 4, -3, 2)
  poly(c, '#ef3327', -4, -14, -14, -9, -24 - wind, -wind, -13, 1, -5, -2)
  line(c, '#ff8038', 2, -6, -13, -20, -5)
  const hand = round(-6 * cos(phase) * motion)
  line(c, ink, 5, -2, -10, hand, -3)
  line(c, '#6286a2', 3, -2, -10, hand, -3)
  box(c, '#f3ac70', hand - 1, -4, 4, 4)
  face.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) if (row[i] !== ' ') box(c, palette[row[i]], i - 7, j - 24, 1, 1)
  })
  box(c, '#a41931', -7, -14, 14, 5)
  box(c, '#ff512c', -7, -14, 15, 3)
  box(c, '#ffd076', 5, -14, 3, 2)
  for (let i = 0; i < 25; i++)
    box(c, i < 15 ? '#ff4826' : '#bf2031', -6 - i, -14 + sin(i * 0.25 + time * 4) * 2 - i * 0.12, 1, 3)
  c.restore()
}

function gem(c, x, y, size) {
  poly(c, '#b45326', x - size - 1, y, x, y - size - 3, x + size + 1, y, x, y + size + 3)
  poly(c, '#ffcc29', x - size, y, x, y - size - 2, x + size, y, x, y + size + 2)
  poly(c, '#fffecd', x - size, y, x, y - size - 2, x + 1, y, x, y + size)
}

export const slimes = [
  ['#2f7f86', '#58d0c0', '#c9fff0'],
  ['#8b3f86', '#e77fc0', '#ffe0f2'],
  ['#3f58a8', '#7fa4f5', '#dfeaff'],
  ['#a8622a', '#ffb544', '#fff0b8'],
]
function slime(c, x, y, foe, time) {
  const [dark, main, light] = slimes[foe.look]
  const hop = Math.abs(sin(time * 6 + foe.look))
  const w = 18 - round(hop * 3),
    h = 11 + round(hop * 3)
  box(c, '#3a294a66', x - 8, y - 1, 16, 2)
  y -= round(hop * 5)
  box(c, ink, x - w / 2 - 1, y - h + 3, w + 2, h - 3)
  box(c, ink, x - w / 2 + 2, y - h - 1, w - 4, h + 1)
  box(c, dark, x - w / 2, y - h + 3, w, h - 4)
  box(c, main, x - w / 2 + 1, y - h + 1, w - 3, h - 4)
  box(c, light, x - w / 2 + 3, y - h + 2, 4, 2)
  box(c, ink, x - 5, y - h + 5, 2, 3)
  box(c, ink, x + 1, y - h + 5, 2, 3)
  box(c, '#ff8f8f', x - 7, y - h + 8, 2, 1)
  box(c, '#ff8f8f', x + 4, y - h + 8, 2, 1)
}
function kitten(c, x, y, distance, time, motion, height, facing) {
  c.save()
  c.translate(round(x), y - round(height))
  c.scale(facing, 1)
  const stride = height ? 3 : sin((distance * PI) / 9) * 3 * motion
  const wag = sin(time * 3) * 2
  line(c, ink, 4, -7, -7, -12, -13 + wag)
  line(c, '#f29a3f', 2, -7, -7, -12, -13 + wag)
  for (const [leg, side] of [
    [-5, 1],
    [-2, -1],
    [3, 1],
    [5, -1],
  ])
    box(c, ink, leg + stride * side - 1, -4, 3, 4)
  box(c, ink, -8, -10, 15, 8)
  box(c, '#f29a3f', -7, -9, 13, 5)
  box(c, '#c96b2c', -5, -9, 2, 3)
  box(c, '#c96b2c', -1, -9, 2, 3)
  box(c, '#fff0d5', -5, -4, 10, 1)
  box(c, ink, 3, -16, 11, 10)
  box(c, ink, 3, -18, 4, 3)
  box(c, ink, 10, -18, 4, 3)
  box(c, '#f29a3f', 4, -15, 9, 8)
  box(c, '#ffb7a0', 4, -17, 2, 2)
  box(c, '#ffb7a0', 11, -17, 2, 2)
  box(c, '#fff0d5', 8, -10, 5, 3)
  box(c, ink, 7, -13, 1, 2)
  box(c, ink, 11, -13, 1, 2)
  c.restore()
}
function coin(c, x, y, spin) {
  const w = 1 + Math.abs(cos(spin)) * 6
  box(c, '#9a5b1e', x - w / 2 - 1, y - 4, w + 2, 8)
  box(c, '#ffcf3a', x - w / 2, y - 3, w, 6)
  box(c, '#fff6b8', x - w / 2, y - 3, 1, 5)
}
function heart(c, x, y) {
  box(c, '#ff5f7c', x - 3, y - 2, 3, 3)
  box(c, '#ff5f7c', x + 1, y - 2, 3, 3)
  box(c, '#ff5f7c', x - 2, y, 5, 2)
  box(c, '#ff5f7c', x - 1, y + 2, 3, 1)
}
function balloon(c, x, y, time) {
  const sway = round(sin(time * 2) * 2)
  line(c, ink, 1, x + sway, y - 16, x - 5, y - 5)
  line(c, ink, 1, x + sway, y - 16, x + 5, y - 5)
  box(c, ink, x + sway - 8, y - 35, 16, 18)
  box(c, ink, x + sway - 6, y - 37, 12, 22)
  box(c, '#ef4f5f', x + sway - 7, y - 34, 14, 15)
  box(c, '#ffd9a8', x + sway - 2, y - 35, 4, 18)
  box(c, '#ffb3ae', x + sway - 5, y - 32, 2, 5)
  box(c, ink, x - 8, y - 6, 16, 12)
  box(c, '#b8672f', x - 7, y - 5, 14, 10)
  box(c, '#ffcf4a', x - 7, y - 1, 14, 2)
  box(c, '#fff2a8', x - 2, y - 2, 4, 4)
  // Two bouncing arrows suggest a double jump.
  for (let i = 0; i < 2; i++) {
    const ay = y + 14 + i * 7 - round(Math.abs(sin(time * 4)) * 3)
    poly(c, '#fff6db', x - 4, ay + 4, x, ay, x + 4, ay + 4, x + 4, ay + 6, x, ay + 2, x - 4, ay + 6)
  }
}
function label(c, text, x, y, size, align) {
  c.font = 'bold ' + size + 'px ui-monospace,Consolas,monospace'
  c.textAlign = align
  c.textBaseline = 'middle'
  c.lineJoin = 'round'
  c.lineWidth = 3
  c.strokeStyle = ink
  c.strokeText(text, round(x), round(y))
  c.fillStyle = '#fff6db'
  c.fillText(text, round(x), round(y))
}

export function createRenderer(canvas, sky) {
  const c = canvas.getContext('2d')
  const land = terrain()
  return function draw(
    time,
    { distance, motion, clock, facing, foes, prize, pet, hurt, height, bits, coins, pulse, combo },
  ) {
    const camera = round(distance)
    const x = start + camera
    c.clearRect(0, 0, W, H)
    if (sky.naturalWidth) {
      c.imageSmoothingEnabled = true
      c.drawImage(sky, -round((distance / route) * 220), 0, 540, H)
      c.imageSmoothingEnabled = false
    }
    // A flock over the valley travels independently of the camera.
    for (let i = 0; i < 5; i++) {
      const bx = 208 + i * 13 - distance * 0.15 + sin(time * 0.4) * 7
      const by = 33 + (i % 3) * 5 + sin(time + i) * 2
      const flap = sin(i + time * 4) * 3
      line(c, '#513c56', 1, bx - 4, by + flap, bx, by)
      line(c, '#513c56', 1, bx, by, bx + 4, by + flap)
    }
    for (let i = 0; i < 18; i++) {
      const tx = i * 62 - round(distance * 0.64)
      if (tx > -28 && tx < W + 28) pine(c, tx, 164, 22 + noise(i) * 38)
    }
    if (camera > 840) mill(c, 1235 - camera, time)
    c.drawImage(land, -camera, 0)
    for (const [i, mark] of stones.entries()) {
      const offset = mark - distance
      const py = ground(start + mark) - 31
      if (offset > 0 && offset < 235) gem(c, start + offset, py + sin(time * 3 + i) * 3, 5)
      if (offset <= 0 && offset > -26) {
        for (let j = 0; j < 8; j++) {
          const a = (j * PI) / 4
          box(c, '#ffec72', start + offset * (1 + cos(a)), py + offset * (1 + sin(a)), 3, 3)
        }
      }
      if (offset <= 0) gem(c, 14 + i * 12, 14, 3)
      else {
        poly(c, '#243555a6', 10 + i * 12, 14, 14 + i * 12, 9, 18 + i * 12, 14, 14 + i * 12, 19)
        box(c, '#fff6db', 13 + i * 12, 12, 2, 2)
      }
    }
    const level = (at) => ground(at) - (bridge(at) ? 3 : 1)
    for (const foe of foes) slime(c, foe.x - camera, level(foe.x), foe, clock)
    if (prize) balloon(c, prize.x - camera, ground(prize.x) - 80, clock)
    kitten(c, start + pet.x, level(x + pet.x), distance, time, motion, pet.height, facing)
    if (!hurt || round(hurt * 12) % 2) traveler(c, start, level(x), distance, time, motion, height, facing)
    for (const bit of bits) {
      const bx = bit.x - camera
      if (bit.text) label(c, bit.text, bx, bit.y, 11, 'center')
      else if (bit.heart) heart(c, bx, bit.y)
      else if ('coin' in bit) coin(c, bx, bit.y, clock * 9 + bit.coin)
      else box(c, bit.color, bx, bit.y, bit.life > 0.35 ? 3 : 2, bit.life > 0.35 ? 3 : 2)
    }
    if (coins) {
      coin(c, W - 16, 15, clock * 3)
      label(c, String(coins), W - 25, 15 + round(-pulse * 3), 13, 'right')
      if (combo > 1) label(c, 'x' + combo, W - 12, 32, 11, 'right')
    }
    for (let i = 0; i < 28; i++) {
      const px = (noise(i) * W + 2 * W - distance * 0.35 + sin(time + i) * 10) % W
      const py = 65 + noise(i + 75) * 91 + sin(time * 1.4 + i) * 7
      box(c, '#fff6ab', px, py, 2, 1)
    }
    // Near plants pass faster than the path and never obscure the traveler's feet.
    for (let i = 0; i < 350; i++) {
      const px = i * 5 - round(distance * 1.3)
      if (px < -6 || px > W || bridge(px + camera)) continue
      const py = 174 + round(noise(i) * 10)
      line(c, '#478431', 4, px, 185, px + 4, py - 9)
      if (noise(i + 35) > 0.4) flower(c, px, py, i)
    }
  }
}
