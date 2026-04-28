import React from "react";
import { Sun, Moon, Printer, Menu, BookOpen } from "lucide-react";
import { META } from "../data/meta.js";

export default function Header({
  progress,
  theme,
  onToggleTheme,
  onPrint,
  onOpenMenu,
}) {
  return (
    <header
      className="sticky top-0 z-20 backdrop-blur-md bg-background/85 border-b border-border no-print"
      data-testid="header"
    >
      <div className="flex items-center justify-between gap-3 px-4 md:px-8 h-14">
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMenu}
            className="lg:hidden w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center"
            aria-label="Abrir menu"
            data-testid="open-menu-btn"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sage" />
            <span className="font-serif text-sm md:text-base font-medium leading-tight">
              {META.shortTitle}
            </span>
            <span className="hidden md:inline text-xs text-muted-foreground ml-2 italic">
              · guia interativo
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onPrint}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border bg-card hover:bg-muted/60 text-sm transition-colors"
            data-testid="print-btn"
            title="Imprimir / salvar como PDF"
          >
            <Printer className="w-4 h-4" /> PDF
          </button>
          <button
            onClick={onToggleTheme}
            className="w-9 h-9 rounded-lg border border-border bg-card hover:bg-muted/60 flex items-center justify-center transition-colors"
            aria-label="Alternar tema"
            data-testid="theme-toggle"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-[3px] bg-border/40 relative" aria-hidden>
        <div
          className="h-full bg-gradient-to-r from-sage via-ocre to-terracota transition-[width] duration-200"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          data-testid="progress-bar"
        />
      </div>
    </header>
  );
}
