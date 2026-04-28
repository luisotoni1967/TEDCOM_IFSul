import { useState } from "react";

const MILESTONES = [
  {
    week: "Semana 1",
    label: "Briefing",
    color: "var(--ambar)",
    data: {
      title: "Semana 1 — Briefing",
      cols: [
        { name: "Proj. Interiores", text: "Leitura do espaço, definição do cliente" },
        { name: "Informática", text: "—" },
        { name: "Maquetes", text: "—" },
      ],
      entrega: "Ficha de briefing",
    },
  },
  {
    week: "Semana 3",
    label: "Conceito",
    color: "var(--ambar)",
    data: {
      title: "Semana 3 — Conceito",
      cols: [
        { name: "Proj. Interiores", text: "Partido e conceito" },
        { name: "Informática", text: "Planta baixa no software" },
        { name: "Maquetes", text: "—" },
      ],
      entrega: "Prancha de conceito",
    },
  },
  {
    week: "Semana 6",
    label: "Est. Preliminar",
    color: "var(--ambar)",
    data: {
      title: "Semana 6 — Estudo Preliminar",
      cols: [
        { name: "Proj. Interiores", text: "Planta, cortes, elevações" },
        { name: "Informática", text: "Modelagem 3D iniciada" },
        { name: "Maquetes", text: "Maquete de estudo" },
      ],
      entrega: "Prancha preliminar",
    },
  },
  {
    week: "Semana 10",
    label: "Ant. Projeto",
    color: "var(--terracota)",
    data: {
      title: "Semana 10 — Anteprojeto / Pré-Banca",
      cols: [
        { name: "Proj. Interiores", text: "Projeto arquitetônico" },
        { name: "Informática", text: "Renderização parcial" },
        { name: "Maquetes", text: "Maquete desenvolvida" },
      ],
      entrega: "Pré-banca",
    },
  },
  {
    week: "Semanas 16–18",
    label: "Banca Final",
    color: "var(--ardosia)",
    data: {
      title: "Semanas 16–18 — Banca Final",
      cols: [
        { name: "Proj. Interiores", text: "Projeto executivo completo" },
        { name: "Informática", text: "Imagens fotorrealistas" },
        { name: "Maquetes", text: "Maquete final" },
      ],
      entrega: "Apresentação pública",
    },
  },
];

export default function IntegratedTimeline() {
  const [active, setActive] = useState(null);

  return (
    <div className="asset-container" data-testid="timeline-asset">
      <div className="timeline-container">
        <div className="timeline-ruler">
          <div className="timeline-line" />
          <div className="timeline-markers">
            {MILESTONES.map((m, i) => (
              <div
                key={i}
                className={`timeline-marker${active === i ? " active" : ""}`}
                onClick={() => setActive(active === i ? null : i)}
                onKeyDown={(e) => e.key === "Enter" && setActive(active === i ? null : i)}
                role="button"
                tabIndex={0}
                aria-label={`${m.label} - ${m.week}`}
                data-testid={`timeline-marker-${i}`}
              >
                <div className="timeline-dot" style={{ background: m.color }} />
                <span className="timeline-marker-label">{m.label}</span>
                <span className="timeline-marker-week">{m.week}</span>
              </div>
            ))}
          </div>
        </div>

        {active !== null && (
          <div className="timeline-card" data-testid="timeline-detail-card">
            <h4>{MILESTONES[active].data.title}</h4>
            <div className="timeline-card-grid">
              {MILESTONES[active].data.cols.map((col) => (
                <div key={col.name} className="timeline-card-item">
                  <h5>{col.name}</h5>
                  <p>{col.text}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, color: "var(--terracota)", fontWeight: 500, marginTop: 12, marginBottom: 0 }}>
              Entrega ao aluno: {MILESTONES[active].data.entrega}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
