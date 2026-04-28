import React from "react";
import { SECTIONS, META } from "../data/meta.js";
import { Sprout, X } from "lucide-react";

export default function Sidebar({
  active,
  onSelect,
  isOpen = false,
  onClose,
}) {
  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-graphite/60 backdrop-blur-sm z-40 lg:hidden transition-opacity no-print ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden
      />

      <aside
        data-testid="sidebar"
        className={`fixed lg:sticky top-0 left-0 h-screen w-[300px] z-50 lg:z-30 bg-petrol text-ivory glass border-r border-petrol-light/20 flex flex-col no-print transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Top brand */}
        <div className="flex items-center justify-between px-5 pt-6 pb-4">
          <button
            onClick={() => {
              onSelect("hero");
              onClose && onClose();
            }}
            className="flex items-center gap-2.5 text-left group"
            data-testid="sidebar-brand"
          >
            <div className="w-9 h-9 rounded-lg bg-ocre/20 border border-ocre/30 flex items-center justify-center text-ocre">
              <Sprout className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="text-[0.65rem] uppercase tracking-[0.18em] text-ocre font-semibold">
                Guia interativo
              </div>
              <div className="font-serif text-[0.95rem] leading-tight text-ivory/95 group-hover:text-ivory">
                Cultivar a<br /> colaboração docente
              </div>
            </div>
          </button>
          <button
            onClick={onClose}
            className="lg:hidden w-8 h-8 rounded-md hover:bg-ivory/10 flex items-center justify-center"
            aria-label="Fechar menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 mt-2">
          <div className="h-px bg-ivory/10" />
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 nice-scroll">
          <ul className="flex flex-col gap-0.5">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <button
                  className={`nav-item w-full ${active === s.id ? "active" : ""}`}
                  onClick={() => {
                    onSelect(s.id);
                    onClose && onClose();
                  }}
                  data-testid={`nav-${s.id}`}
                >
                  <span className="nav-num">{s.number}</span>
                  <span className="flex-1">{s.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-ivory/10 text-[0.7rem] leading-relaxed text-ivory/55">
          <div className="text-ivory/75 font-medium">{META.author}</div>
          <div>{META.institution}</div>
          <div>{META.program} · {META.year}</div>
        </div>
      </aside>
    </>
  );
}
