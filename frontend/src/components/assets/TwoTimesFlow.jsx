import { Mail, Users, FileText, ArrowRight } from "lucide-react";

export default function TwoTimesFlow() {
  return (
    <div className="asset-container" data-testid="two-times-flow-asset">
      <div className="flow-horizontal">
        <div className="flow-stage async">
          <div className="flow-stage-icon" style={{ color: "var(--nevoa)" }}>
            <Mail size={28} strokeWidth={1.5} />
          </div>
          <div className="flow-stage-label">Canal Assíncrono</div>
          <div className="flow-stage-sublabel">Circulação de ideias</div>
        </div>

        <div className="flow-arrow">
          <ArrowRight size={20} />
          <span className="flow-arrow-text">filtra e prepara</span>
        </div>

        <div className="flow-stage sync">
          <div className="flow-stage-icon" style={{ color: "var(--ambar)" }}>
            <Users size={28} strokeWidth={1.5} />
          </div>
          <div className="flow-stage-label">Reunião Presencial</div>
          <div className="flow-stage-sublabel" style={{ color: "rgba(255,255,255,0.7)" }}>
            Decisão coletiva
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 12 }}>
        <div className="flow-result">
          <FileText size={18} strokeWidth={1.5} style={{ color: "var(--terracota)" }} />
          <span className="flow-result-label">Decisão Registrada</span>
        </div>
      </div>
    </div>
  );
}
