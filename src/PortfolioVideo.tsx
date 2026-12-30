import { useEffect, useRef, useState } from 'react';
import optimizedVideoIds from './portfolio-video-variants.json';

const optimizedVideos = new Set<string>(optimizedVideoIds);

export default function PortfolioVideo({ assetId, decorative = false }: { assetId: string; decorative?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const [tabVisible, setTabVisible] = useState(() => typeof document === 'undefined' || !document.hidden);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [useOriginal, setUseOriginal] = useState(() => (
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('videos') === 'original'
  ));
  const baseUrl = `/videos/${assetId}`;
  const optimized = !useOriginal && optimizedVideos.has(assetId);
  const videoSrc = optimized ? `/videos/optimized/${assetId}.mp4` : `${baseUrl}.mp4`;
  const shouldPlay = !reducedMotion;
  const autoplay = visible && tabVisible && shouldPlay && !failed;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const homeHeader = decorative ? video.closest('[data-breakpoint]')?.querySelector<HTMLElement>('header[data-name="Card About"]') : null;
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
    if (autoplay) {
      void video.play().catch(() => { /* Leave the poster in place if the browser blocks playback. */ });
    } else {
      video.pause();
    }
  }, [loaded, autoplay, videoSrc]);

  return (
    <>
      <video
        ref={videoRef}
        data-portfolio-video={assetId}
        aria-hidden={decorative || undefined}
        aria-label={decorative ? undefined : 'Project demonstration'}
        className="pointer-events-none absolute inset-0 block size-full rounded-[inherit] object-cover"
        autoPlay={autoplay}
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload={loaded ? 'metadata' : 'none'}
        src={loaded ? videoSrc : undefined}
        poster={`${baseUrl}.webp`}
        onCanPlay={event => { if (autoplay && event.currentTarget.paused) void event.currentTarget.play().catch(() => {}); }}
        onError={() => optimized ? setUseOriginal(true) : setFailed(true)}
      />
      {failed && !decorative && <p className="site-video-note" role="status">Video couldn’t load</p>}
    </>
  );
}
