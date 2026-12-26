'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useState } from 'react';

export function HeroSlider({ images }: { images: StaticImageData[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setActive((current) => (current + 1) % images.length), 3500);
    return () => clearTimeout(timer);
  }, [active, images.length]);

  return (
    <div className="w-full">
      <div className="swap">
        {images.map((image, index) => (
          <Image key={image.src} src={image} alt={`DeNotch preview ${index + 1}`} fill sizes="(max-width: 1000px) 100vw, 960px" priority className={index === active ? 'is-active' : ''} />
        ))}
      </div>
      <div className="dots">
        {images.map((image, index) => (
          <button key={image.src} type="button" aria-label={`Show preview ${index + 1}`} className={index === active ? 'is-active' : ''} onClick={() => setActive(index)} />
        ))}
      </div>
    </div>
  );
}
