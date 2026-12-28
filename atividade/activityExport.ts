import { drawArt, type TrainingArt, type Translate, type Design } from './activityArt';

export async function exportArt(
  a: TrainingArt,
  d: Design,
  logo: HTMLImageElement,
  t: Translate,
  lang: string,
  source: HTMLVideoElement | HTMLImageElement | undefined,
  mode: 'image' | 'animation',
  signal: AbortSignal,
) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;

  const render = (p: number) => drawArt(canvas, a, d, logo, t, lang, source, p);
  if (mode === 'image' && !(source instanceof HTMLVideoElement)) {
    render(1);
    const blob = await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject()), 'image/png'),
    );
    return new File([blob], 'OnlyFit.png', { type: blob.type });
  }
  const mimeType = ['video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find((type) =>
    MediaRecorder.isTypeSupported(type),
  );
  if (!mimeType) throw Error('recorder');
  const stream = canvas.captureStream(24);
  const chunks: Blob[] = [];
  let video: HTMLVideoElement | undefined;
  let audio: AudioContext | undefined;
  let frame = 0;
  try {
    if (source instanceof HTMLVideoElement) {
      video = document.createElement('video');
      video.playsInline = true;
      video.muted = true;
      const ready = new Promise<void>((resolve, reject) => {
        video.onloadeddata = () => resolve();
        video.onerror = reject;
      });
      video.src = source.src;
      audio = new AudioContext();
      const dest = audio.createMediaStreamDestination();
      audio.createMediaElementSource(video).connect(dest);
      stream.addTrack(dest.stream.getAudioTracks()[0]);
      await audio.resume();
      await ready;
      source = video;
    }
    signal.throwIfAborted();
    const rec = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 6500000 });
    rec.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    render(mode === 'animation' ? 0 : 1);
    await new Promise<void>((resolve, reject) => {
      const stop = () => {
        if (rec.state !== 'inactive') rec.stop();
      };
      const abort = () => {
        stop();
        reject(Error('cancelled'));
      };
      signal.addEventListener('abort', abort, { once: true });
      rec.onstop = () => {
        signal.removeEventListener('abort', abort);
        resolve();
      };
      rec.onerror = reject;
      const start = performance.now();
      let last = -100;
      function tick() {
        if (rec.state === 'inactive') return;
        if (document.hidden || signal.aborted) {
          abort();
          return;
        }
        const position = video ? video.currentTime : (performance.now() - start) / 1000;
        const p = position / (video?.duration || 5);
        if (position - last >= 1 / 24 || p >= 1) {
          render(mode === 'animation' ? Math.min(1, p * 1.1) : 1);
          last = position;
        }
        if (video ? video.ended : p >= 1) stop();
        else frame = requestAnimationFrame(tick);
      }
      rec.start(1000);
      if (video) {
        video.onerror = abort;
        void video.play().catch(abort);
      }
      tick();
    });
    if (!chunks.length) throw Error('empty');
    return new File(chunks, 'OnlyFit.' + (mimeType.startsWith('video/mp4') ? 'mp4' : 'webm'), {
      type: mimeType.split(';')[0],
    });
  } finally {
    cancelAnimationFrame(frame);
    stream.getTracks().forEach((track) => track.stop());
    video?.pause();
    if (audio) void audio.close();
  }
}
