import { useState } from "react";
import { Home, Clock, UserPlus, FileText, Award, HeartHandshake, Plus } from "lucide-react";

const CONDITIONS = [
  {
    icon: Home,
    title: "Espaço físico compartilhado",
    pratica: "Professores dividem o mesmo ambiente de trabalho",
    sem: "A colaboração informal desaparece; só existe o que for convocado formalmente",
  },
  {
    icon: Clock,
    title: "Tempo institucionalizado",
    pratica: "Reunião semanal com pauta, presença esperada e decisões registradas",
    sem: "O planejamento coletivo vira esforço individual de quem está disposto",
  },
  {
    icon: UserPlus,
    title: "Integração de professores novos",
    pratica: "Processo formal de apresentação ao histórico e à cultura do curso",
    sem: "Cada novo professor recomeça do zero; o grupo perde o que levou anos para construir",
  },
  {
    icon: FileText,
    title: "Registro das decisões coletivas",
    pratica: "Memória de processo: por que se decidiu isso, o que se tentou antes",
    sem: "O grupo repete erros já superados e perde conquistas consolidadas",
  },
  {
    icon: Award,
    title: "Reconhecimento formal da colaboração",
    pratica: "Participação em bancas e codocência integram a carga horária docente",
    sem: "A colaboração depende da boa vontade, e boa vontade não é política de curso",
  },
  {
    icon: HeartHandshake,
    title: "Suporte pedagógico que parte do que o grupo faz",
    pratica: "Apoio que qualifica sem substituir",
    sem: "Gera resistência; o grupo fecha as portas para a contribuição externa",
  },
];

export default function ManagerCards() {
  const [openCards, setOpenCards] = useState({});

  const toggle = (i) => {
    setOpenCards((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  return (
    <div className="asset-container" data-testid="manager-cards-asset">
      <div className="manager-grid">
        {CONDITIONS.map((c, i) => {
          const Icon = c.icon;
          const isOpen = !!openCards[i];
          return (
            <div
              key={i}
              className={`manager-card${isOpen ? " open" : ""}`}
              onClick={() => toggle(i)}
              onKeyDown={(e) => e.key === "Enter" && toggle(i)}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              data-testid={`manager-card-${i}`}
            >
              <div className="manager-card-header">
                <div className="manager-card-left">
                  <div className="manager-card-icon">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <div className="manager-card-title">{c.title}</div>
                </div>
                <div className="manager-card-toggle">
                  <Plus size={18} strokeWidth={2} />
                </div>
              </div>

              {isOpen && (
                <div className="manager-card-body">
                  <p className="manager-card-section-label pratica">O que significa na prática:</p>
                  <p className="manager-card-section-text">{c.pratica}</p>
                  <p className="manager-card-section-label sem">O que acontece sem ela:</p>
                  <p className="manager-card-section-text italic" style={{ marginBottom: 0 }}>
                    {c.sem}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
