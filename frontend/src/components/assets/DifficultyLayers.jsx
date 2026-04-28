import { Ruler, Shield, Building } from "lucide-react";

export default function DifficultyLayers() {
  return (
    <div className="asset-container" data-testid="difficulty-layers-asset">
      <div className="layers-container">
        <div className="difficulty-layer tecnica" style={{ borderRadius: "8px 8px 0 0" }}>
          <div className="layer-icon">
            <Ruler size={22} strokeWidth={1.5} style={{ color: "var(--ardosia)" }} />
          </div>
          <div className="layer-text" style={{ color: "var(--tinta)" }}>
            Critérios menos objetivos, pesos negociáveis
          </div>
          <div className="layer-label">Técnica</div>
        </div>

        <div className="difficulty-layer cultural">
          <div className="layer-icon">
            <Shield size={22} strokeWidth={1.5} style={{ color: "var(--ardosia)" }} />
          </div>
          <div className="layer-text" style={{ color: "var(--tinta)" }}>
            A disciplina como território, autonomia ameaçada
          </div>
          <div className="layer-label">Cultural</div>
        </div>

        <div className="difficulty-layer institucional" style={{ borderRadius: "0 0 8px 8px" }}>
          <div className="layer-icon">
            <Building size={22} strokeWidth={1.5} style={{ color: "white" }} />
          </div>
          <div className="layer-text">
            Sistemas de registro que replicam a fragmentação
          </div>
          <div className="layer-label">Institucional</div>
        </div>
      </div>
    </div>
  );
}
