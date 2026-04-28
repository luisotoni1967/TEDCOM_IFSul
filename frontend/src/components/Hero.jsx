import React from "react";
import { META } from "../data/meta.js";
import { ArrowDown, Sparkles } from "lucide-react";

export default function Hero({ onStart }) {
  return (
    <section
      className="relative overflow-hidden print-section"
      data-testid="hero"
    >
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center pt-6 pb-16 lg:py-20">
        {/* TEXT */}
        <div className="animate-fade-up">
          <div className="eyebrow mb-5">Produto educacional · Doutorado</div>
          <h1 className="font-serif text-[2.4rem] md:text-[3.2rem] lg:text-[3.7rem] font-medium leading-[1.02] tracking-tight text-balance">
            <span className="block">Cultivar</span>
            <span className="block">a colaboração</span>
            <span className="block">
              <span className="italic font-normal text-petrol dark:text-sage-light">docente</span>
              <span className="text-ocre">.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground/85 leading-relaxed font-serif italic">
            {META.subtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <FieldLine label="Autora" value={META.author} />
            <FieldLine label="Orientação" value={META.orientation} />
            <FieldLine label="Coorientação" value={META.coorientation} />
            <FieldLine label="Instituição" value={META.institution} />
            <FieldLine label="Programa" value={META.program} />
            <FieldLine label="Ano" value={META.year} />
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              onClick={onStart}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-petrol hover:bg-petrol-dark text-ivory font-medium transition-colors no-print"
              data-testid="hero-start-btn"
            >
              Começar a leitura
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </button>
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border text-sm text-foreground/80 no-print">
              <Sparkles className="w-4 h-4 text-ocre" />
              7 seções · ~25 min de leitura
            </div>
          </div>
        </div>

        {/* IMAGE */}
        <div className="relative aspect-[4/5] md:aspect-[5/6] rounded-[2rem] overflow-hidden border border-border bg-card shadow-[0_30px_80px_-30px_rgba(22,58,95,0.35)] animate-fade-in no-print">
          <img
            src="/hero-collaborative-ecosystem.png"
            alt="Ilustração editorial de um ecossistema colaborativo educacional em Design"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-petrol/40 via-transparent to-transparent dark:from-petrol-dark/70" />
          <div className="absolute bottom-5 left-5 right-5 text-ivory">
            <div className="text-[0.65rem] uppercase tracking-[0.2em] font-semibold text-ocre">
              Ecossistema criativo
            </div>
            <p className="font-serif italic text-base mt-1 leading-snug">
              Um ambiente que combina condições físicas, relacionais e institucionais.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldLine({ label, value }) {
  return (
    <div className="border-t border-border pt-3">
      <div className="text-[0.65rem] uppercase tracking-[0.18em] font-semibold text-sage-dark dark:text-sage-light">
        {label}
      </div>
      <div className="mt-0.5 text-foreground/90 font-medium leading-snug">
        {value}
      </div>
    </div>
  );
}
