// Align each illustrated display with the fixed canvas. Coordinates refer to the 1254px source images.
function screen(x, y, w, h) {
  return {
    width: w * 100 + '%',
    height: h * 100 + '%',
    left: 50 - ((w * x) / 1254) * 100 + '%',
    top: 46 - ((h * y) / 1254) * 100 + '%',
  }
}

export function storyStops(pick) {
  return [
    {
      image: '/evening/pov0.webp',
      hue: '#ffda88',
      hardware: 'monitor',
      framing: screen(624, 521, 1.01, 1.12),
      time: '08:30',
      name: pick('书房', 'Home'),
      device: pick('电脑', 'PC'),
      title: pick('电脑游戏，', 'Your PC games,'),
      accent: pick('带出门玩。', 'on the go.'),
      copy: pick(
        '电脑留在家里，游戏带在身边。用 Sunshine 和 Moonlight 配好远程连接，出门前让电脑保持开机。',
        'Install Sunshine on your PC and pair Moonlight at home. Set up remote access and leave your PC on.',
      ),
      cat: [15, 65],
    },
    {
      image: '/evening/pov1.webp',
      hue: '#94d6f5',
      hardware: 'phone',
      framing: screen(616, 606, 1.02, 1.16),
      time: '09:15',
      name: pick('地铁', 'Metro'),
      device: pick('手机', 'Phone'),
      title: pick('还有三站，', 'Three stops.'),
      accent: pick('够过一关。', 'One more level.'),
      copy: pick(
        '列车驶上跨江大桥。找个位置坐下，搭起腿，双手横握手机，点开刚才的存档，趁到站前再走一段。',
        'The train crosses the river. Take a seat, cross your legs and pick up your saved game on your phone before your stop.',
      ),
    },
    {
      image: '/evening/pov2.webp',
      hue: '#98d771',
      hardware: 'pad',
      framing: screen(626, 577, 1.17, 1.24),
      time: '10:40',
      name: pick('江边公园', 'Park'),
      device: pick('掌机', 'Handheld'),
      title: pick('树荫底下，', 'Find a tree.'),
      accent: pick('接着探索。', 'Keep exploring.'),
      copy: pick(
        '把外套往草帽下一垫，侧坐在树荫里。掌机连上手机热点，沿着石桥去找山那头的风车。',
        'Tuck your jacket under your sun hat. Connect your handheld to your phone hotspot and cross the bridge toward the windmill.',
      ),
    },
    {
      image: '/evening/pov3.webp',
      hue: '#f9bf7b',
      hardware: 'tablet',
      framing: screen(627, 537, 1.03, 1.09),
      time: '14:20',
      name: pick('奶茶店', 'Tea shop'),
      device: pick('平板', 'Tablet'),
      title: pick('奶茶半糖，', 'Half sugar.'),
      accent: pick('画质高两档。', 'Higher quality.'),
      copy: pick(
        '把平板支在窗边，接过掌机上的进度。左手捧着奶茶，右手拨动摇杆，看看山下的风景。',
        'Prop the tablet by the window and pick up where you left off. Sip your tea and pan across the valley with the right stick.',
      ),
    },
    {
      image: '/evening/pov4.webp',
      hue: '#ff9058',
      hardware: 'phone',
      framing: screen(624, 547, 1.04, 1.21),
      time: '18:35',
      name: pick('串串香烧烤店', 'BBQ stall'),
      device: pick('手机', 'Phone'),
      title: pick('烤串上桌，', 'Skewers up.'),
      accent: pick('歇一会儿。', 'Take a break.'),
      copy: pick(
        '手机架在桌上，腾出手来吃串。趁这段过场动画，看看江对岸的灯一盏盏亮起来。',
        'Set the phone on its stand and grab a skewer. As the cutscene plays, the lights come on across the river.',
      ),
    },
    {
      image: '/evening/pov5.webp',
      hue: '#8592ec',
      hardware: 'dashboard',
      framing: screen(626, 590, 1.06, 1.19),
      time: '20:50',
      name: pick('私家车副驾', 'Front passenger'),
      device: pick('车机', 'Car display'),
      title: pick('坐在副驾，', 'Park by the river.'),
      accent: pick('看两座城。', 'Two skylines.'),
      copy: pick(
        '车停在江边，给车机连上手柄。抬头是对岸的万家灯火，低头在副驾屏上继续逛山城。',
        'Parked by the river, pair a controller with the car. Explore the hilltop town on the passenger display as the city lights shimmer across the water.',
      ),
    },
    {
      image: '/evening/pov6.webp',
      hue: '#be93da',
      hardware: 'tablet',
      framing: screen(624, 601, 1.07, 1.04),
      time: '22:10',
      name: pick('浴缸里', 'Bath'),
      device: pick('平板', 'Tablet'),
      title: pick('泡个热水澡，', 'A warm bath.'),
      accent: pick('看完结局。', 'Roll credits.'),
      copy: pick(
        '把平板架在横跨浴缸的木板上，靠着缸背坐好。拿起手柄，陪小勇者走完最后一段路。',
        'Set the tablet on the wooden tray across the tub. Lean back, pick up the controller and guide the little hero home.',
      ),
      cat: [28, 22],
    },
  ]
}
