'use client';

import { useEffect } from 'react';

export default function ServiceScroll({ slug }: { slug: string }) {
  useEffect(() => {
    if (window.matchMedia('(max-width: 998px)').matches) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [slug]);

  return null;
}
