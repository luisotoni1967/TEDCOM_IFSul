import { useRef, useCallback } from "react";
import { Printer, ChevronLeft, ChevronRight } from "lucide-react";
import Section01 from "@/sections/Section01";
import Section02 from "@/sections/Section02";
import Section03 from "@/sections/Section03";
import Section04 from "@/sections/Section04";
import Section05 from "@/sections/Section05";
import Section06 from "@/sections/Section06";
import Section07 from "@/sections/Section07";

const SECTION_META = [
  { num: "01", label: "APRESENTAÇÃO E FUNDAMENTOS", title: "Apresentação e Fundamentos" },
  { num: "02", label: "COLABORAÇÃO DOCENTE", title: "O que entendo por colaboração docente" },
  { num: "03", label: "PLANEJAMENTO COLETIVO", title: "O planejamento coletivo na prática" },
  { num: "04", label: "EXECUÇÃO COLABORATIVA", title: "A execução colaborativa: formas e limites" },
  { num: "05", label: "AVALIAÇÃO INTEGRADA", title: "A avaliação integrada: o nó que ainda não fechou" },
  { num: "06", label: "CONDIÇÕES INSTITUCIONAIS", title: "As condições que sustentam, ou destroem, a colaboração" },
  { num: "07", label: "PARA FECHAR O GUIA", title: "Para fechar o guia" },
];

const SECTION_COMPONENTS = [Section01, Section02, Section03, Section04, Section05, Section06, Section07];

export default function ContentArea({ activeSection, onSectionChange }) {
  const printRef = useRef(null);
  const meta = SECTION_META[activeSection - 1];
  const SectionComponent = SECTION_COMPONENTS[activeSection - 1];

  const handlePrint = useCallback(async () => {
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const element = printRef.current;
      if (!element) return;

      html2pdf()
        .set({
          margin: [15, 15, 15, 15],
          filename: `guia-colaboracao-secao-${meta.num}.pdf`,
          image: { type: "jpeg", quality: 0.95 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          pagebreak: { mode: ["avoid-all", "css", "legacy"] },
        })
        .from(element)
        .save();
    } catch (err) {
      window.print();
    }
  }, [meta.num]);

  return (
    <div key={activeSection} className="fade-in">
      <div className="content-toolbar">
        <button className="print-btn" onClick={handlePrint} data-testid="print-btn">
          <Printer size={14} strokeWidth={1.5} />
          Exportar PDF
        </button>
      </div>
      <div className="content-wrapper" ref={printRef}>
        <div className="section-header">
          <p className="section-label" data-testid="section-label">
            SEÇÃO {meta.num} — {meta.label}
          </p>
          <h2 className="section-title" data-testid="section-title">{meta.title}</h2>
          <hr className="section-divider" />
        </div>
        <div className="section-content" data-testid="section-content">
          <SectionComponent />
        </div>
        <nav className="section-nav" data-testid="section-nav">
          <button
            className="section-nav-btn"
            disabled={activeSection <= 1}
            onClick={() => onSectionChange(activeSection - 1)}
            data-testid="prev-section-btn"
          >
            <ChevronLeft size={16} /> Seção anterior
          </button>
          <button
            className="section-nav-btn"
            disabled={activeSection >= 7}
            onClick={() => onSectionChange(activeSection + 1)}
            data-testid="next-section-btn"
          >
            Próxima seção <ChevronRight size={16} />
          </button>
        </nav>
      </div>
    </div>
  );
}
