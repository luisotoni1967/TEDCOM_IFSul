import { useState } from "react";
import { ClipboardList, Cog, BarChart3, GraduationCap } from "lucide-react";

const DOMAINS = [
  {
    key: "planejamento",
    title: "Planejamento",
    icon: ClipboardList,
    what: "Desenho conjunto dos projetos e alinhamento curricular",
    how: "Reunião semanal, documento compartilhado, cronograma integrado",
  },
  {
    key: "execucao",
    title: "Execução",
    icon: Cog,
    what: "Atuação conjunta durante o semestre",
    how: "Codocência, professores-clientes, encontros informais",
  },
  {
    key: "avaliacao",
    title: "Avaliação",
    icon: BarChart3,
    what: "Critérios e notas construídos em conjunto",
    how: "Padrão fragmentado; tentativas no 4º semestre e na pré-banca",
  },
  {
    key: "desenvolvimento",
    title: "Desenvolvimento Profissional",
    icon: GraduationCap,
    what: "Aprendizado coletivo e suporte entre pares",
    how: "Formação em software, acolhimento de novos professores",
  },
];

export default function ClassModel() {
  const [active, setActive] = useState(null);

  return (
    <div className="asset-container" data-testid="class-model-asset">
      <div className="class-grid">
        {DOMAINS.map((d) => {
          const Icon = d.icon;
          return (
            <div
              key={d.key}
              className={`class-quadrant${active === d.key ? " active" : ""}`}
              onClick={() => setActive(active === d.key ? null : d.key)}
              onKeyDown={(e) => e.key === "Enter" && setActive(active === d.key ? null : d.key)}
              role="button"
              tabIndex={0}
              aria-expanded={active === d.key}
              data-testid={`class-quadrant-${d.key}`}
            >
              <div className="class-quadrant-icon">
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <div className="class-quadrant-title">{d.title}</div>
            </div>
          );
        })}
      </div>

      {active && (
        <div className="class-detail" data-testid="class-detail-panel">
          <h4>O que é</h4>
          <p>{DOMAINS.find((d) => d.key === active).what}</p>
          <h4>Como aparece no curso investigado</h4>
          <p style={{ marginBottom: 0 }}>{DOMAINS.find((d) => d.key === active).how}</p>
        </div>
      )}
    </div>
  );
}
