import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type Playback = 'auto' | 'play' | 'pause';

export default function PortfolioVideo({ assetId, decorative = false }: { assetId: string; decorative?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoId = useId();
  const [header, setHeader] = useState<HTMLElement | null>(null);
  const [mode, setMode] = useState<Playback>('auto');
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const [tabVisible, setTabVisible] = useState(() => typeof document === 'undefined' || !document.hidden);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const baseUrl = `/videos/${assetId}`;
  const shouldPlay = mode === 'play' || (mode === 'auto' && !reducedMotion);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const homeHeader = decorative ? video.closest('[data-breakpoint]')?.querySelector<HTMLElement>('header[data-name="Card About"]') : null;
    if (homeHeader) setHeader(homeHeader);
    const target = homeHeader || video;
    const nearby = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: '240px 0px' });
    const onscreen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 });
    nearby.observe(target);
    onscreen.observe(target);

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const changePreference = () => setReducedMotion(preference.matches);
    const changeVisibility = () => setTabVisible(!document.hidden);
    preference.addEventListener('change', changePreference);
    document.addEventListener('visibilitychange', changeVisibility);
    return () => {
      nearby.disconnect();
      onscreen.disconnect();
      preference.removeEventListener('change', changePreference);
      document.removeEventListener('visibilitychange', changeVisibility);
    };
  }, [decorative]);

  useEffect(() => {
    if (near && shouldPlay && tabVisible) setLoaded(true);
  }, [near, shouldPlay, tabVisible]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !loaded) return;
    if (visible && tabVisible && shouldPlay && !failed) {
      void video.play().catch(() => { /* Autoplay can be blocked; the play button remains available. */ });
    } else {
      video.pause();
    }
  }, [loaded, visible, tabVisible, shouldPlay, failed]);

  const target = decorative ? 'background video' : 'video';
  const button = (
    <button
      type="button"
      aria-label={`${failed ? 'Retry' : playing ? 'Pause' : 'Play'} ${target}`}
      aria-controls={decorative ? undefined : videoId}
      onClick={() => {
        if (playing) {
          videoRef.current?.pause();
          setMode('pause');
          return;
        }
        if (failed) {
          setFailed(false);
          videoRef.current?.load();
        }
        setLoaded(true);
        setMode('play');
        if (loaded && !failed) void videoRef.current?.play().catch(() => {});
      }}
      className={`pointer-events-auto absolute z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-[#111] text-white ring-1 ring-white/40 hover:bg-[#303030] ${decorative ? 'top-2 right-2' : 'right-2 bottom-2'}`}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M7 5h3v14H7zm7 0h3v14h-3z" /> : <path d="M8 5v14l11-7z" />}
      </svg>
    </button>
  );

  return (
    <>
      <video
        ref={videoRef}
        id={videoId}
        data-portfolio-video={assetId}
        aria-hidden={decorative || undefined}
        aria-label={decorative ? undefined : 'Project demonstration'}
        className="pointer-events-none absolute inset-0 block size-full rounded-[inherit] object-cover"
        muted
        loop
        playsInline
        preload={loaded ? 'metadata' : 'none'}
        src={loaded ? `${baseUrl}.mp4` : undefined}
        poster={`${baseUrl}.jpg`}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setFailed(true);
        }}
      />
      {failed && !decorative && <p className="site-video-note" role="status">Video couldn’t load</p>}
      {decorative ? (header && createPortal(button, header)) : button}
    </>
  );
}
