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
import { ActivityEditor } from './ActivityEditor';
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
  seconds: 3136,
  meters: 10020,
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
function Demo() {
  const [more, show] = useState(false);
  const [a, set] = useState(null),
    [file, save] = useState(null),
    [bg, choose] = useState(undefined);
  const clear = () => {
    show(false);
    set(null);
    choose(undefined);
    if (file) URL.revokeObjectURL(file.url);
    save(null);
  };
  if (file)
    return (
      <div className="of-feed">
        <div className="feed-stage">
          {file.video ? (
            <video muted autoPlay loop playsInline className="bleed" src={file.url} />
          ) : (
            <img className="bleed" src={file.url} />
          )}
          {file.video ? <video loop playsInline autoPlay muted src={file.url} /> : <img src={file.url} />}{' '}
          <section>
            <strong>{a.title}</strong>
            {a.lifts && <button onClick={() => show(true)}>Ver os {a.lifts.length} exercícios →</button>}
          </section>
          <div className="social">
            <Heart />
            <MessageCircle />
            <Send />
            <Ellipsis />
          </div>
          {more && (
            <aside>
              <button onClick={() => show(false)}>Fechar</button>
              <h2>{a.title}</h2>
              {a.lifts.map((l) => (
                <p key={l.name}>
                  {l.name} · {l.weight} kg × {l.reps}
                </p>
              ))}
            </aside>
          )}
          <header>
            <button
              onClick={() => {
                URL.revokeObjectURL(file.url);
                save(null);
              }}
            >
              <ArrowLeft /> Editar
            </button>
            <button onClick={clear}>Concluir prévia</button>
          </header>
        </div>
        <footer>
          <House />
          <Compass />
          <Activity />
          <ShoppingBag />
          <UserRound />
        </footer>
      </div>
    );
  if (a)
    return (
      <ActivityEditor
        activity={a}
        initial={bg}
        onBack={clear}
        onRemove={clear}
        onApply={(f) => save({ url: URL.createObjectURL(f), video: f.type.startsWith('video') })}
        t={t}
        lang="pt-BR"
        mark="./img/atividade-logo.webp"
      />
    );
  return (
    <div className="home select">
      <img width="108" style={{ filter: 'brightness(0) invert(1)' }} src="./img/atividade-logo.webp" />
      <h1>Escolha uma atividade</h1>
      <p>Fundo automático</p>
      {list.map((item, i) => (
        <button key={i} onClick={() => set(item)}>
          <img className="mini" src={'./img/' + (i === 1 ? 'forca_female' : 'corrida_female') + '.webp'} />
          <span>{item.title} →</span>
          <small>{['10,02 km · 52:16', '10 exercícios · 54:08', '5 km · 24:36'][i]}</small>
        </button>
      ))}
      <p>Com foto de exemplo</p>
      {[run, strength].map((item, i) => (
        <button
          key={i}
          onClick={async () => {
            const blob = await (
              await fetch('./img/' + (i ? 'forca_female' : 'corrida_female') + '.webp')
            ).blob();
            choose(new File([blob], 'foto.webp', { type: blob.type }));
            set(item);
          }}
        >
          <img className="mini" src={'./img/' + (i === 1 ? 'forca_female' : 'corrida_female') + '.webp'} />
          <span>{item.title} →</span>
          <small>{['10,02 km · 52:16', '10 exercícios · 54:08', '5 km · 24:36'][i]}</small>
        </button>
      ))}
    </div>
  );
}
createRoot(document.getElementById('root')).render(<Demo />);
