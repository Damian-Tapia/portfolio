'use client';
import { useState, useEffect, useCallback } from 'react';
import {
  Loader, Nav, Hero, CasesPrimary, CasesSecondary, CaseModal,
  Process, About, Skills, Contact, Footer,
} from '../hifi/sections.jsx';
import { COPY } from '../hifi/copy.jsx';

export default function Page() {
  const [lang, setLang] = useState('es');
  const [loading, setLoading] = useState(true);
  const [activeCase, setActiveCase] = useState(null);

  const openCase = useCallback((slug) => setActiveCase(slug), []);
  const closeCase = useCallback(() => setActiveCase(null), []);
  const finishLoading = useCallback(() => setLoading(false), []);

  // El <title> y lang se renderizan en español desde el servidor; al cambiar
  // de idioma hay que sincronizarlos para no dejar metadatos mezclados.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = COPY[lang].meta.title;
  }, [lang]);

  return (
    <>
      {loading && <Loader onDone={finishLoading} lang={lang} />}
      <a href="#contenido" className="skip-link">{COPY[lang].nav.skip}</a>
      <Nav lang={lang} setLang={setLang} />
      <main id="contenido">
        <Hero lang={lang} />
        <CasesPrimary lang={lang} onOpen={openCase} />
        <Process lang={lang} />
        <CasesSecondary lang={lang} onOpen={openCase} />
        <About lang={lang} />
        <Skills lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      {activeCase && <CaseModal slug={activeCase} lang={lang} onClose={closeCase} />}
    </>
  );
}
