'use client';
import { useState, useEffect, useRef, useCallback, useId } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { COPY } from './copy.jsx';
import { getCase, primaryCases, secondaryCases, stackOf } from './projects/projects.jsx';
import { CaseMotif } from './motifs.jsx';
import { SITE, CV_URL } from './config.js';
import { PP, Garland, Cempasuchil, Vela } from './papel-picado.jsx';

/* ─── LOADER ──────────────────────────────────────────────
   Corto a propósito: la marca se nota, pero no cuesta la
   atención de alguien que entra a revisar el portfolio.      */
function Loader({ onDone, durationMs = 900, lang }) {
  const t = COPY[lang].loader;
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onDone();
      return undefined;
    }
    const t1 = setTimeout(() => setExiting(true), durationMs);
    const t2 = setTimeout(() => onDone(), durationMs + 350);
    return () => [t1, t2].forEach(clearTimeout);
  }, [durationMs, onDone]);

  return (
    <div className="loader" data-exiting={exiting} role="status" aria-live="polite">
      <div className="loader-bg" />
      <div className="loader-inner">
        <Vela size={48} lit />
        <p className="loader-msg mono">{t.ready}</p>
      </div>
    </div>
  );
}

/* ─── NAV ────────────────────────────────────────────────── */
function Nav({ lang, setLang }) {
  const n = COPY[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className="nav" data-scrolled={scrolled} aria-label={lang === 'es' ? 'Principal' : 'Main'}>
      <div className="nav-inner">
        <a href="#inicio" className="nav-brand">
          <span className="nav-brand-dot" aria-hidden="true" />
          <span className="nav-brand-text">
            damian<span className="nav-brand-tld">.dev</span>
          </span>
        </a>

        <ul className="nav-links">
          {n.links.map((l) => (
            <li key={l.id}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-tools">
          <button
            type="button"
            className="nav-lang"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
          >
            <span className={lang === 'es' ? 'on' : 'off'}>ES</span>
            <span className="sep" aria-hidden="true">/</span>
            <span className={lang === 'en' ? 'on' : 'off'}>EN</span>
          </button>
          {CV_URL && (
            <a
              href={CV_URL}
              className="btn btn-ghost btn-sm nav-cv"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={n.cvAria}
            >
              {n.cv}
            </a>
          )}
          <a href="#casos" className="btn btn-primary btn-sm nav-cta">{n.cta}</a>
          <button
            type="button"
            className="nav-burger"
            aria-expanded={open}
            aria-controls="nav-mobile"
            aria-label={open ? n.menuClose : n.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="nav-mobile" id="nav-mobile" data-open={open} hidden={!open}>
        <ul>
          {n.links.map((l) => (
            <li key={l.id}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-mobile-foot">
          {CV_URL && (
            <a
              href={CV_URL}
              className="btn btn-primary btn-sm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={n.cvAria}
              onClick={() => setOpen(false)}
            >
              {n.cv}
            </a>
          )}
          <SocialLinks lang={lang} className="nav-mobile-social" onNavigate={() => setOpen(false)} />
        </div>
      </div>
    </nav>
  );
}

/* ─── ENLACES A PERFILES ──────────────────────────────────
   Texto pequeño con icono decorativo: el nombre visible ya da
   el nombre accesible, por eso los SVG van aria-hidden.        */
function SocialLinks({ lang, className = '', onNavigate }) {
  const n = COPY[lang].nav;
  const items = [
    {
      href: SITE.linkedin,
      label: 'LinkedIn',
      path: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05a4.2 4.2 0 0 1 3.78-2.08c4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.85V21H9z',
    },
    {
      href: SITE.github,
      label: 'GitHub',
      path: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z',
    },
  ];
  return (
    <ul className={`social-links ${className}`.trim()} aria-label={n.socialLabel}>
      {items.map((i) => (
        <li key={i.label}>
          <a href={i.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
              <path d={i.path} fill="currentColor" />
            </svg>
            {i.label}
            <span className="social-ext" aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ─── HERO ────────────────────────────────────────────────── */
function Hero({ lang }) {
  const h = COPY[lang].hero;
  const n = COPY[lang].nav;
  return (
    <section id="inicio" className="hero">
      <Garland
        pieces={[
          { color: PP.terracota, pattern: 'code' },
          { color: PP.ocre, pattern: 'flower' },
          { color: PP.negro, pattern: 'skull' },
          { color: PP.oxido, pattern: 'cross' },
          { color: PP.rosa, pattern: 'heart' },
          { color: PP.terracota, pattern: 'star' },
          { color: PP.ocre, pattern: 'code' },
        ]}
      />
      <div className="hero-inner">
        {/* Las flores iban sueltas en la esquina y flotando; ancladas al
            eyebrow quedan como parte de la composición, no como adorno a la deriva. */}
        <div className="hero-top">
          <p className="hero-eyebrow mono">
            <span className="dot-pulse" aria-hidden="true" />
            {h.eyebrow}
          </p>
          <span className="hero-deco" aria-hidden="true">
            <Cempasuchil size={30} />
            <Cempasuchil size={20} petalColor="var(--c-oxido)" />
          </span>
        </div>

        <h1 className="hero-title">{h.title}</h1>

        <p className="hero-sub hero-sub-full">{h.subtitle}</p>
        <p className="hero-sub hero-sub-short">{h.subtitleShort}</p>

        <ul className="hero-facts">
          {h.facts.map((f) => (
            <li key={f} className="mono">{f}</li>
          ))}
        </ul>

        <div className="hero-ctas">
          <a href="#casos" className="btn btn-primary">
            {h.cta1}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
          <a href="#contacto" className="btn btn-ghost">{h.cta2}</a>
          {CV_URL && (
            <a
              href={CV_URL}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={n.cvAria}
            >
              {n.cv}
            </a>
          )}
        </div>

        <SocialLinks lang={lang} className="hero-social" />

        <p className="hero-note">{h.note}</p>
      </div>
    </section>
  );
}

/* ─── CASOS ───────────────────────────────────────────────── */
function CaseVisual({ c, l }) {
  if (c.image) {
    return (
      <Image
        src={c.image}
        alt={`${l.name} — ${l.subtitle}`}
        fill
        sizes="(max-width: 860px) 100vw, 45vw"
        style={{ objectFit: 'contain' }}
      />
    );
  }
  if (c.motif) {
    return <CaseMotif motif={c.motif} title={`${l.name} — ${l.kicker}`} />;
  }
  return null;
}

function PrimaryCaseCard({ c, lang, onOpen, t }) {
  const l = c[lang];
  const headingId = `case-${c.slug}-title`;
  return (
    <article className="case-card" aria-labelledby={headingId}>
      <div className="case-visual">
        <CaseVisual c={c} l={l} />
      </div>
      <div className="case-body">
        <p className="case-kicker mono">
          <span className="case-num">N° {c.num}</span>
          <span className="case-sep" aria-hidden="true">·</span>
          {l.kicker}
        </p>
        <h3 className="case-name" id={headingId}>{l.name}</h3>
        <p className="case-subtitle">{l.subtitle}</p>
        <p className="case-blurb">{l.blurb}</p>
        <ul className="stack-chips" aria-label={t.stack}>
          {stackOf(c, lang).map((s) => (
            <li key={s} className="chip mono">{s}</li>
          ))}
        </ul>
        <button type="button" className="btn btn-primary case-open" onClick={() => onOpen(c.slug)}>
          {t.open}
          <span className="btn-arrow" aria-hidden="true">→</span>
          <span className="sr-only"> — {l.name}</span>
        </button>
      </div>
    </article>
  );
}

function SecondaryCaseCard({ c, lang, onOpen, t }) {
  const l = c[lang];
  const headingId = `case-${c.slug}-title`;
  return (
    <article className="loteria-card" aria-labelledby={headingId}>
      <div className="loteria-corners" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="loteria-illustration">
        <CaseVisual c={c} l={l} />
        {/* El arte original lleva un "01" impreso que contradice el N° real
            del caso. Se cubre con una insignia en el lenguaje del sitio en
            vez de retocar el ráster, que tiene grano de papel. */}
        {c.artNumberPatch && <span className="loteria-badge mono" aria-hidden="true">{c.num}</span>}
      </div>
      <div className="loteria-body">
        <p className="loteria-num mono">N° {c.num} · {l.year}</p>
        <h3 className="loteria-name" id={headingId}>{l.name}</h3>
        <p className="loteria-subtitle">{l.subtitle}</p>
        <ul className="stack-chips" aria-label={t.stack}>
          {stackOf(c, lang).slice(0, 4).map((s) => (
            <li key={s} className="chip chip-sm mono">{s}</li>
          ))}
        </ul>
        <button type="button" className="btn btn-primary case-open" onClick={() => onOpen(c.slug)}>
          {t.open}
          <span className="btn-arrow" aria-hidden="true">→</span>
          <span className="sr-only"> — {l.name}</span>
        </button>
      </div>
    </article>
  );
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function CaseModal({ slug, lang, onClose }) {
  const c = getCase(slug);
  const t = COPY[lang].cases;
  const l = c[lang];
  const panelRef = useRef(null);
  const titleId = useId();
  const [closing, setClosing] = useState(false);

  const close = useCallback(() => {
    setClosing(true);
    setTimeout(onClose, 180);
  }, [onClose]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const panel = panelRef.current;
    panel?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const items = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [close]);

  return (
    <div className={`modal-overlay${closing ? ' modal-closing' : ''}`} onClick={close}>
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`modal-panel${closing ? ' modal-closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Encabezado y acción quedan fijos: el cuerpo es lo único que
            desplaza, así el título y "Abrir caso completo" nunca se pierden. */}
        <header className="modal-header">
          <button type="button" className="modal-close" onClick={close} aria-label={t.close}>
            <span aria-hidden="true">✕</span>
          </button>
          <p className="modal-kicker mono">{l.kicker}</p>
          <h2 className="modal-name" id={titleId}>{l.name}</h2>
          <p className="modal-period mono">{l.subtitle} · {l.year}</p>
        </header>

        <div className="modal-scroll">
          {/* Rol y stack arriba: son lo primero que busca quien revisa. */}
          <div className="modal-meta">
            <div className="modal-meta-row">
              <h3 className="modal-block-title mono">{t.role}</h3>
              <p className="modal-meta-role">{l.role}</p>
            </div>
            <div className="modal-meta-row">
              <h3 className="modal-block-title mono">{t.stack}</h3>
              <ul className="stack-chips modal-stack">
                {stackOf(c, lang).map((x) => <li key={x} className="chip chip-sm mono">{x}</li>)}
              </ul>
            </div>
          </div>

          <section className="modal-block">
            <h3 className="modal-block-title mono">{t.problem}</h3>
            <p>{l.problem}</p>
          </section>

          <section className="modal-block">
            <h3 className="modal-block-title mono">{t.did}</h3>
            <ul className="modal-list">
              {l.did.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </section>

          <section className="modal-block">
            <h3 className="modal-block-title mono">{t.result}</h3>
            <p className="modal-result">{l.result}</p>
          </section>

          {l.note && (
            <p className="modal-note">
              <strong className="mono">{t.confidential}</strong>
              {l.note}
            </p>
          )}
        </div>

        <footer className="modal-links">
          <Link href={`/proyectos/${c.slug}`} className="btn btn-primary btn-sm modal-cta">
            {t.fullCase}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
          {c.url && (
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="modal-link-btn mono">
              {t.visit} <span aria-hidden="true">↗</span>
            </a>
          )}
          {c.playStore && <span className="modal-playstore mono">{t.playStore}</span>}
        </footer>
      </div>
    </div>
  );
}

/* Las dos secciones de casos se renderizan por separado porque Proceso
   va entre ellas. El estado del modal vive en la página.                 */
function CasesPrimary({ lang, onOpen }) {
  const t = COPY[lang].cases;
  return (
    <section id="casos" className="cases">
      <div className="section-inner">
        <SectionHeader num="01" label={t.label} title={t.title} subtitle={t.subtitle} />
        <div className="case-list">
          {primaryCases().map((c) => (
            <PrimaryCaseCard key={c.slug} c={c} lang={lang} onOpen={onOpen} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CasesSecondary({ lang, onOpen }) {
  const t = COPY[lang].cases;
  return (
    <section id="respaldo" className="cases cases-secondary">
      <div className="section-inner">
        <SectionHeader num="03" label={t.secondaryLabel} title={t.secondaryTitle} />
        <div className="loteria-grid">
          {secondaryCases().map((c) => (
            <SecondaryCaseCard key={c.slug} c={c} lang={lang} onOpen={onOpen} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PROCESO CON IA ──────────────────────────────────────── */
function Process({ lang }) {
  const p = COPY[lang].process;
  return (
    <section id="proceso" className="process">
      <div className="section-inner">
        <SectionHeader num="02" label={p.label} title={p.title} subtitle={p.subtitle} />
        <ol className="process-list">
          {p.steps.map((s) => (
            <li key={s.n} className="process-step">
              <span className="process-num mono">{s.n}</span>
              <h3 className="process-step-title">{s.t}</h3>
              <p className="process-step-body">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="process-closing">{p.closing}</p>
      </div>
    </section>
  );
}

/* ─── SOBRE MÍ ────────────────────────────────────────────── */
function About({ lang }) {
  const a = COPY[lang].about;
  return (
    <section id="sobre" className="about">
      <div className="section-inner">
        <SectionHeader num="04" label={a.label} title={a.title} />
        <div className="about-grid">
          <div className="about-portrait">
            <figure className="about-frame">
              <div className="about-img">
                <Image
                  src="/images/ofrenda-profile.jpg"
                  alt={a.portraitAlt}
                  fill
                  sizes="(max-width: 820px) 80vw, 340px"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <figcaption className="about-frame-tag mono">{a.portraitCaption}</figcaption>
            </figure>
            <div className="about-petals" aria-hidden="true">
              <Cempasuchil size={36} />
              <Cempasuchil size={24} petalColor="var(--c-oxido)" />
            </div>
          </div>

          <div className="about-body">
            {a.body.map((p) => <p key={p.slice(0, 24)} className="about-p">{p}</p>)}
            <dl className="about-meta">
              {a.meta.map((m) => (
                <div key={m.k} className="about-meta-row">
                  <dt>{m.k}</dt>
                  <dd>{m.v}</dd>
                </div>
              ))}
              <div className="about-meta-row about-meta-wide">
                <dt>{a.interestsLabel}</dt>
                <dd>{a.interests}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SKILLS ──────────────────────────────────────────────── */
function Skills({ lang }) {
  const s = COPY[lang].skills;
  return (
    <section id="stack" className="skills">
      <div className="section-inner">
        <SectionHeader num="05" label={s.label} title={s.title} />
        <div className="skills-grid">
          {s.cats.map((cat) => (
            <section key={cat.t} className="skills-cat" data-muted={!!cat.muted}>
              <h3 className="skills-cat-title mono">{cat.t}</h3>
              <ul className="skills-cat-items">
                {cat.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
              {cat.more && (
                <p className="skills-cat-more">
                  <span className="mono">{s.moreLabel}:</span> {cat.more.join(' · ')}
                </p>
              )}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACTO ────────────────────────────────────────────── */
function Contact({ lang }) {
  const c = COPY[lang].contact;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* el enlace mailto y el texto visible siguen disponibles */
    }
  };

  return (
    <section id="contacto" className="contact">
      <Garland
        pieces={[
          { color: PP.rosa, pattern: 'heart' },
          { color: PP.ocre, pattern: 'flower' },
          { color: PP.terracota, pattern: 'cross' },
          { color: PP.oxido, pattern: 'skull' },
          { color: PP.negro, pattern: 'star' },
        ]}
      />
      <div className="section-inner">
        <SectionHeader num="06" label={c.label} title={c.title} />
        <div className="contact-card">
          <div className="contact-altar" aria-hidden="true">
            <Cempasuchil size={40} />
            <Vela size={64} lit />
            <Cempasuchil size={40} />
          </div>

          <p className="contact-body">{c.body}</p>

          <div className="contact-ctas">
            <a href={`mailto:${SITE.email}`} className="btn btn-primary">{c.cta1}</a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-on-dark"
            >
              {c.cta2}
            </a>
            {CV_URL && (
              <a
                href={CV_URL}
                className="btn btn-ghost btn-on-dark"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={COPY[lang].nav.cvAria}
              >
                {c.cv}
              </a>
            )}
          </div>

          <ul className="contact-links">
            <li>
              <span className="contact-links-k mono">{c.emailLabel}</span>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <button type="button" className="link-btn mono contact-copy" onClick={copy}>
                {copied ? c.copied : c.copy}
              </button>
            </li>
            <li>
              <span className="contact-links-k mono">LinkedIn</span>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                {SITE.linkedinLabel} <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <span className="contact-links-k mono">GitHub</span>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                {SITE.githubLabel} <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer({ lang }) {
  const c = COPY[lang].contact;
  const y = new Date().getFullYear();
  return (
    <footer className="footer mono">
      <div className="footer-inner">
        <span>{c.footer} · © {y}</span>
        <span className="footer-r">Damian Tapia</span>
      </div>
    </footer>
  );
}

/* ─── SECTION HEADER ──────────────────────────────────────── */
function SectionHeader({ num, label, title, subtitle }) {
  return (
    <header className="sh">
      <p className="sh-num mono" aria-hidden="true">{num}</p>
      <div className="sh-text">
        <p className="sh-label mono">— {label}</p>
        <h2 className="sh-title">{title}</h2>
        {subtitle && <p className="sh-subtitle">{subtitle}</p>}
      </div>
    </header>
  );
}

export { Loader, Nav, Hero, CasesPrimary, CasesSecondary, CaseModal, Process, About, Skills, Contact, Footer };
