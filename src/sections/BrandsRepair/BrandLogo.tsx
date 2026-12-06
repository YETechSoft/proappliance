'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function BrandLogo({ src, name }: {
  src: string;
  name: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <span className="brands-item-name" aria-hidden="true">{name}</span>}
      <Image
        className={loaded ? undefined : 'brands-image-pending'}
        src={src}
        alt={name}
        width={144}
        height={64}
        loading="lazy"
        onLoad={() => setLoaded(true)}
      />
    </>
  );
}
