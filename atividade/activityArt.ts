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
  [180, 320],
  [90, 160],
  [270, 160],
  [90, 480],
  [270, 480],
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
  c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
  c.clearRect(0, 0, w, h);
  const darkInk = d.color === 'black',
    ink = darkInk ? '#091b27' : '#ffffff',
    accent = d.color === 'brand' ? '#42f0d1' : ink;
  const primary = c.createLinearGradient(26, 0, 334, 0);
  primary.addColorStop(0, d.color === 'brand' ? '#00e4b2' : ink);
  primary.addColorStop(1, d.color === 'brand' ? '#61baff' : ink);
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
    g.addColorStop(0, darkInk ? '#bdeee9' : '#0d4850');
    g.addColorStop(1, darkInk ? '#edf5ff' : '#060b14');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    if (media) {
      const mw = 'videoWidth' in media ? media.videoWidth : media.naturalWidth,
        mh = 'videoHeight' in media ? media.videoHeight : media.naturalHeight;
      const s = Math.max(w / mw, h / mh);
      c.drawImage(media, (w - mw * s) / 2, (h - mh * s) / 2, mw * s, mh * s);
      const shade = c.createLinearGradient(0, 0, 0, h);
      const rgb = darkInk ? '255,255,255' : '0,5,12';
      for (const [stop, op] of [
        [0, 0.53],
        [0.22, 0.08],
        [0.55, 0.36],
        [0.8, 0.8],
        [1, 0.64],
      ])
        shade.addColorStop(stop, 'rgba(' + rgb + ',' + op + ')');
      c.fillStyle = shade;
      c.fillRect(0, 0, w, h);
    } else {
      c.strokeStyle = primary;
      c.lineWidth = 0.6;
      for (let i = 0; i < 46; i++) {
        c.globalAlpha = 0.32 - i * 0.006;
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
      c.globalAlpha = 1;
    }
  }
  c.save();
  c.filter = darkInk ? 'brightness(0)' : 'brightness(0) invert(1)';
  c.drawImage(logo, 21, 35, 85, (85 * logo.naturalHeight) / logo.naturalWidth);
  c.restore();
  const items = indicators(a, t, lang);
  const [hero, unit] = items[0];
  c.save();
  const center = anchors[d.position - 1];
  const compact = d.position !== 1;
  const scale = d.size * (compact ? 0.51 : 1);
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
    text(a.title, 22, -145, compact ? 24 : 15, 286);
    text(hero + (a.meters ? ' ' + unit : ''), 20, -78, 53, 286);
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
    text(a.title, 180, -73, compact ? 24 : 17, 250, ink, 'center');
  } else {
    const win = d.style === 'achievement';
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
    text(win ? (a.record ? t('record') : t('milestone')) : a.title, 180, -257, 13, 176, accent, 'center');
    text(
      win && !a.record && !a.meters ? a.sets + ' ' + t('sets') : hero + (a.meters ? ' ' + unit : ''),
      180,
      -207,
      35,
      185,
      ink,
      'center',
    );
    text(a.record || (a.meters ? time(a.seconds) : a.title), 180, -178, 15, 170, ink, 'center');
    stats = items.slice(a.meters ? 2 : 1);
  }
  stats.forEach(([v, k], i) => {
    const x = 22 + i * 100;
    text(v, x, -25, compact ? 28 : 24, 94);
    text(k, x, -5, compact ? 17 : 12, 96, ink, 'left', 400);
  });
  c.restore();
}
