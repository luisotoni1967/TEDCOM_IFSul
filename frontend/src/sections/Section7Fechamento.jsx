import React, { useState, useEffect } from "react";
import {
  H2,
  P,
  Eyebrow,
  Card,
  PullQuote,
} from "../components/Editorial.jsx";
import { Sprout, RotateCcw, Check } from "lucide-react";

const CHECKLIST = [
  { id: "cultivado", text: "O que minha instituição já cultiva?" },
  { id: "perdendo", text: "O que está se perdendo?" },
  { id: "preservar", text: "O que precisa ser preservado?" },
];

const STORAGE_KEY = "guia-colab-checklist-v1";

export default function Section7Fechamento({ onRevisitar }) {
  const [checks, setChecks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw).checks || {} : {};
    } catch (_) {
      return {};
    }
  });
  const [notes, setNotes] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw).notes || {} : {};
    } catch (_) {
      return {};
    }
  });
  const hydratedRef = React.useRef(false);

  useEffect(() => {
    if (!hydratedRef.current) {
      hydratedRef.current = true;
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ checks, notes }));
  }, [checks, notes]);

  const toggle = (id) => setChecks((c) => ({ ...c, [id]: !c[id] }));
  const setNote = (id, v) => setNotes((n) => ({ ...n, [id]: v }));

  return (
    <article className="animate-fade-up" data-testid="section-fechamento">
      <div className="reading-col">
        <Eyebrow>Seção 07 · Fechamento</Eyebrow>
        <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-balance mt-3">
          Para fechar o guia
        </h2>
      </div>

      <div className="reading-col mt-10 prose-editorial print-section">
        <H2 id="1-8">1.8 Para fechar o guia</H2>
        <P>
          Este guia não tem conclusão no sentido convencional. Termina com uma
          constatação que os dados repetem de diferentes formas ao longo de todo o
          corpus: a colaboração docente não é um estado que se atinge. É um processo
          que precisa ser continuamente cultivado.
        </P>
        <P>
          Cultivar não é administrar. É estar atento ao que o ambiente está
          produzindo, e agir sobre as condições quando elas começam a se deteriorar.
          Os dados desta pesquisa mostram que um grupo comprometido pode construir um
          ecossistema colaborativo ao longo de décadas. Mostram também que esse
          ecossistema pode se enfraquecer rapidamente quando as condições que o
          sustentavam são removidas, uma por uma, sem que ninguém perceba o que está
          acontecendo até que o efeito já seja visível.
        </P>
        <P>
          O que está nas mãos de cada professor é o comprometimento com o próprio
          trabalho e a disposição para a troca. O que está nas mãos da instituição é
          criar e preservar as condições para que essa troca aconteça. As duas coisas
          precisam coexistir. Nenhuma das duas, sozinha, é suficiente. Colaboração não
          se implanta. Se constrói, e se perde, nas condições que sustentamos todos os
          dias.
        </P>
      </div>

      {/* Card final com a frase */}
      <Card className="my-12 bg-petrol text-ivory border-petrol relative overflow-hidden print-section">
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-ocre/15 blur-2xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-terracota/15 blur-3xl pointer-events-none" />
        <div className="relative">
          <Sprout className="w-8 h-8 text-ocre mb-3" />
          <p className="font-serif text-2xl md:text-3xl leading-snug italic font-medium text-ivory">
            “Colaboração não se implanta. Se constrói, e se perde, nas condições que
            sustentamos todos os dias.”
          </p>
        </div>
      </Card>

      {/* Checklist reflexivo */}
      <div className="my-10 max-w-3xl no-print">
        <Eyebrow>Checklist reflexivo</Eyebrow>
        <h3 className="font-serif text-2xl font-semibold mt-3 mb-5">
          Três perguntas para levar adiante
        </h3>

        <div className="space-y-4">
          {CHECKLIST.map((item) => (
            <div
              key={item.id}
              className={`card-soft p-5 transition-colors ${checks[item.id] ? "border-sage/60 bg-sage/5" : ""}`}
            >
              <button
                onClick={() => toggle(item.id)}
                className="flex items-center gap-3 group w-full text-left"
                data-testid={`checklist-toggle-${item.id}`}
              >
                <span
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                    checks[item.id]
                      ? "bg-sage border-sage text-ivory"
                      : "border-border group-hover:border-sage"
                  }`}
                >
                  {checks[item.id] && <Check className="w-4 h-4" />}
                </span>
                <span className="font-serif text-lg font-medium">{item.text}</span>
              </button>
              <textarea
                value={notes[item.id] || ""}
                onChange={(e) => setNote(item.id, e.target.value)}
                placeholder="Anote suas reflexões…"
                className="mt-3 w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 resize-y min-h-[80px]"
                data-testid={`checklist-note-${item.id}`}
              />
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground mt-3">
          Suas anotações ficam guardadas neste navegador (localStorage).
        </p>
      </div>

      {/* Botão Revisitar o guia */}
      <div className="my-10 no-print">
        <button
          onClick={onRevisitar}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-petrol hover:bg-petrol-dark text-ivory font-medium transition-colors"
          data-testid="btn-revisitar"
        >
          <RotateCcw className="w-4 h-4" /> Revisitar o guia
        </button>
      </div>
    </article>
  );
}
