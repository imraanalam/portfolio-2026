import Layout from '@/components/Layout';
import Reduction from '@/sections/Reduction';
import Tuner from '@/sections/Tuner';
import Approach from '@/sections/Approach';
import SystemTeaser from '@/sections/SystemTeaser';
import DensityControl from '@/components/DensityControl';
import { SITE } from '@/data/site';
import { CLIENTS } from '@/data/experience';
import { AtLeast } from '@/hooks/useDensity';

/**
 * The concept, in order:
 *
 *   1. the reduction happens
 *   2. the visitor is handed the lever that did it
 *   3. everything below obeys the lever
 *
 * Handing over the control immediately after demonstrating it is the whole
 * move. Otherwise it is an animation; this way it is a thesis the visitor
 * can operate.
 */
export default function Home() {

  return (
    <Layout current="home">
      <Reduction />

      <section className="handoff">
        <div className="wrap handoff-inner">
          <p className="handoff-who">
            I&rsquo;m {SITE.name}, a product designer working on Enterprise, B2B
            and SaaS systems. {SITE.current.title} at {SITE.current.company}.
          </p>

          <div className="handoff-lever">
            <DensityControl />
          </div>

          <AtLeast level="standard">
            <div className="handoff-clients">
              <p className="t-meta">Worked on products for</p>
              <ul>
                {CLIENTS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </AtLeast>
        </div>
      </section>

      <Tuner />

      <AtLeast level="standard">
        <Approach />
      </AtLeast>

      <AtLeast level="full">
        <SystemTeaser />
      </AtLeast>
    </Layout>
  );
}
