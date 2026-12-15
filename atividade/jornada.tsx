import { createRoot } from 'react-dom/client';
import {
  Heart,
  MessageCircle,
  Send,
  Ellipsis,
  House,
  Compass,
  Activity,
  ShoppingBag,
  UserRound,
  ArrowLeft,
} from 'lucide-react';
import { useState } from 'react';
const strings = {
  activity_art: {
    preview: 'Prévia em tela cheia',
    highlights: 'Escolher destaques',
    more: 'Ver exercícios',
    carousel: 'Incluir todas as cargas no carrossel',
    finish: 'Salvar e compartilhar atividade',
    activity: 'Atividade',
    back: 'Voltar',
    remove: 'Remover atividade',
    essential: 'Essencial',
    performance: 'Desempenho',
    route: 'Percurso',
    orbital: 'Orbital',
    achievement: 'Conquista',
    brand: 'Original',
    white: 'Branco',
    black: 'Preto',
    size: 'Tamanho',
    position: 'Posição',
    privacy: 'O trajeto pode revelar locais que você frequenta. Confira antes de compartilhar.',
    animate: 'Animação',
    auto: 'Automático',
    gallery: 'Galeria',
    camera: 'Câmera',
    save: 'Salvar',
    share: 'Compartilhar',
    error: 'Não foi possível preparar a atividade. Tente outro arquivo ou treino.',
    preparing: 'Preparando…',
    apply: 'Usar no Estúdio',
    cancel: 'Cancelar',
    time: 'Tempo',
    pace: 'Ritmo',
    climb: 'Elevação',
    exercises: 'Exercícios',
    sets: 'Séries',
    max: 'Carga máxima por exercício',
    record: 'Recorde pessoal',
    milestone: 'Treino concluído',
    choose: 'Escolha uma atividade',
    empty: 'Nenhuma atividade disponível neste período.',
    older: 'Anteriores',
    newer: 'Recentes',
    publish: 'Compartilhar atividade',
    loading: 'Carregando…',
    model: 'Modelo',
    settings: 'Ajustes',
    background: 'Fundo',
    picks: 'Destaques',
    p1: 'Centro',
    p2: 'Superior esquerdo',
    p3: 'Superior direito',
    p4: 'Inferior esquerdo',
    p5: 'Inferior direito',
  },
};
const t = (k) => strings.activity_art[k];
const run = {
  title: 'Volta no parque',
  seconds: 1547,
  meters: 4945,
  climb: 68,
  sport: 'running',
  path: [
    [0, 0.48],
    [-0.34, 0.26],
    [-0.24, 0.11],
    [-0.32, 0.04],
    [-0.13, -0.33],
    [0, -0.25],
    [0.12, -0.47],
    [0.45, -0.3],
    [0.24, 0.04],
    [0.39, 0.11],
    [0.2, 0.4],
    [0.07, 0.34],
    [0, 0.48],
  ],
};
const strength = {
  title: 'Treino de inferiores',
  sport: 'strength',
  seconds: 3248,
  sets: 32,
  count: 10,
  lifts: [
    { name: 'Leg press 45°', weight: 120, unit: 'kg', reps: 10 },
    { name: 'Agachamento livre', weight: 80, unit: 'kg', reps: 6 },
    { name: 'Cadeira extensora', weight: 45, unit: 'kg', reps: 12 },
    ...['Mesa flexora', 'Elevação pélvica', 'Panturrilha', 'Afundo', 'Adutora', 'Abdutora', 'Stiff'].map(
      (name, i) => ({ name, weight: [35, 90, 40, 20, 30, 50, 65][i], unit: 'kg', reps: 10 }),
    ),
  ],
};
const list = [
  run,
  strength,
  {
    ...run,
    title: 'Meu primeiro sub-25',
    meters: 5000,
    seconds: 1476,
    record: '24:36',
    path: undefined,
    climb: undefined,
  },
];
const CHROME = `<div class="island"></div><div class="status"><span>9:41</span><i><svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.500" width="3" height="6.500" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg><svg width="26" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.500" fill="none" stroke="currentColor" stroke-opacity=".5"/><rect x="2.500" y="2.500" width="19" height="8" rx="2" fill="currentColor"/></svg></i></div><div class="hbar"></div>`;
import { useRef, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  ImagePlus,
  Check,
  SlidersHorizontal,
  Share2,
  Route,
  Clock3,
  Footprints,
  Dumbbell,
  MapPin,
  Maximize2,
  CirclePlay,
  ArrowUpRight,
  Grid2x2,
  Medal,
  Camera,
  Bookmark,
  Plus,
  Repeat2,
  EllipsisVertical,
} from 'lucide-react';
import { drawArt, fitMedia, styles } from './activityArt';
import { exportArt } from './activityExport';
import './jornada.css';
import { Search, CheckCircle2 } from 'lucide-react';
import streets from './ibirapuera.json';
import {
  Music2,
  AtSign,
  Tag,
  Globe2,
  X,
  Activity as Pulse,
  Images,
  Map as MapIcon,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
const tabs = [
  'Treino',
  'MyFit',
  'Máscara',
  'Posição',
  'Percurso',
  'Cargas',
  'Conquista',
  'Publicar',
  'Feed',
  'Criar',
  'Estúdio',
  'Orbital',
];
const order = [9, 0, 1, 2, 3, 4, 11, 5, 6, 10, 7, 8];
const options = {
  Música: ['Aurora · OnlyFit Beats', 'Movimento · Studio Sessions', 'Ritmo livre · Run Club'],
  Localização: ['Parque Ibirapuera, São Paulo', 'São Paulo, SP', 'Macapá, AP'],
  'Marcar pessoas': ['@davirocha', '@inesfaria', '@noahblake'],
  Categoria: ['Corrida', 'Musculação', 'Ciclismo'],
  Público: ['Todos', 'Seguidores', 'Amigos próximos'],
  'Vincular oferta': ['Corrida do zero aos 10 km', 'Treino de inferiores'],
};

const photos = ['corrida_female', 'forca_female', 'corrida_male'].map((x) => './img/' + x + '.webp');
const times = ['25:47', '54:08', '24:36'];
const stats = [
  ['4,95 km', '05:13', '68 m'],
  ['10 exercícios', '32 séries', '120 kg'],
  ['5,00 km', '04:55', '42 s'],
];
const logo = new Image();
logo.src = './img/atividade-logo.webp';
function Journey() {
  const [step, setStep] = useState(10),
    [id, select] = useState(0),
    [photo, bg] = useState(true),
    [pos, move] = useState(1),
    [size, resize] = useState(1),
    [style, model] = useState('essential'),
    [color, tint] = useState('brand'),
    [anim, motion] = useState(true),
    [picks, pick] = useState([0, 1, 2]),
    [caption, write] = useState(''),
    [like, heart] = useState(false),
    [notice, tell] = useState(''),
    [custom, upload] = useState(''),
    [light, toggle] = useState(false),
    [full, zoom] = useState(false),
    [panel, open] = useState(''),
    [busy, wait] = useState(false);
  const [query, search] = useState(''),
    [chosen, highlight] = useState(0);
  const [details, edit] = useState({}),
    [hasArt, mask] = useState(true),
    [streetsOn, map] = useState(true),
    [origin, from] = useState(1),
    [filter, filterBy] = useState('Todas');
  const input = useRef(null),
    source = useRef(null),
    timer = useRef(null);
  const base = list[id],
    activity =
      id === 1
        ? { ...base, lifts: picks.map((i) => strength.lifts[i]) }
        : id === 0
          ? {
              ...base,
              path: streets.track.map(([x, y]) => [(x * 0.205) / 258, (y * 0.205) / 258]),
              streets: streetsOn ? streets : undefined,
            }
          : base;
  const design = { style, color, position: pos, size };
  const animated = hasArt && anim && ['route', 'orbital'].includes(style);
  const src =
    (photo || !hasArt) && !(hasArt && style === 'route' && streetsOn && pos === 1)
      ? custom || photos[id]
      : '';
  function toast(s) {
    tell(s);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => tell(''), 2300);
  }
  function page(n) {
    zoom(false);
    open('');
    setStep(n);
  }
  function go(n) {
    page(n);
    if (n === 1) {
      from(1);
      highlight(id);
    }
    if (n === 11) {
      mask(true);
      select(0);
      model('orbital');
      move(1);
      bg(false);
      return;
    }
    if (n >= 2 && n <= 6) {
      if (n === 4) map(true);
      mask(true);
      select(n === 5 ? 1 : n === 6 ? 2 : 0);
      model(n === 4 ? 'route' : n === 5 ? 'performance' : n === 6 ? 'achievement' : 'essential');
      move(n === 3 ? 4 : 1);
      bg(n < 4);
      tint('brand');
      resize(1);
    }
  }
  function start(i) {
    if (step !== 1) from(step);
    mask(true);
    select(i);
    page(2);
    model(i === 1 ? 'performance' : i === 2 ? 'achievement' : 'essential');
    move(1);
    bg(origin === 10 || i === 0);
    resize(1);
  }
  useEffect(
    () => () => {
      if (custom) URL.revokeObjectURL(custom);
    },
    [custom],
  );
  useEffect(() => {
    let stop = false,
      frame = 0,
      video = null;
    const canvases = Array.from(document.querySelectorAll('canvas'));
    if (!canvases.length) return;
    source.current = null;
    let observer: ResizeObserver | undefined;
    async function load() {
      let m;
      if (src) {
        if (src === custom && input.current?.files?.[0]?.type.startsWith('video')) {
          video = document.createElement('video');
          video.muted = true;
          video.playsInline = true;
          video.loop = true;
          video.src = src;
          await video.play();
          m = video;
        } else {
          m = new Image();
          m.src = src;
          await m.decode();
        }
      }
      await Promise.all([logo.decode(), document.fonts.load('650 24px Sora')]);
      if (stop) return;
      source.current = { media: m };
      let last = -100;
      function paint(now) {
        if (stop) return;
        if (now - last > 40) {
          last = now;
          const rendered = new Map<string, HTMLCanvasElement>();
          for (const canvas of canvases) {
            const { clientWidth: w, clientHeight: h } = canvas;
            if (!w || !h) continue;
            if (canvas.width !== 2 * w) canvas.width = 2 * w;
            if (canvas.height !== 2 * h) canvas.height = 2 * h;
            const key = w + 'x' + h;
            const ctx = canvas.getContext('2d')!;
            ctx.resetTransform();
            const previous = rendered.get(key);
            if (previous) ctx.drawImage(previous, 0, 0);
            else if (hasArt)
              drawArt(
                canvas,
                activity,
                design,
                logo,
                t,
                'pt-BR',
                m,
                animated ? Math.min(1, (now % 5200) / 3800) : 1,
              );
            else if (m) {
              ctx.fillStyle = '#0c0d0f';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              fitMedia(ctx, m);
            }
            rendered.set(key, canvas);
          }
        }
        if (animated || video) frame = requestAnimationFrame(paint);
      }
      if (!animated && !video) {
        observer = new ResizeObserver(() => {
          last = -100;
          paint(0);
        });
        canvases.forEach((canvas) => observer.observe(canvas));
      }
      paint(0);
    }
    load().catch(() => {
      if (!stop) toast('Não foi possível abrir a mídia');
    });
    return () => {
      observer?.disconnect();
      stop = true;
      cancelAnimationFrame(frame);
      video?.pause();
    };
  }, [src, id, step, style, size, pos, anim, color, picks, full, streetsOn, hasArt]);
  async function save(share = false) {
    if (!source.current || busy || !hasArt) return;
    wait(true);
    try {
      const blob = await exportArt(
        activity,
        design,
        logo,
        t,
        'pt-BR',
        source.current.media,
        animated ? 'animation' : 'image',
        new AbortController().signal,
      );
      const f = new File(
        [blob],
        'OnlyFit.' + (blob.type.includes('mp4') ? 'mp4' : blob.type.startsWith('video') ? 'webm' : 'png'),
        { type: blob.type },
      );
      if (share && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] });
      else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(f);
        a.download = f.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
        toast('Download iniciado');
      }
    } catch (e) {
      if (e.name !== 'AbortError') toast('Não foi possível exportar a mídia');
    } finally {
      wait(false);
    }
  }
  const action = (title, fn) => (
    <button className="primary" onClick={fn}>
      {title}
    </button>
  );
  const metrics = (
    <div className="metrics">
      {[stats[id][0], times[id], stats[id][1]].map((x, i) => (
        <div key={i}>
          <b>{x}</b>
          <small>
            {[id === 1 ? 'Exercícios' : 'Distância', 'Tempo', id === 1 ? 'Séries' : 'Ritmo /km'][i]}
          </small>
        </div>
      ))}
    </div>
  );
  const normalize = (s) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const matches = list
    .map((item, i) => ({ ...item, i, kind: i === 1 ? 'Musculação' : 'Corrida' }))
    .filter(
      (item) =>
        (filter === 'Todas' || filter === item.kind) &&
        normalize(item.title + ' ' + item.kind).includes(normalize(query.trim())),
    );
  const focus = matches.find((item) => item.i === chosen) || matches[0];
  const picker = (
    <>
      <label className="search">
        <Search />
        <input
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Buscar atividade"
          aria-label="Buscar atividade"
        />
        {query && (
          <button aria-label="Limpar busca" onClick={() => search('')}>
            <X />
          </button>
        )}
      </label>
      <div className="filters">
        {['Todas', 'Corrida', 'Musculação'].map((k) => (
          <button aria-pressed={filter === k} onClick={() => filterBy(k)} key={k}>
            {k}
          </button>
        ))}
      </div>
      {focus ? (
        <>
          <div className="cover pickHero">
            <img src={photos[focus.i]} />
            <div>
              <small>
                {focus.kind} · {['Hoje', 'Ontem', 'Domingo'][focus.i]}
              </small>
              <h1>{focus.title}</h1>
            </div>
          </div>
          <div className="metrics">
            {[
              stats[focus.i][0].split(' exercícios')[0],
              times[focus.i],
              stats[focus.i][1].split(' séries')[0],
            ].map((v, i) => (
              <div key={i}>
                <b>{v}</b>
                <small>
                  {
                    [
                      focus.i === 1 ? 'Exercícios' : 'Distância',
                      'Tempo',
                      focus.i === 1 ? 'Séries' : 'Ritmo /km',
                    ][i]
                  }
                </small>
              </div>
            ))}
          </div>
          <section className="results">
            {matches.map(({ title, i }) => (
              <button className="entry" key={i} aria-pressed={focus.i === i} onClick={() => highlight(i)}>
                <img src={photos[i]} />
                <span>
                  <b>{title}</b>
                  <small>
                    {['Hoje', 'Ontem', 'Domingo'][i]} · {stats[i][0]} · {times[i]}
                  </small>
                </span>
                {focus.i === i ? <CheckCircle2 /> : <ChevronRight />}
              </button>
            ))}
          </section>
          <div className="bottom">{action('Usar esta atividade', () => start(focus.i))}</div>
        </>
      ) : (
        <div className="empty">
          <Search />
          <h3>Nenhuma atividade encontrada</h3>
          <button
            onClick={() => {
              search('');
              filterBy('Todas');
            }}
          >
            Limpar filtros
          </button>
        </div>
      )}
    </>
  );
  const grid = (
    <div className="placement">
      <div className="places">
        {[2, 3, 1, 4, 5].map((p) => (
          <button key={p} aria-label={t('p' + p)} aria-pressed={pos === p} onClick={() => move(p)}>
            {p}
          </button>
        ))}
      </div>
      <section>
        <b>{t('p' + pos)}</b>
        <small>Tamanho · {Math.round(size * 100)}%</small>
        <input
          aria-label="Tamanho"
          type="range"
          min=".78"
          max="1.04"
          step=".02"
          value={size}
          onChange={(e) => resize(+e.target.value)}
        />
      </section>
    </div>
  );
  const loads = (
    <div className="loads">
      {strength.lifts.map((l, i) => (
        <button
          key={i}
          aria-pressed={picks.includes(i)}
          onClick={() => {
            if (picks.includes(i)) {
              if (picks.length > 1) pick(picks.filter((j) => j !== i));
              else toast('Mantenha um destaque');
            } else if (picks.length < 3) pick([...picks, i]);
            else toast('Desmarque uma carga para trocar');
          }}
        >
          <span>{l.name}</span>
          <b>{l.weight} kg</b>
          <i>{picks.includes(i) && <Check size={14} />}</i>
        </button>
      ))}
    </div>
  );
  const art = (
    <>
      <canvas width="720" height="1280" aria-label={activity.title} />
    </>
  );
  function device(isLight) {
    const editing = (step >= 2 && step <= 6) || step === 11;
    const row = (key, Icon) => (
      <button className="line setting" key={key} onClick={() => open(key)}>
        <Icon />
        {key}
        <small>{details[key]}</small>
        <ChevronRight />
      </button>
    );
    return (
      <div className={'col ' + (isLight ? 'lt' : 'dk')} key={String(isLight)}>
        <p>{isLight ? 'Claro' : 'Escuro'}</p>
        <div className="phone">
          <div className={'screen ' + (full || step === 8 ? 'immersive' : '')}>
            <div dangerouslySetInnerHTML={{ __html: CHROME }} />
            <div className="app">
              {!full && step !== 8 && (
                <header>
                  <button
                    aria-label="Voltar"
                    onClick={() =>
                      page(
                        step === 7
                          ? 10
                          : step === 10
                            ? 9
                            : step === 9
                              ? 8
                              : step === 1
                                ? origin === 10
                                  ? 10
                                  : 9
                                : step === 0
                                  ? 1
                                  : step === 2
                                    ? origin
                                    : 2,
                      )
                    }
                  >
                    <ChevronLeft />
                  </button>
                  <h2>
                    {
                      [
                        'Treino concluído',
                        'Escolher atividade',
                        'Máscara de atividade',
                        'Posição da máscara',
                        'Percurso',
                        'Destaques',
                        'Conquista',
                        'Nova publicação',
                        'Feed',
                        'Criar',
                        'Estúdio de postagem',
                        'Orbital',
                      ][step]
                    }
                  </h2>
                  {editing && (
                    <button className="save" disabled={busy} onClick={() => save()}>
                      <Download />
                      {busy ? 'Gerando…' : 'Salvar'}
                    </button>
                  )}
                </header>
              )}
              {step === 9 && (
                <main className="create">
                  <div className="createHero">
                    <img src={photos[0]} />
                    <span>OnlyFit</span>
                    <h1>
                      Compartilhe
                      <br />
                      seu momento.
                    </h1>
                  </div>
                  <button
                    className="entry"
                    onClick={() => {
                      mask(false);
                      bg(true);
                      page(10);
                    }}
                  >
                    <i>
                      <Images />
                    </i>
                    <span>
                      <b>Criar post</b>
                      <small>Foto ou vídeo</small>
                    </span>
                    <ChevronRight />
                  </button>
                  <button
                    className="entry"
                    onClick={() => {
                      from(9);
                      page(1);
                    }}
                  >
                    <i>
                      <Pulse />
                    </i>
                    <span>
                      <b>Compartilhar atividade</b>
                      <small>Usar um treino do MyFit</small>
                    </span>
                    <ChevronRight />
                  </button>
                </main>
              )}
              {step === 10 && (
                <main className="composer">
                  <div className="between">
                    <b>Post</b>
                    <button
                      onClick={() => {
                        from(10);
                        page(hasArt ? 2 : 1);
                      }}
                    >
                      <Pulse />
                      {hasArt ? 'Editar atividade' : 'Adicionar atividade'}
                    </button>
                  </div>
                  <div className="studioMedia">
                    {art}
                    <button aria-label="Ver prévia" onClick={() => zoom(true)}>
                      <Maximize2 />
                    </button>
                  </div>
                  {!full && (
                    <>
                      <div className="between shortcuts">
                        <button onClick={() => input.current.click()}>
                          <ImagePlus />
                          Galeria
                        </button>
                        <button onClick={() => open('Música')}>
                          <Music2 />
                          {details['Música']?.split(' · ')[0] || 'Música'}
                        </button>
                        <button
                          onClick={() => {
                            if (hasArt) mask(false);
                            else {
                              from(10);
                              page(1);
                            }
                          }}
                        >
                          {hasArt ? <X /> : <Pulse />}
                          {hasArt ? 'Sem máscara' : 'Atividade'}
                        </button>
                      </div>
                      {action('Avançar', () => page(7))}
                    </>
                  )}
                  {full && (
                    <button className="dismiss" onClick={() => zoom(false)}>
                      <X />
                    </button>
                  )}
                </main>
              )}
              {step === 0 && (
                <main>
                  <div
                    className="hero"
                    style={{
                      backgroundImage: 'linear-gradient(0deg,#000e,transparent 90%),url(' + photos[id] + ')',
                    }}
                  >
                    <span>
                      <Check /> Concluído
                    </span>
                    <h1>{base.title}</h1>
                  </div>
                  {metrics}
                  <h3>Resumo do treino</h3>
                  {(id === 1
                    ? strength.lifts.slice(0, 3).map((l) => [l.name, l.weight + ' kg'])
                    : [
                        ['Modalidade', 'Corrida'],
                        ['Início', id === 2 ? '06:42' : '06:24'],
                        [id === 2 ? 'Melhora no tempo' : 'Elevação', stats[id][2]],
                      ]
                  ).map(([k, v]) => (
                    <div className="line" key={k}>
                      {k}
                      <b>{v}</b>
                    </div>
                  ))}
                  <div className="bottom">
                    {action('Compartilhar atividade', () => start(id))}
                    <button onClick={() => page(1)}>Ver outras atividades</button>
                  </div>
                </main>
              )}
              {step === 1 && <main className="pickList">{picker}</main>}
              {editing && (
                <>
                  <div className="stage">
                    {art}
                    {(full || id === 1) && (
                      <button aria-label={full ? 'Fechar' : 'Tela cheia'} onClick={() => zoom(!full)}>
                        {full ? <ChevronLeft /> : <Maximize2 />}
                      </button>
                    )}
                  </div>
                  {!full && (
                    <main className="tools">
                      {step === 3 ? (
                        grid
                      ) : step === 5 ? (
                        <>
                          <div className="between">
                            Cargas máximas <small>{picks.length} de 3</small>
                          </div>
                          {loads}
                        </>
                      ) : (
                        <>
                          <div className="models">
                            {styles(activity).map((s) => (
                              <button
                                key={s}
                                aria-pressed={style === s}
                                onClick={() => {
                                  model(s);
                                  if (s === 'route') bg(false);
                                }}
                              >
                                {t(s)}
                              </button>
                            ))}
                          </div>
                          <div className="between">
                            <div className="colors">
                              {['brand', 'white', 'black'].map((c) => (
                                <button key={c} aria-label={t(c)} onClick={() => tint(c)}>
                                  <i className={c}>{color === c && <Check />}</i>
                                </button>
                              ))}
                            </div>
                            {['route', 'orbital'].includes(style) ? (
                              <button role="switch" aria-checked={anim} onClick={() => motion(!anim)}>
                                Animação <i />
                              </button>
                            ) : (
                              <button onClick={() => bg(!photo)}>
                                <Layers />
                                {photo ? 'Sem foto' : 'Com foto'}
                              </button>
                            )}
                          </div>
                          {style === 'route' && (
                            <div className="mapline">
                              <button
                                disabled={pos !== 1}
                                onClick={() => {
                                  map(!streetsOn);
                                  bg(false);
                                }}
                              >
                                <MapIcon />
                                {pos !== 1 ? 'Ruas no centro' : streetsOn ? 'Ocultar ruas' : 'Mostrar ruas'}
                              </button>
                              <small>Trajeto simulado</small>
                            </div>
                          )}
                          <div className="between shortcuts">
                            <button onClick={() => page(3)}>
                              <Grid2x2 />
                              Posição
                            </button>
                            <button onClick={() => input.current.click()}>
                              <ImagePlus />
                              Galeria
                            </button>
                            <button onClick={() => (id === 1 ? (model('performance'), page(5)) : zoom(true))}>
                              {id === 1 ? <Dumbbell /> : <Maximize2 />}
                              {id === 1 ? 'Cargas' : 'Ampliar'}
                            </button>
                          </div>
                        </>
                      )}
                      {action(step === 3 || step === 5 ? 'Aplicar' : 'Usar no Estúdio', () =>
                        page(step === 3 || step === 5 ? 2 : 10),
                      )}
                    </main>
                  )}
                </>
              )}
              {step === 7 && (
                <main>
                  <div className="compose">
                    <canvas width="720" height="1280" aria-label={base.title} />
                    <textarea
                      placeholder="Escreva uma legenda…"
                      value={caption}
                      onChange={(e) => write(e.target.value)}
                      maxLength={2200}
                    />
                  </div>
                  {row('Música', Music2)}
                  {row('Marcar pessoas', AtSign)}
                  {row('Localização', MapPin)}
                  {row('Categoria', Tag)}
                  {row('Público', Globe2)}
                  {row('Vincular oferta', Bookmark)}
                  <div className="bottom">
                    {action('Publicar no Feed', () => {
                      page(8);
                      toast('Prévia do Feed');
                    })}
                  </div>
                </main>
              )}
              {panel && (
                <div className="backdrop" onClick={() => open('')}>
                  <section className="sheet" onClick={(e) => e.stopPropagation()}>
                    <div className="between">
                      <h2>{panel}</h2>
                      <button aria-label="Fechar" onClick={() => open('')}>
                        <X />
                      </button>
                    </div>
                    {options[panel].map((v) => (
                      <button
                        className="line"
                        key={v}
                        onClick={() => {
                          edit({ ...details, [panel]: v });
                          open('');
                        }}
                      >
                        {v}
                        {details[panel] === v && <Check />}
                      </button>
                    ))}
                    {details[panel] && (
                      <button
                        className="line"
                        onClick={() => {
                          edit({ ...details, [panel]: '' });
                          open('');
                        }}
                      >
                        Remover
                      </button>
                    )}
                  </section>
                </div>
              )}
              {step === 8 && (
                <>
                  <div className="post">
                    {art}
                    <div className="socials" hidden={!hasArt}>
                      <button aria-label="Curtir" onClick={() => heart(!like)}>
                        <Heart fill={like ? 'currentColor' : 'none'} />
                        {48 + Number(like)}
                      </button>
                      <button aria-label="Compartilhar" onClick={() => save(true)}>
                        <Send />
                      </button>
                      <button aria-label="Salvar" onClick={() => save()}>
                        <Download />
                      </button>
                    </div>
                    <div className="author">
                      <b>
                        <img src={photos[0]} /> Sofia Neves
                      </b>
                      <small>{[details['Localização'], details['Música']].filter(Boolean).join(' · ')}</small>
                      <h2>{hasArt ? base.title : ''}</h2>
                      <p>
                        {caption || 'Treino de hoje concluído.'} {details['Marcar pessoas']}
                      </p>
                    </div>
                  </div>
                  <div className="shell">
                    {[House, Compass, Activity, ShoppingBag, UserRound].map((Icon, i) => (
                      <button key={i} onClick={() => page([8, 1, 0, 7, 1][i])}>
                        <Icon />
                        {['Feed', 'Explorar', 'MyFit', 'Mercado', 'Perfil'][i]}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {notice && <div className="notice">{notice}</div>}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <>
      <nav className="seg">
        {order.map((i) => (
          <button key={i} aria-pressed={step === i} onClick={() => go(i)}>
            {tabs[i]}
          </button>
        ))}
        <button className="theme" onClick={() => toggle(!light)}>
          {light ? 'Escuro' : 'Claro'}
        </button>
      </nav>
      <div className={'pair ' + (light ? 'single-light' : '')}>
        {device(false)}
        {device(true)}
      </div>
      <input
        type="file"
        ref={input}
        hidden
        accept="image/*,video/*"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            upload(URL.createObjectURL(e.target.files[0]));
            map(false);
            bg(true);
          }
        }}
      />
    </>
  );
}
createRoot(document.getElementById('root')).render(<Journey />);
