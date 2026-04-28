import React from "react";
import {
  Sun,
  Moon,
  Printer,
  BookOpen,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

/* ---------- TYPOGRAPHY HELPERS ---------- */

export function H1({ children, ...rest }) {
  return (
    <h1
      className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight text-balance text-foreground"
      {...rest}
    >
      {children}
    </h1>
  );
}

export function H2({ children, id, ...rest }) {
  return (
    <h2
      id={id}
      className="font-serif text-3xl md:text-4xl font-medium leading-tight text-balance text-foreground mt-10 mb-4"
      {...rest}
    >
      {children}
    </h2>
  );
}

export function H3({ children, id, ...rest }) {
  return (
    <h3
      id={id}
      className="font-serif text-xl md:text-2xl font-semibold leading-snug text-foreground mt-8 mb-3"
      {...rest}
    >
      {children}
    </h3>
  );
}

export function P({ children, ...rest }) {
  return (
    <p className="text-[1.0625rem] leading-[1.78] text-foreground/90 my-4" {...rest}>
      {children}
    </p>
  );
}

export function Eyebrow({ children }) {
  return <span className="eyebrow">{children}</span>;
}

/* ---------- CARDS / BLOCKS ---------- */

export function Card({ children, className = "", ...rest }) {
  return (
    <div className={`card-soft p-6 ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function LabelTag({ children, tone = "sage" }) {
  const palette = {
    sage: "bg-sage/15 text-sage-dark border-sage/30 dark:text-sage-light",
    petrol: "bg-petrol/10 text-petrol border-petrol/25 dark:text-sage-light dark:bg-petrol-light/20",
    terracota: "bg-terracota/10 text-terracota border-terracota/30",
    ocre: "bg-ocre/15 text-[#8a6620] border-ocre/40 dark:text-ocre",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[0.7rem] uppercase tracking-[0.14em] font-semibold ${palette[tone]}`}
    >
      {children}
    </span>
  );
}

export function PullQuote({ children, attribution }) {
  return (
    <blockquote className="pull-quote">
      <span>{children}</span>
      {attribution && (
        <footer className="mt-2 text-sm not-italic font-sans text-muted-foreground">
          — {attribution}
        </footer>
      )}
    </blockquote>
  );
}

/* ---------- ATTENTION BLOCKS ---------- */

export function AttentionBlock({ tone = "terracota", title, children, icon }) {
  const tones = {
    terracota:
      "border-terracota/30 bg-terracota/5",
    petrol: "border-petrol/30 bg-petrol/5",
    sage: "border-sage/40 bg-sage/8",
    ocre: "border-ocre/40 bg-ocre/8",
  };
  return (
    <div
      className={`rounded-xl border-l-4 border ${tones[tone]} px-5 py-4 my-6 print-section`}
    >
      <div className="flex items-start gap-3">
        {icon || <AlertTriangle className="w-5 h-5 mt-0.5 text-terracota shrink-0" />}
        <div className="flex-1">
          {title && (
            <div className="font-serif text-lg font-semibold mb-1">{title}</div>
          )}
          <div className="text-[0.98rem] leading-relaxed text-foreground/90">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- DATA TABLE (responsive) ---------- */

export function DataTable({ caption, columns, rows, source }) {
  return (
    <figure className="my-8 print-section" data-testid="data-table">
      {caption && (
        <figcaption className="font-serif text-base font-semibold mb-3 text-petrol dark:text-sage-light">
          {caption}
        </figcaption>
      )}
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="bg-petrol text-ivory">
            <tr>
              {columns.map((c, i) => (
                <th
                  key={i}
                  className="text-left font-semibold px-4 py-3 border-r border-petrol-light last:border-r-0"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr
                key={ri}
                className={`${ri % 2 === 0 ? "bg-card" : "bg-muted/40"} align-top`}
              >
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className="px-4 py-3 border-t border-border leading-relaxed"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {rows.map((row, ri) => (
          <div key={ri} className="card-soft p-4">
            {row.map((cell, ci) => (
              <div
                key={ci}
                className="py-1.5 border-b border-border/60 last:border-b-0"
              >
                <div className="text-[0.7rem] uppercase tracking-wider text-sage font-semibold">
                  {columns[ci]}
                </div>
                <div className="text-sm mt-0.5 text-foreground/90 leading-relaxed">
                  {cell}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      {source && (
        <div className="text-xs text-muted-foreground mt-2 italic">{source}</div>
      )}
    </figure>
  );
}

/* ---------- COLLAPSIBLE / EXPANDABLE BLOCK ---------- */

export function Expandable({ title, defaultOpen = false, children, label = "Prática" }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="my-6 rounded-xl border border-border overflow-hidden bg-card print-section">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-muted/40 transition-colors"
        data-testid={`expandable-${title}`}
      >
        <div className="flex items-center gap-3">
          <LabelTag tone="sage">{label}</LabelTag>
          <span className="font-serif font-semibold text-base md:text-lg">
            {title}
          </span>
        </div>
        <span
          className={`text-petrol dark:text-sage-light transition-transform duration-300 ${open ? "rotate-45" : ""}`}
          aria-hidden
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 pt-0 text-foreground/90 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- ICON BUTTONS ---------- */

export function IconBtn({ children, ...rest }) {
  return (
    <button
      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-card hover:bg-muted/60 transition-colors"
      {...rest}
    >
      {children}
    </button>
  );
}

export { Sun, Moon, Printer, BookOpen, Sparkles };
