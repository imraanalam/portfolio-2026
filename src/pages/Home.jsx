import Layout from '@/components/Layout';
import Hero from '@/sections/Hero';
import WorkIndex from '@/sections/WorkIndex';
import Approach from '@/sections/Approach';
import SystemTeaser from '@/sections/SystemTeaser';

export default function Home() {
  return (
    <Layout current="home">
      <Hero />
      <WorkIndex />
      <Approach />
      <SystemTeaser />
    </Layout>
  );
}
