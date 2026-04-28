import React, { useState, useEffect, useCallback, useRef } from "react";
import "@/App.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { SECTIONS, META } from "@/data/meta";
import Section1 from "@/sections/Section1Apresentacao";
import Section2 from "@/sections/Section2Colaboracao";
import Section3 from "@/sections/Section3Planejamento";
import Section4 from "@/sections/Section4Execucao";
import Section5 from "@/sections/Section5Avaliacao";
import Section6 from "@/sections/Section6Condicoes";
import Section7 from "@/sections/Section7Fechamento";

const SECTION_COMPONENTS = {
  apresentacao: Section1,
  colaboracao: Section2,
  planejamento: Section3,
  execucao: Section4,
  avaliacao: Section5,
  condicoes: Section6,
  fechamento: Section7,
};

const THEME_KEY = "guia-colab-theme";
const SECTION_KEY = "guia-colab-section";

function App() {
  const [active, setActive] = useState("hero");
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const mainRef = useRef(null);

  /* THEME */
  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    setTheme(saved);
  }, []);

  useEffect(() => {
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  /* SECTION PERSISTENCE */
  useEffect(() => {
    const saved = localStorage.getItem(SECTION_KEY);
    if (saved) setActive(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem(SECTION_KEY, active);
  }, [active]);

  /* PROGRESS — track scroll within main content */
  const handleScroll = useCallback(() => {
    const el = mainRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    const pct = max > 0 ? (el.scrollTop / max) * 100 : 0;
    setProgress(pct);
  }, []);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll, active]);

  /* When changing section, scroll to top */
  useEffect(() => {
    const el = mainRef.current;
    if (el) el.scrollTo({ top: 0, behavior: "smooth" });
    setProgress(0);
  }, [active]);

  const handlePrint = () => window.print();
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const current =
    active === "hero" ? null : SECTION_COMPONENTS[active] || Section1;

  return (
    <div className="App relative" data-testid="app-root">
      <div className="lg:grid lg:grid-cols-[300px_1fr] min-h-screen">
        <Sidebar
          active={active}
          onSelect={setActive}
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
        />

        <div className="flex flex-col min-h-screen relative">
          <Header
            progress={progress}
            theme={theme}
            onToggleTheme={toggleTheme}
            onPrint={handlePrint}
            onOpenMenu={() => setMenuOpen(true)}
          />

          <main
            ref={mainRef}
            className="flex-1 overflow-y-auto px-5 md:px-10 lg:px-16 xl:px-24 py-8 md:py-12"
            data-testid="main-content"
          >
            <div className="max-w-5xl mx-auto" data-testid="content-wrapper">
              {/* PRINT-ONLY FULL DOCUMENT HEADER */}
              <div className="print-only mb-8">
                <h1 className="font-serif text-3xl font-medium">{META.title}</h1>
                <p className="font-serif italic mt-1">{META.subtitle}</p>
                <div className="mt-2 text-sm">
                  {META.author} · {META.institution} · {META.year}
                </div>
                <hr className="my-4" />
              </div>

              {active === "hero" && (
                <Hero onStart={() => setActive("apresentacao")} />
              )}

              {current && React.createElement(current, {
                onRevisitar: () => setActive("apresentacao"),
              })}

              {/* PRINT-ONLY: render all sections in print mode */}
              <div className="print-only">
                {SECTIONS.map((s) => {
                  const C = SECTION_COMPONENTS[s.id];
                  if (!C || s.id === active) return null;
                  return (
                    <div key={s.id} className="mt-12">
                      <C onRevisitar={() => {}} />
                    </div>
                  );
                })}
              </div>

              {/* Section navigation — bottom */}
              {active !== "hero" && (
                <SectionNav active={active} onSelect={setActive} />
              )}

              <footer className="mt-20 pt-8 border-t border-border text-xs text-muted-foreground no-print">
                <div className="flex flex-col md:flex-row justify-between gap-2">
                  <span>
                    {META.author} · {META.institution} · {META.program} · {META.year}
                  </span>
                  <span className="italic">
                    Guia interativo · conteúdo preservado integralmente.
                  </span>
                </div>
              </footer>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function SectionNav({ active, onSelect }) {
  const idx = SECTIONS.findIndex((s) => s.id === active);
  const prev = idx > 0 ? SECTIONS[idx - 1] : null;
  const next = idx >= 0 && idx < SECTIONS.length - 1 ? SECTIONS[idx + 1] : null;
  return (
    <nav
      className="mt-16 grid sm:grid-cols-2 gap-3 no-print"
      data-testid="section-nav"
    >
      {prev ? (
        <button
          onClick={() => onSelect(prev.id)}
          className="card-soft p-4 text-left group"
          data-testid="nav-prev"
        >
          <div className="text-[0.65rem] uppercase tracking-[0.18em] text-sage-dark dark:text-sage-light font-semibold">
            ← Seção anterior
          </div>
          <div className="font-serif text-lg font-semibold mt-1">{prev.label}</div>
        </button>
      ) : (
        <div />
      )}
      {next ? (
        <button
          onClick={() => onSelect(next.id)}
          className="card-soft p-4 text-right group bg-petrol text-ivory border-petrol hover:bg-petrol-dark"
          data-testid="nav-next"
        >
          <div className="text-[0.65rem] uppercase tracking-[0.18em] text-ocre font-semibold">
            Próxima seção →
          </div>
          <div className="font-serif text-lg font-semibold mt-1">{next.label}</div>
        </button>
      ) : (
        <div />
      )}
    </nav>
  );
}

export default App;
