'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function BrandLogo({ src, name, decorative }: {
  src: string;
  name: string;
  decorative: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <span className="brands-item-name" aria-hidden="true">{name}</span>}
      <Image
        className={loaded ? undefined : 'brands-image-pending'}
        src={src}
        alt={decorative ? '' : name}
        width={144}
        height={64}
        loading="eager"
        onLoad={() => setLoaded(true)}
      />
    </>
  );
}
