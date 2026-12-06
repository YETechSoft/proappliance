'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import Image from 'next/image';

export default function ServiceCardMedia({ image, icon }: {
  image?: string;
  icon: ReactNode;
}) {
  const [failedImage, setFailedImage] = useState<string>();

  return (
    <div className="service-catalog-media" aria-hidden="true">
      {icon}
      {image && failedImage !== image && (
        <Image
          src={image}
          alt=""
          draggable={false}
          loading="eager"
          fill
          sizes="(min-width: 1200px) 310px, (min-width: 992px) 30vw, (min-width: 576px) 46vw, 82vw"
          onError={() => setFailedImage(image)}
        />
      )}
    </div>
  );
}
