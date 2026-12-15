export type Point = [number, number];
export type Lift = { name: string; weight: number; unit: string; reps?: number };
export type TrainingArt = {
  title: string;
  seconds: number;
  meters?: number;
  climb?: number;
  sport: string;
  sets?: number;
  count?: number;
  lifts?: Lift[];
  path?: Point[];
  record?: string;
  streets?: { roads: [number, Point[]][] };
};
export type ArtStyle = 'essential' | 'performance' | 'route' | 'orbital' | 'achievement';
export type Design = {
  style: ArtStyle;
  color: 'brand' | 'white' | 'black';
  size: number;
  position: 1 | 2 | 3 | 4 | 5;
};
export type Translate = (key: string) => string;
export const anchors = [
  // Center and quadrants of the region above captions and left of Feed actions.
  [156, 270],
  [88, 176],
  [224, 176],
  [88, 370],
  [224, 370],
] as const;
export function styles(a: TrainingArt): ArtStyle[] {
  const result: ArtStyle[] = ['essential', 'performance'];
  if ((a.path?.length ?? 0) > 1) result.push('route');
  result.push('orbital');
  if (a.record || (a.meters && a.meters >= 1000) || (a.sets && a.sets >= 10)) result.push('achievement');
  return result;
}
export function time(sec: number) {
  const n = Math.round(sec);
  return [...(n >= 3600 ? [Math.floor(n / 3600)] : []), Math.floor(n / 60) % 60, n % 60]
    .map((x) => String(x).padStart(2, '0'))
    .join(':');
}
export function indicators(a: TrainingArt, t: Translate, locale: string) {
  const num = (x: number, n = 0) =>
    x.toLocaleString(locale, { minimumFractionDigits: n, maximumFractionDigits: n });
  const m = a.meters || 0,
    swim = /swim|natacao/i.test(a.sport),
    ride = /cycl|bik|cicl|skating/i.test(a.sport);
  const items = [[time(a.seconds), t('time')]];
  if (m > 0) {
    items.unshift(swim || m < 1000 ? [num(m), 'm'] : [num(m / 1000, 2), 'km']);
    if (a.seconds > 0)
      items.push(
        ride
          ? [num((m * 3.6) / a.seconds, 1), 'km/h']
          : [time((a.seconds * (swim ? 100 : 1000)) / m), t('pace') + (swim ? ' /100 m' : ' /km')],
      );
    if (a.climb && a.climb > 0) items.push([num(a.climb) + ' m', t('climb')]);
  } else {
    if (a.count) items.push([num(a.count), t('exercises')]);
    if (a.sets) items.push([num(a.sets), t('sets')]);
  }
  return items;
}
// Keep the authored composition centered. Only the background extends beyond it.
export function frame(c: CanvasRenderingContext2D) {
  const { width, height } = c.canvas;
  const unit = Math.min(width / 360, height / 640);
  const x = (width / unit - 360) / 2,
    y = (height / unit - 640) / 2;
  c.setTransform(unit, 0, 0, unit, x * unit, y * unit);
  return { x, y };
}
export function fitMedia(c: CanvasRenderingContext2D, media: HTMLImageElement | HTMLVideoElement, bounds = frame(c)) {
  const mw = 'videoWidth' in media ? media.videoWidth : media.naturalWidth;
  const mh = 'videoHeight' in media ? media.videoHeight : media.naturalHeight;
  if (!mw || !mh) return;
  const { x, y } = bounds;
  const fit = Math.min(360 / mw, 640 / mh);
  const w = mw * fit,
    h = mh * fit,
    left = (360 - w) / 2,
    top = (640 - h) / 2;
  // Extend boundary pixels continuously into the margins, including the corners.
  const segments = (length: number, start: number, size: number, pad: number) => [
    [0, 1, -pad, pad + start + 0.5],
    [0, length, start, size],
    [length - 1, 1, start + size - 0.5, pad + start + 0.5],
  ];
  segments(mw, left, w, x).forEach(([sx, sw, dx, dw], i) => {
    segments(mh, top, h, y).forEach(([sy, sh, dy, dh], j) => {
      if ((i !== 1 || j !== 1) && dw > 0.5 && dh > 0.5) c.drawImage(media, sx, sy, sw, sh, dx, dy, dw, dh);
    });
  });
  c.drawImage(media, left, top, w, h);
  // Blend only the extended pixels into the surrounding surface.
  for (const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]]) {
    const margin = dx ? left+x : top+y;
    if (margin < 1) continue;
    const ax = 180 + dx*w/2, ay = 320 + dy*h/2;
    const fade = c.createLinearGradient(ax,ay,ax+dx*margin,ay+dy*margin);
    fade.addColorStop(0,'rgba(9,17,24,0)');
    fade.addColorStop(.28,'rgba(9,17,24,.94)');
    fade.addColorStop(1,'#091118');
    c.fillStyle=fade;
    c.fillRect(-x,-y,360+2*x,640+2*y);
  }
}
// Export and preview all use the same 360 × 640 coordinates.
export function drawArt(
  canvas: HTMLCanvasElement,
  a: TrainingArt,
  d: Design,
  logo: HTMLImageElement,
  t: Translate,
  lang: string,
  media?: HTMLImageElement | HTMLVideoElement,
  progress = 1,
) {
  const c = canvas.getContext('2d')!;
  const w = 360,
    h = 640;
  const { x: padX, y: padY } = frame(c);
  const background = () => c.fillRect(-padX, -padY, w + 2 * padX, h + 2 * padY);
  const darkInk = d.color === 'black',
    ink = darkInk ? '#091b27' : '#ffffff',
    accent = d.color === 'brand' ? '#42f0d1' : ink;
  const primary = c.createLinearGradient(26, 0, 334, 0);
  primary.addColorStop(0, d.color === 'brand' ? '#2CB498' : ink);
  primary.addColorStop(1, d.color === 'brand' ? '#4C89BC' : ink);
  function text(
    str: string,
    x: number,
    y: number,
    px: number,
    max: number,
    color: string | CanvasGradient = ink,
    align: CanvasTextAlign = 'left',
    weight = 550,
  ) {
    c.textAlign = align;
    c.fillStyle = color;
    c.font = weight + ' ' + px + 'px Sora, sans-serif';
    while (c.measureText(str).width > max && px > 11) c.font = weight + ' ' + --px + 'px Sora, sans-serif';
    if (c.measureText(str).width > max) {
      while (str.length && c.measureText(str + '…').width > max) str = str.slice(0, -1);
      str += '…';
    }
    c.fillText(str, x, y);
  }
  {
    const g = c.createRadialGradient(60, 120, 0, 120, 160, 540);
    g.addColorStop(0, darkInk ? '#bdeee9' : '#123b40');
    g.addColorStop(1, darkInk ? '#edf5ff' : '#0c0d0f');
    c.fillStyle = g;
    background();
    if (media) {
      fitMedia(c, media, {x:padX,y:padY});
      const shade = c.createLinearGradient(0, -padY, 0, h + padY);
      const rgb = darkInk ? '255,255,255' : '0,5,12';
      for (const [stop, op] of [
        [0, 0.94],
        [0.21, 0.6],
        [0.33, 0.08],
        [0.55, 0.36],
        [0.8, 0.8],
        [1, 0.98],
      ])
        shade.addColorStop(stop, 'rgba(' + rgb + ',' + op + ')');
      c.fillStyle = shade;
      background();
    } else {
      c.save();
      c.translate(-padX, -padY);
      c.scale(1 + (2 * padX) / w, 1 + (2 * padY) / h);
      c.strokeStyle = primary;
      c.lineWidth = 0.6;
      for (let i = 0; i < 32; i++) {
        c.globalAlpha = 0.24 - i * 0.006;
        c.beginPath();
        c.moveTo(-30, 100 + i * 2);
        c.bezierCurveTo(120, 145 + i * 2, 110, -46 + i * 3, 260, 60 + i * 3);
        c.bezierCurveTo(320, 96 + i * 3, 350, 83 + i * 2, 410, 52 + i * 3);
        c.stroke();
        c.globalAlpha *= 0.7;
        c.beginPath();
        c.moveTo(-5, 535 + i * 3);
        c.bezierCurveTo(138, 420 + i * 4, 223, 750 - i * 3, 395, 482 + i * 3);
        c.stroke();
      }
      c.restore();
    }
  }
  c.save();
  c.filter = darkInk ? 'brightness(0)' : 'brightness(0) invert(1)';
  c.drawImage(logo, 22, 54, 85, (85 * logo.naturalHeight) / logo.naturalWidth);
  c.restore();
  const items = indicators(a, t, lang);
  const [hero, unit] = items[0];
  c.save();
  const center = anchors[d.position - 1];
  const compact = d.position !== 1;
  if (compact && d.style === 'essential') {
    c.translate(center[0], center[1]);
    c.scale(d.size * 0.86, d.size * 0.86);
    if (media) {
      c.fillStyle = darkInk ? 'rgba(255,255,255,.82)' : 'rgba(12,13,15,.76)';
      c.beginPath();
      c.roundRect(-79, -68, 158, 136, 16);
      c.fill();
    }
    text(a.title, 0, -43, 12, 138, ink, 'center');
    text(hero + (a.meters ? ' ' + unit : ''), 0, -8, 28, 138, ink, 'center', 700);
    c.fillStyle = primary;
    c.fillRect(-67, 5, 134, 2);
    const rest = items.slice(1, 3);
    rest.forEach(([v, k], i) => {
      const x = rest.length === 1 ? 0 : i * 70 - 35;
      text(v, x, 31, 16, 66, ink, 'center', 650);
      text(k, x, 49, 11, 66, ink, 'center', 400);
    });
    c.restore();
    return;
  }
  const scale = d.size * (compact ? 0.405 : d.style === 'route' ? 0.79 : 0.84);
  const half =
    d.style === 'essential'
      ? 81
      : d.style === 'performance'
        ? 70 + 26 * Math.min(3, a.lifts?.length || 0)
        : 186;
  c.translate(center[0], center[1]);
  c.scale(scale, scale);
  c.translate(d.style === 'essential' || d.style === 'performance' ? -165 : -180, half);
  if (media) {
    c.shadowColor = darkInk ? '#ffffff90' : '#020810aa';
    c.shadowBlur = canvas.width / 90;
  }
  if (compact && d.style === 'performance' && a.lifts?.length) {
    const lifts = a.lifts.slice(0, 3);
    const top = -half - (52 * lifts.length + 44);
    text(a.title, 165, top, 29, 300, ink, 'center');
    text(t('max'), 165, top + 31, 20, 300, accent, 'center');
    lifts.forEach((l, index) => {
      const y = top + 76 + index * 87;
      text(l.name, 165, y, 25, 298, ink, 'center');
      text(
        l.weight.toLocaleString(lang) + ' ' + l.unit + (l.reps ? ' × ' + l.reps : ''),
        165,
        y + 34,
        31,
        296,
        accent,
        'center',
      );
    });
    text(
      time(a.seconds) + '  ·  ' + a.sets + ' ' + t('sets'),
      165,
      top + 85 + lifts.length * 87,
      22,
      300,
      ink,
      'center',
    );
    c.restore();
    return;
  }
  let stats = items.slice(0, 3);
  if (d.style === 'essential') {
    text(a.title, 22, -149, 16, 286, ink, 'left', 500);
    text(hero + (a.meters ? ' ' + unit : ''), 20, -81, 57, 286, ink, 'left', 700);
    c.fillStyle = primary;
    c.fillRect(22, -60, 286, 2);
    stats = items.slice(1, 4);
  } else if (d.style === 'performance') {
    const lifts = a.lifts?.slice(0, 3) ?? [];
    text(a.title, 22, -118 - lifts.length * 52, 23, 286);
    if (lifts.length) {
      text(t('max'), 22, -90 - lifts.length * 52, 12, 285, accent);
      lifts.forEach((l, i) => {
        const y = -100 - (lifts.length - i - 1) * 52;
        c.globalAlpha = 0.2;
        c.fillStyle = ink;
        c.fillRect(22, y + 25, 286, 0.7);
        c.globalAlpha = 1;
        text(l.name, 22, y, 16, 180);
        if (l.reps) text(l.reps + ' reps', 22, y + 17, 12, 150, ink, 'left', 400);
        text(l.weight.toLocaleString(lang) + ' ' + l.unit, 308, y + 5, 24, 95, accent, 'right');
      });
    } else if (a.climb) text(t('climb') + '  ' + Math.round(a.climb) + ' m', 22, -80, 17, 280, accent);
  } else if (d.style === 'route' && a.path?.length) {
    if (a.streets && !compact) {
      c.save();
      c.beginPath();
      c.roundRect(17, -377, 326, 289, 20);
      c.clip();
      c.fillStyle = darkInk ? '#e9eef0' : '#101820';
      c.fillRect(17, -377, 326, 289);
      const palette = darkInk
        ? ['#cbe3d9', '#a1cbe6', '#9ebcb5', '#bdc8ce', '#fff']
        : ['#142f2e', '#12425a', '#295152', '#263744', '#496071'];
      for (const [kind, coords] of a.streets.roads) {
        c.beginPath();
        for (const [x, y] of coords) c.lineTo(180 + x * 0.205, -234 + y * 0.205);
        if (kind < 2) {
          c.fillStyle = palette[kind];
          c.fill();
        } else {
          c.strokeStyle = palette[kind];
          c.lineWidth = kind === 4 ? 2.5 : kind === 3 ? 1.4 : 0.7;
          c.stroke();
        }
      }
      c.fillStyle = darkInk ? '#ffffffdf' : '#09121bd9';
      c.fillRect(17, -107, 326, 19);
      text('© OpenStreetMap contributors · openstreetmap.org', 180, -94, 10, 310, ink, 'center', 500);
      c.restore();
    }
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.lineWidth = 4;
    c.strokeStyle = primary;
    c.beginPath();
    const distance = progress * (a.path.length - 1);
    const end = Math.min(a.path.length - 1, Math.floor(distance));
    const [x0, y0] = a.path[end],
      [x1, y1] = a.path[end + 1] || a.path[end];
    const tip: Point = [x0 + (x1 - x0) * (distance - end), y0 + (y1 - y0) * (distance - end)];
    c.globalAlpha = 0.28;
    for (const [x, y] of a.path) c.lineTo(180 + x * 258, -234 + y * 258);
    c.stroke();
    c.globalAlpha = 1;
    c.beginPath();
    for (let i = 0; i <= end; i++) {
      const [x, y] = a.path[i];
      c.lineTo(180 + x * 258, -234 + y * 258);
    }
    c.lineTo(180 + tip[0] * 258, -234 + tip[1] * 258);
    c.stroke();
    for (const [x, y] of [a.path[0], tip]) {
      c.beginPath();
      c.arc(180 + x * 258, -234 + y * 258, 5, 0, Math.PI * 2);
      c.fillStyle = ink;
      c.fill();
    }
    text(a.title, 180, -62, compact ? 24 : 17, 300, ink, 'center');
  } else if (d.style === 'achievement') {
    c.save();
    c.translate(180, -284);
    c.strokeStyle = primary;
    c.lineWidth = 3;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (const dir of [-1, 1]) {
      c.save();
      c.scale(dir, 1);
      for (let i = 0; i < 7; i++) {
        c.save();
        c.rotate(-0.36 + i * 0.22);
        c.fillStyle = primary;
        c.beginPath();
        c.ellipse(58, 0, 4, 10, 0.55, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
      c.beginPath();
      c.moveTo(21, -20);
      c.lineTo(34, -20);
      c.quadraticCurveTo(32, 2, 17, 2);
      c.stroke();
      c.restore();
    }
    c.beginPath();
    c.moveTo(-22, -27);
    c.lineTo(22, -27);
    c.bezierCurveTo(22, 25, -22, 25, -22, -27);
    c.moveTo(0, 12);
    c.lineTo(0, 24);
    c.moveTo(-13, 24);
    c.lineTo(13, 24);
    c.stroke();
    c.restore();
    text(a.record ? t('record') : t('milestone'), 180, -194, compact ? 24 : 17, 302, accent, 'center', 650);
    text(a.record || hero + (a.meters ? ' ' + unit : ''), 180, -121, 62, 298, ink, 'center', 750);
    text(
      a.record ? hero + ' ' + unit + '  ·  ' + a.title : a.title,
      180,
      -86,
      compact ? 23 : 15,
      304,
      ink,
      'center',
    );
    c.fillStyle = primary;
    c.fillRect(22, -61, 316, 1.5);
    stats = items.filter(([v]) => v !== hero && v !== a.record).slice(0, 3);
  } else {
    c.save();
    c.translate(180, -225);
    c.strokeStyle = primary;
    c.lineWidth = 0.9;
    c.globalAlpha = 0.56;
    c.shadowBlur = 0;
    for (let i = 0; i < 36; i++) {
      c.beginPath();
      c.ellipse(
        0,
        0,
        137,
        104 + 7 * Math.sin(progress * Math.PI * 2),
        (i * Math.PI) / 36 + (progress * Math.PI) / 3,
        0,
        2 * Math.PI,
      );
      c.stroke();
    }
    c.restore();
    text(a.title, 180, -257, 13, 176, accent, 'center');
    text(hero + (a.meters ? ' ' + unit : ''), 180, -207, 35, 185, ink, 'center');
    text(a.record || (a.meters ? time(a.seconds) : a.title), 180, -178, 15, 170, ink, 'center');
    stats = items.slice(a.meters ? 2 : 1);
  }
  stats.forEach(([v, k], i) => {
    const x =
      180 +
      (i - (stats.length - 1) / 2) * 104 -
      (d.style === 'performance' || d.style === 'essential' ? 15 : 0);
    text(v, x, -25, compact ? 28 : 24, 100, ink, 'center');
    text(k, x, -5, compact ? 17 : 12, 100, ink, 'center', 400);
  });
  c.restore();
}
