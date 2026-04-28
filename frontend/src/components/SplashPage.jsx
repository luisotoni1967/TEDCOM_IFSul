import { Leaf } from "lucide-react";

const BotanicalMotif = () => (
  <svg viewBox="0 0 460 460" className="splash-decorative" aria-hidden="true">
    <g stroke="#C0541E" strokeWidth="1" fill="none" opacity="0.6">
      <path d="M230 80 C200 130, 160 160, 130 230 C160 200, 200 190, 230 180" />
      <path d="M230 80 C260 130, 300 160, 330 230 C300 200, 260 190, 230 180" />
      <path d="M180 120 C160 170, 120 200, 100 260" />
      <path d="M280 120 C300 170, 340 200, 360 260" />
      <path d="M150 200 C130 240, 110 280, 120 340" />
      <path d="M310 200 C330 240, 350 280, 340 340" />
      <path d="M200 260 C180 300, 170 340, 190 380" />
      <path d="M260 260 C280 300, 290 340, 270 380" />
    </g>
    <g stroke="#E8C47A" strokeWidth="0.8" fill="none" opacity="0.5">
      <circle cx="230" cy="230" r="140" strokeDasharray="4 8" />
      <circle cx="230" cy="230" r="180" strokeDasharray="3 12" />
      <path d="M170 150 C180 140, 190 145, 185 155" />
      <path d="M290 150 C280 140, 270 145, 275 155" />
      <path d="M140 250 C150 240, 160 245, 155 255" />
      <path d="M320 250 C310 240, 300 245, 305 255" />
      <path d="M190 330 C200 320, 210 325, 205 335" />
      <path d="M270 330 C260 320, 250 325, 255 335" />
    </g>
  </svg>
);

export default function SplashPage({ onEnter }) {
  return (
    <div className="splash-page" data-testid="splash-page">
      <BotanicalMotif />
      <div className="splash-content">
        <div style={{ color: "var(--ambar)", marginBottom: 24 }}>
          <Leaf size={40} strokeWidth={1.2} />
        </div>
        <h1 className="splash-title">Cultivar a Colaboração Docente</h1>
        <p className="splash-subtitle">
          Estratégias para a construção de ecossistemas criativos no ensino de Design
        </p>
        <p className="splash-author">Ana Cristina Rodrigues Silva</p>
        <p className="splash-orientadores" data-testid="splash-orientadores">
          <span><strong>Orientação:</strong> Prof. Dr. Luís Otoni Meireles Ribeiro</span>
          <br />
          <span><strong>Coorientação:</strong> Prof. Dr. Igor Radtke Bederode</span>
        </p>
        <p className="splash-institution">IFSul — Campus Pelotas | 2026</p>
        <button
          className="splash-btn"
          onClick={onEnter}
          data-testid="enter-guide-btn"
        >
          Acessar o Guia
        </button>
      </div>
    </div>
  );
}
