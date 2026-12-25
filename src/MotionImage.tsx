import type { ComponentPropsWithoutRef } from 'react';

export default function MotionImage({ src, ...props }: ComponentPropsWithoutRef<'img'> & { src: string }) {
  const still = src.slice(src.lastIndexOf('/') + 1, src.lastIndexOf('.'));
  return (
    <picture className="contents">
      <source media="(prefers-reduced-motion: reduce)" srcSet={`/assets/still/${still}.webp`} />
      <img {...props} src={src} />
    </picture>
  );
}
