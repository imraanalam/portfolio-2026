import Layout from '@/components/Layout';
import Lattice from '@/components/Lattice';
import { PROJECTS } from '@/data/projects';
import { useSplitReveal, useReveal } from '@/hooks/useReveal';

/**
 * The index. Deliberately denser than the home page: this is the page you
 * land on when you already know you want to compare projects, so it favours
 * scanning over storytelling.
 */
function Row({ project }) {
  const ref = useReveal('rise');

  return (
    <a className="work-row" href={project.href} ref={ref} data-cursor="View case">
      <span className="work-row-index t-serif" aria-hidden="true">
        {project.index}
      </span>

      <span className="work-row-main">
        <span className="work-row-client t-meta">
          {project.client} · {project.year}
        </span>
        <span className="work-row-title">{project.title}</span>
        <span className="work-row-argument">{project.argument}</span>
      </span>

      <span className="work-row-discipline t-meta">{project.discipline}</span>

      <span className="work-row-thumb" aria-hidden="true">
        <img src={project.image} alt="" loading="lazy" decoding="async" />
      </span>

      <span className="work-row-arrow" aria-hidden="true">&rarr;</span>
    </a>
  );
}

export default function Work() {
  const headingRef = useSplitReveal();
  const ledeRef = useReveal('rise');

  return (
    <Layout current="work">
      <section className="page-head">
        <div className="page-head-lattice" aria-hidden="true">
          <Lattice state="table" cols={20} rows={8} className="lattice" seed={19} />
        </div>
        <div className="wrap">
          <p className="t-meta">Work · {PROJECTS.length} case studies</p>
          <h1 className="t-display page-head-title" data-split ref={headingRef}>
            Selected work
          </h1>
          <p className="t-lede page-head-lede" ref={ledeRef}>
            Design systems, complex data interfaces and enterprise UX. Each case
            study leads with the decision worth arguing about, and says plainly
            what was measured and what was not.
          </p>
        </div>
      </section>

      <section className="work-rows">
        <div className="wrap">
          {PROJECTS.map((p) => (
            <Row key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
