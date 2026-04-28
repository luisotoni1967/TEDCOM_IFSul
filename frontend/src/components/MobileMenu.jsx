import { Menu, X } from "lucide-react";

const SECTIONS = [
  { num: "01", label: "Apresentação e Fundamentos" },
  { num: "02", label: "Colaboração Docente" },
  { num: "03", label: "Planejamento Coletivo" },
  { num: "04", label: "Execução Colaborativa" },
  { num: "05", label: "Avaliação Integrada" },
  { num: "06", label: "Condições Institucionais" },
  { num: "07", label: "Para Fechar o Guia" },
];

export default function MobileMenu({ activeSection, onSectionChange, isOpen, onToggle }) {
  return (
    <>
      <header className="mobile-header" data-testid="mobile-header">
        <button className="mobile-hamburger" onClick={onToggle} aria-label="Menu" data-testid="mobile-menu-btn">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <span className="mobile-title">Cultivar a Colaboração Docente</span>
      </header>

      {isOpen && (
        <div className="mobile-overlay visible" onClick={onToggle} data-testid="mobile-overlay" />
      )}

      <div className={`mobile-drawer${isOpen ? " open" : ""}`} data-testid="mobile-drawer">
        <div className="sidebar-header" style={{ paddingTop: 20 }}>
          <p className="sidebar-title">Cultivar a Colaboração Docente</p>
          <p className="sidebar-subtitle">
            Guia de Práticas Colaborativas — PBL no Ensino de Design
          </p>
        </div>
        <nav className="sidebar-nav">
          {SECTIONS.map((s, i) => (
            <div
              key={s.num}
              className={`sidebar-item${activeSection === i + 1 ? " active" : ""}`}
              onClick={() => onSectionChange(i + 1)}
              role="button"
              tabIndex={isOpen ? 0 : -1}
              data-testid={`mobile-nav-${s.num}`}
            >
              <span className="sidebar-item-num">{s.num}</span>
              <span className="sidebar-item-label">{s.label}</span>
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p className="sidebar-footer-text">IFSul — Campus Pelotas</p>
          <p className="sidebar-footer-text">2026</p>
        </div>
      </div>
    </>
  );
}
