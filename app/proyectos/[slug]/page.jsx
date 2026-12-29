import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CASES, getCase } from '../../../hifi/projects/projects.jsx';
import { CaseMotif } from '../../../hifi/motifs.jsx';
import { COPY } from '../../../hifi/copy.jsx';
import { SITE } from '../../../hifi/config.js';
import './case-study.css';

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const c = getCase(params.slug);
  if (!c) return {};
  const l = c.es;
  return {
    title: `${l.name} · Caso de estudio · Damian Tapia`,
    description: l.subtitle,
    alternates: { canonical: `${SITE.url}/proyectos/${c.slug}` },
    openGraph: {
      title: `${l.name} · Caso de estudio · Damian Tapia`,
      description: l.subtitle,
      url: `${SITE.url}/proyectos/${c.slug}`,
      type: 'article',
    },
  };
}

export default function CaseStudyPage({ params }) {
  const c = getCase(params.slug);
  if (!c) notFound();

  const l = c.es;
  const t = COPY.es.cases;

  return (
    <div className="cs-root">
      <nav className="cs-nav" aria-label="Migas de pan">
        <Link href="/#casos" className="cs-back mono">← Volver a casos</Link>
        <span className="cs-nav-tag mono">{l.kicker}</span>
      </nav>

      <header className="cs-hero">
        <p className="cs-num mono">N° {c.num} · {l.year}</p>
        <h1 className="cs-title">{l.name}</h1>
        <p className="cs-subtitle">{l.subtitle}</p>
        <ul className="stack-chips cs-chips" aria-label={t.stack}>
          {c.stack.map((s) => <li key={s} className="chip mono">{s}</li>)}
        </ul>
      </header>

      {(c.image || c.motif) && (
        <div className="cs-visual">
          {c.image
            ? <Image src={c.image} alt={`${l.name} — ${l.subtitle}`} fill sizes="(max-width: 900px) 100vw, 900px" style={{ objectFit: 'contain' }} />
            : <CaseMotif motif={c.motif} title={`${l.name} — ${l.kicker}`} />}
        </div>
      )}

      <main className="cs-body">
        <section className="cs-section">
          <h2 className="cs-section-title"><span className="cs-section-num mono">01 —</span> Resumen</h2>
          <p className="cs-p cs-lead">{l.blurb}</p>
        </section>

        <section className="cs-section">
          <h2 className="cs-section-title"><span className="cs-section-num mono">02 —</span> {t.problem}</h2>
          <p className="cs-p">{l.problem}</p>
        </section>

        <section className="cs-section">
          <h2 className="cs-section-title"><span className="cs-section-num mono">03 —</span> {t.role}</h2>
          <p className="cs-p">{l.role}</p>
        </section>

        <section className="cs-section">
          <h2 className="cs-section-title"><span className="cs-section-num mono">04 —</span> {t.did}</h2>
          <ul className="cs-list">
            {l.did.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </section>

        <section className="cs-section">
          <h2 className="cs-section-title"><span className="cs-section-num mono">05 —</span> {t.result}</h2>
          <p className="cs-p cs-result">{l.result}</p>
        </section>

        {l.note && (
          <aside className="cs-note">
            <p className="cs-note-title mono">{t.confidential}</p>
            <p>{l.note}</p>
          </aside>
        )}

        {(c.url || c.playStore) && (
          <section className="cs-section cs-links">
            {c.url && (
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="cs-link mono">
                {t.visit} <span aria-hidden="true">↗</span>
              </a>
            )}
            {c.playStore && <span className="cs-link-note mono">{t.playStore}</span>}
          </section>
        )}
      </main>

      <footer className="cs-footer">
        <Link href="/#casos" className="btn btn-ghost">← Volver a casos</Link>
        <span className="mono cs-footer-copy">© {new Date().getFullYear()} Damian Tapia</span>
      </footer>
    </div>
  );
}
