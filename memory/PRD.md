# PRD — Cultivar a Colaboração Docente (Guia Web)

## Problema Original
Interface web para guia acadêmico de doutorado "Cultivar a Colaboração Docente" — Produto Educacional do Doutorado Profissional em Educação e Tecnologia, IFSul Campus Pelotas, 2026. Autoria: Ana Cristina Rodrigues Silva.

## Arquitetura
- **Frontend**: React.js (CRA + Craco) com Tailwind CSS + CSS custom properties
- **Backend**: FastAPI (mínimo, não utilizado para conteúdo)
- **Estilo**: Design system "Ateliê Acadêmico" com paleta creme/ardósia/terracota
- **Tipografia**: Lora (serif, títulos) + DM Sans (sans, corpo)
- **PDF**: html2pdf.js para geração de PDF real

## User Personas
1. **Professores de Design** — leitores primários do guia
2. **Coordenadores pedagógicos** — interessados em condições institucionais
3. **Gestores de cursos técnicos/superiores** — foco nas condições de gestão

## Core Requirements (Static)
- Interface 100% em Português do Brasil (PT-BR)
- Texto integral do guia renderizado sem alterações
- 7 seções navegáveis via sidebar fixa
- 6 ativos visuais interativos nos pontos corretos
- Formatação especial: pull quotes, note blocks, tabelas acadêmicas, blocos "Como implementar"
- Página de capa/abertura
- Barra de progresso de leitura
- Navegação prev/next entre seções
- Exportação PDF real
- Responsividade mobile (drawer menu)
- Modo de impressão via @media print

## What's Been Implemented (Jan 2026)
- [x] Splash page com motivo botânico SVG
- [x] Layout de documentação (sidebar 260px + conteúdo fluido)
- [x] Sidebar fixa com 7 itens de navegação
- [x] 7 seções de conteúdo com texto integral do guia
- [x] Ativo 01: Modelo CLASS — diagrama interativo 2x2
- [x] Ativo 02: Dois Tempos — fluxograma horizontal estático
- [x] Ativo 03: Linha do Tempo — timeline horizontal interativa (5 marcos)
- [x] Ativo 04: Professores-Clientes — diagrama vertical de papéis
- [x] Ativo 05: Três Dificuldades — camadas empilhadas
- [x] Ativo 06: Cartões para Gestores — 6 cards expansíveis
- [x] Pull quotes estilizados (borda terracota, serif itálico)
- [x] Tabelas acadêmicas (Quadros 1, 2, 3)
- [x] Note blocks (borda ambar)
- [x] Bloco "Como implementar"
- [x] Barra de progresso de leitura
- [x] Navegação prev/next entre seções
- [x] Exportar PDF com html2pdf.js
- [x] Mobile responsive (hamburger menu + drawer)
- [x] Print styles (@media print)
- [x] Acessibilidade (keyboard navigation, aria labels)

## Testing Status
- **Iteration 1**: 20/20 features PASS (100% frontend success rate)

## Prioritized Backlog
### P0 (Done)
- Todas as funcionalidades core implementadas e testadas

### P1 (Nice to Have)
- Busca por texto no conteúdo do guia
- Bookmark/salvar progresso de leitura
- Modo escuro alternativo

### P2 (Future)
- Comentários/anotações do leitor
- Versão multilíngue
- Analytics de leitura
