'use client';

/**
 * This route renders Embedded Sanity Studio at /studio.
 * Dynamic tool catch-all enables seamless internal navigation within Sanity Studio.
 */

import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';

export const dynamic = 'force-dynamic';

export default function StudioPage() {
  return <NextStudio config={config} />;
}
