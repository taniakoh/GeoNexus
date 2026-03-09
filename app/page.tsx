import dynamic from 'next/dynamic';

const GeoNexusCanvas = dynamic(() => import('../components/GeoNexusCanvas'), {
  ssr: false,
});

export default function Page() {
  return <GeoNexusCanvas />;
}
