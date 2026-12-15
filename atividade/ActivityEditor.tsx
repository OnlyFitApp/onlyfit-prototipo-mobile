import { useState, useRef, useEffect, useMemo } from 'react';
import {
  SlidersHorizontal,
  Grid2x2,
  Layers3,
  ListChecks,
  ArrowLeft,
  Maximize2,
  Minimize2,
  Download,
  Share2,
  ImagePlus,
  Camera,
  Check,
  Trash2,
} from 'lucide-react';
import { drawArt, styles, type Design, type TrainingArt, type Translate } from './activityArt';
import { exportArt } from './activityExport';
import './activityEditor.css';

type Options = {
  activity: TrainingArt;
  initial?: File;
  onBack: () => void;
  onRemove: () => void;
  onApply: (file: File, extras: File[], original?: File) => void;
  t: Translate;
  lang: string;
  mark?: string;
};
export function ActivityEditor({
  activity: base,
  initial,
  onBack,
  onRemove,
  onApply,
  t,
  lang,
  mark = '/assets/branding/onlyfit-wordmark.webp',
}: Options) {
  const [selected, pick] = useState(() => base.lifts?.slice(0, 3) ?? []);
  const [report, include] = useState(false);
  const a = useMemo(() => ({ ...base, lifts: selected }), [base, selected]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [design, set] = useState<Design>({
    style: a.lifts?.length ? 'performance' : 'essential',
    color: 'brand',
    size: 1,
    position: 1,
  });
  const [file, choose] = useState(initial);
  const [loaded, load] = useState<{ media?: HTMLVideoElement | HTMLImageElement; logo: HTMLImageElement }>();
  const [error, fail] = useState(false);
  const [busy, wait] = useState(false);
  const [animation, animate] = useState(true);
  const [tab, selectTab] = useState('');
  const [full, expand] = useState(false);
  const backdrop = useRef<HTMLCanvasElement>(null);
  const [ready, save] = useState<File>();
  const controller = useRef<AbortController>();
  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    let active = true;
    const url = file ? URL.createObjectURL(file) : undefined;
    const logo = new Image();
    logo.src = mark;
    const media = !url
      ? undefined
      : file.type.startsWith('video/')
        ? document.createElement('video')
        : new Image();
    async function prepare() {
      if (media instanceof HTMLVideoElement) {
        media.playsInline = true;
        media.muted = true;
        media.loop = true;
        await new Promise<void>((resolve, reject) => {
          media.onloadeddata = () => resolve();
          media.onerror = reject;
          media.src = url;
        });
        if (active) void media.play().catch(() => {});
      } else if (media) {
        media.src = url;
        await media.decode();
      }
      await Promise.all([logo.decode(), document.fonts.load('550 20px Sora')]);
      if (active) load({ media, logo });
    }
    void prepare().catch(() => {
      if (active) fail(true);
    });
    return () => {
      active = false;
      if (media instanceof HTMLVideoElement) media.pause();
      if (url) URL.revokeObjectURL(url);
    };
  }, [file, mark]);
  const animated = animation && ['route', 'orbital', 'achievement'].includes(design.style);
  useEffect(() => {
    if (!loaded || !canvas.current) return;
    const { media, logo } = loaded;
    let frame = 0,
      last = -100;
    const start = performance.now();
    function paint(now: number) {
      if (!canvas.current) return;
      if (now - last > 40) {
        last = now;
        drawArt(
          canvas.current,
          a,
          design,
          logo,
          t,
          lang,
          media,
          animated ? Math.min(1, ((now - start) % 5000) / 4200) : 1,
        );
      }
      if (backdrop.current) {
        backdrop.current.getContext('2d')?.drawImage(canvas.current, 0, 0, 36, 64);
      }
      if (!busy && (animated || media instanceof HTMLVideoElement)) frame = requestAnimationFrame(paint);
    }
    paint(start);
    return () => cancelAnimationFrame(frame);
  }, [loaded, a, design, animated, t, lang, busy]);
  function change(f?: File) {
    if (file === f) return;
    load(undefined);
    choose(f);
    fail(false);
    save(undefined);
  }
  function update(v: Partial<Design>) {
    set({ ...design, ...v });
    save(undefined);
  }
  async function output(action: 'apply' | 'save') {
    if (!loaded || busy) return;
    wait(true);
    fail(false);
    const ctl = new AbortController();
    controller.current = ctl;
    try {
      const result = await exportArt(
        a,
        design,
        loaded.logo,
        t,
        lang,
        loaded.media,
        animated ? 'animation' : 'image',
        ctl.signal,
      );
      if (ctl.signal.aborted) return;
      if (action === 'apply') {
        const extras: File[] = [];
        if (report && base.lifts) {
          for (let i = 0; i < base.lifts.length; i += 3) {
            ctl.signal.throwIfAborted();
            const part = {
              ...base,
              title: base.title + ' · ' + (1 + i / 3) + '/' + Math.ceil(base.lifts.length / 3),
              lifts: base.lifts.slice(i, i + 3),
            };
            const sheet = await exportArt(
              part,
              { ...design, style: 'performance' },
              loaded.logo,
              t,
              lang,
              undefined,
              'image',
              ctl.signal,
            );
            extras.push(new File([sheet], 'OnlyFit-' + i + '.png', { type: sheet.type }));
          }
        }
        if (!ctl.signal.aborted) onApply(result, extras, file);
        return;
      }
      save(result);
      const href = URL.createObjectURL(result),
        link = document.createElement('a');
      link.href = href;
      link.download = result.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(href), 30000);
    } catch {
      if (!ctl.signal.aborted) fail(true);
    } finally {
      if (!ctl.signal.aborted) wait(false);
    }
  }
  const tabs = [
    ['model', Grid2x2],
    ['settings', SlidersHorizontal],
    ['background', Layers3],
    ...(base.lifts?.length ? [['picks', ListChecks] as const] : []),
  ] as const;
  const positions = [2, 3, 1, 4, 5] as const;
  const canAnimate = ['route', 'orbital', 'achievement'].includes(design.style);
  return (
    <div className={'of-activity' + (full ? ' art-full' : '') + (tab ? ' art-expanded' : '')}>
      <header>
        <button type="button" disabled={busy} aria-label={t('back')} onClick={onBack}>
          <ArrowLeft />
        </button>
        <strong>{t('activity')}</strong>
        <button className="art-save" type="button" disabled={!loaded || busy} onClick={() => output('save')}>
          <Download />
          {t('save')}
        </button>
      </header>
      <div className="of-art-preview">
        <canvas aria-hidden="true" ref={backdrop} className="art-bleed" width="36" height="64" />
        <button
          type="button"
          className="art-expand"
          aria-label={t('preview')}
          aria-pressed={full}
          onClick={() => expand(!full)}
        >
          {full ? <Minimize2 /> : <Maximize2 />}
        </button>
        <canvas ref={canvas} width="720" height="1280" aria-label={a.title} />
        {busy && (
          <div role="status">
            {t('preparing')}
            <button
              type="button"
              onClick={() => {
                controller.current?.abort();
                wait(false);
              }}
            >
              {t('cancel')}
            </button>
          </div>
        )}
      </div>
      <fieldset disabled={busy}>
        <nav>
          {tabs.map(([key, Icon]) => (
            <button
              type="button"
              key={key}
              aria-pressed={tab === key}
              onClick={() => selectTab(tab === key ? '' : key)}
            >
              <Icon />
              {t(key)}
            </button>
          ))}
        </nav>
        <div className="art-body">
          {(tab === 'model' || !tab) && (
            <>
              <div className="art-styles">
                {styles(a).map((style) => (
                  <button
                    type="button"
                    key={style}
                    aria-pressed={design.style === style}
                    onClick={() => update({ style })}
                  >
                    {t(style)}
                  </button>
                ))}
              </div>
              <div className="art-row">
                <div className="art-swatches">
                  {(['brand', 'white', 'black'] as const).map((color) => (
                    <button
                      type="button"
                      key={color}
                      aria-label={t(color)}
                      aria-pressed={design.color === color}
                      onClick={() => update({ color })}
                    >
                      <i className={color}>{color === design.color && <Check />}</i>
                    </button>
                  ))}
                </div>
                {canAnimate && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={animation}
                    onClick={() => {
                      animate(!animation);
                      save(undefined);
                    }}
                  >
                    {t('animate')}
                    <i />
                  </button>
                )}
              </div>
              {design.style === 'route' && <small>{t('privacy')}</small>}
            </>
          )}
          {tab === 'settings' && (
            <div className="art-placement">
              <div className="art-grid" role="group" aria-label={t('position')}>
                {positions.map((pos) => (
                  <button
                    type="button"
                    key={pos}
                    aria-pressed={design.position === pos}
                    aria-label={pos + ' · ' + t('p' + pos)}
                    onClick={() => update({ position: pos })}
                  >
                    {pos}
                  </button>
                ))}
              </div>
              <div>
                <strong>
                  {t('position')} {design.position}
                </strong>
                <small>{t('p' + design.position)}</small>
                <label>
                  {t('size')}
                  <output>{Math.round(design.size * 100)}%</output>
                  <input
                    type="range"
                    min=".78"
                    max="1.04"
                    step=".02"
                    value={design.size}
                    onChange={(e) => update({ size: +e.target.value })}
                  />
                </label>
              </div>
            </div>
          )}
          {tab === 'background' && (
            <div className="art-background">
              <button type="button" aria-pressed={!file} onClick={() => change()}>
                <Layers3 />
                {t('auto')}
              </button>
              {['gallery', 'camera'].map((k) => (
                <label key={k}>
                  {k === 'camera' ? <Camera /> : <ImagePlus />}
                  {t(k)}
                  <input
                    type="file"
                    capture={k === 'camera' ? 'environment' : undefined}
                    accept="image/*,video/*"
                    onChange={(e) => {
                      if (e.target.files?.length) change(e.target.files[0]);
                      e.target.value = '';
                    }}
                  />
                </label>
              ))}
            </div>
          )}
          {tab === 'picks' && (
            <>
              <div className="art-row">
                <strong>{t('highlights')}</strong>
                <span>{selected.length} / 3</span>
              </div>
              <div className="art-lifts">
                {base.lifts.map((l, i) => (
                  <button
                    type="button"
                    key={i}
                    aria-pressed={selected.includes(l)}
                    disabled={!selected.includes(l) && selected.length === 3}
                    onClick={() => {
                      pick(selected.includes(l) ? selected.filter((x) => x !== l) : [...selected, l]);
                      update({ style: 'performance' });
                    }}
                  >
                    <i>{selected.includes(l) && <Check />}</i>
                    <span>
                      {l.name}
                      <small>{l.reps ? l.reps + ' reps' : ''}</small>
                    </span>
                    <b>
                      {l.weight} {l.unit}
                    </b>
                  </button>
                ))}
              </div>
              {base.lifts.length > 3 && base.lifts.length <= 27 && (
                <button type="button" role="switch" aria-checked={report} onClick={() => include(!report)}>
                  {t('carousel')} ({base.lifts.length})<i />
                </button>
              )}
            </>
          )}
        </div>
        {ready && navigator.canShare?.({ files: [ready] }) && (
          <button
            type="button"
            onClick={() =>
              navigator.share({ files: [ready] }).catch((e) => {
                if (e.name !== 'AbortError') fail(true);
              })
            }
          >
            <Share2 />
            {t('share')}
          </button>
        )}
        {error && <small role="alert">{t('error')}</small>}
        <div className="art-footer">
          <button type="button" onClick={onRemove} title={t('remove')} aria-label={t('remove')}>
            <Trash2 />
          </button>
          <button
            className="art-apply"
            type="button"
            disabled={!loaded || busy}
            onClick={() => output('apply')}
          >
            {t(busy ? 'preparing' : 'apply')}
          </button>
        </div>
      </fieldset>
    </div>
  );
}
