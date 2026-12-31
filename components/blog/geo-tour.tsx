'use client';

import dynamic from 'next/dynamic';

// Other posts share this route but don't need the presentation or its assets.
export default dynamic(() => import('./geo-presentation'));
