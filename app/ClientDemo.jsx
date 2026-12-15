'use client';
// The panel draws on canvases and reads window sizes, so it renders on the client only.
import dynamic from 'next/dynamic';

const Demo = dynamic(() => import('../components/Demo'), { ssr: false });
export default function ClientDemo() {
  return <Demo />;
}
