import { Settings, User, GraduationCap, Presentation, ArrowDown } from "lucide-react";

const STEPS = [
  {
    icon: Settings,
    label: "Professores coordenadores definem os temas",
    variant: "dark",
    borderColor: null,
  },
  { arrow: true, text: "enviam convite" },
  {
    icon: User,
    label: "Professor-cliente escolhe um tema e elabora o programa de necessidades",
    variant: "light",
    borderColor: "var(--terracota)",
  },
  { arrow: true, text: "sorteio na 1ª semana" },
  {
    icon: GraduationCap,
    label: "Aluno recebe tema e contato do professor-cliente",
    variant: "light",
    borderColor: "var(--ambar)",
  },
  { arrow: true, text: "acompanhamento ao longo do semestre", double: true },
  {
    icon: Presentation,
    label: "Banca Final — professor-cliente participa com voz",
    variant: "accent",
    borderColor: null,
  },
];

export default function TeacherClientFlow() {
  return (
    <div className="asset-container" data-testid="teacher-client-flow-asset">
      <div className="vertical-flow">
        {STEPS.map((step, i) => {
          if (step.arrow) {
            return (
              <div key={i} className="vertical-flow-arrow">
                <ArrowDown size={18} />
                {step.double && <ArrowDown size={14} style={{ marginTop: -6 }} />}
                <span className="vertical-flow-arrow-text">{step.text}</span>
              </div>
            );
          }
          const Icon = step.icon;
          return (
            <div
              key={i}
              className={`vertical-flow-step ${step.variant}`}
              style={step.borderColor ? { border: `2px solid ${step.borderColor}` } : undefined}
            >
              <div style={{ marginBottom: 6 }}>
                <Icon
                  size={22}
                  strokeWidth={1.5}
                  style={{
                    color: step.variant === "dark" || step.variant === "accent" ? "white" : "var(--ardosia)",
                  }}
                />
              </div>
              <div className="vertical-flow-step-label">{step.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
