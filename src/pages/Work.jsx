import Layout from '@/components/Layout';
import DensityControl from '@/components/DensityControl';
import { PROJECTS } from '@/data/projects';
import { useSplitReveal } from '@/hooks/useReveal';
import { AtLeast } from '@/hooks/useDensity';

/**
 * The index as a document contents page.
 *
 * No cards and no thumbnails: a contents page is for deciding what to read,
 * and a thumbnail of a dashboard tells you nothing you can decide on. Each
 * entry gives the client, the claim and the countable facts, which is what
 * the decision actually turns on.
 */
export default function Work() {
  const h = useSplitReveal();

  return (
    <Layout current="work">
      <div className="wrap">
        <section className="doc-section">
          <p className="doc-num">
            <b>§</b> &nbsp;Work &middot; {PROJECTS.length} case studies
          </p>
          <h1 className="doc-h" data-split ref={h}>
            Six systems that <em>got too complex.</em>
          </h1>
          <p className="doc-lead">
            Each one leads with the decision worth arguing about, and says
            plainly what was measured and what was not. Set the detail level
            and every one of them obeys it.
          </p>

          <div className="work-lever">
            <DensityControl />
          </div>
        </section>

        <section className="doc-section">
          <ol className="doc-index">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <a href={p.href} className="work-entry" data-cursor="Read">
                  <span className="work-entry-n">{p.index}</span>

                  <span className="work-entry-main">
                    <span className="work-entry-client">
                      {p.client} &middot; {p.year} &middot; {p.sector}
                    </span>
                    <span className="work-entry-title">{p.title}</span>
                    <AtLeast level="standard">
                      <span className="work-entry-arg">{p.argument}</span>
                    </AtLeast>
                  </span>

                  <AtLeast level="standard">
                    <span className="work-entry-facts">
                      {p.metrics.map((m) => (
                        <span key={m.label}>
                          <b>{m.value}</b>
                          {m.label}
                        </span>
                      ))}
                    </span>
                  </AtLeast>

                  <span className="work-entry-go" aria-hidden="true">
                    &rarr;
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Layout>
  );
}
