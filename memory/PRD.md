# PRD — Guia interativo "Cultivar a colaboração docente"

## Problem Statement
Plataforma web interativa, responsiva e visualmente engajadora para apresentar o produto educacional de doutorado **"Cultivar a colaboração docente: estratégias para a construção de ecossistemas criativos no ensino de Design"**, de Ana Cristina Rodrigues Silva (IFSul, Doutorado Profissional em Educação e Tecnologia, 2026). A plataforma deve renderizar fielmente o conteúdo Markdown acadêmico em uma experiência editorial — sem resumir, simplificar ou alterar o texto.

Idioma: Português do Brasil (PT-BR). Direção de arte: acadêmico contemporâneo + ateliê de Design.

## User personas
- **Professores** de Design e áreas afins que trabalham com projetos integradores
- **Coordenadores pedagógicos** que apoiam grupos docentes
- **Gestores** de cursos técnicos e superiores
- **Pesquisadores** em Educação Profissional, PBL e práticas colaborativas

## Architecture
- **Frontend-only** React (CRA + craco), sem dependência de backend
- Conteúdo acadêmico embutido em arquivos JSX (`/app/frontend/src/sections/`), preservado integralmente do Markdown original
- Tema claro/escuro via classe `.dark` no `<html>` + variáveis CSS em HSL
- Persistência local: `localStorage` (`guia-colab-theme`, `guia-colab-section`, `guia-colab-checklist-v1`)
- Hero: ilustração editorial gerada **uma única vez** via Gemini Nano Banana (Emergent LLM Key) e salva em `/app/frontend/public/hero-collaborative-ecosystem.png`

## Core requirements
- 7 seções no menu lateral fixo (Apresentação, Colaboração, Planejamento, Execução, Avaliação, Condições, Fechamento)
- Sidebar fixa em desktop, recolhível em mobile via overlay
- Header com toggle de tema, botão PDF, indicador de progresso de leitura
- Tipografia editorial: **Fraunces** (serif) para títulos + **Inter** (sans) para corpo
- Paleta: petrol `#163A5F`, sage `#6FA08A`, ivory `#F6F3EA`, graphite `#242424`, terracota `#C86B4A`, ocre `#D9A441`
- Componentes especiais: cards de fundamentos, infográfico CLASS, fluxo "dois tempos / dois canais", quadros (1, 2 e 3) responsivos com fallback em cards no mobile, mapa de papéis, cards comparativos das 3 formas de colaboração na execução, escada de maturidade da avaliação, mapa do ecossistema, checklist reflexivo persistido, blocos expansíveis ("Como implementar em outros contextos")
- Pull-quotes editoriais para citações (E1, E3, E5, E9 e grupo focal)
- Impressão de todas as seções em uma única passada (PDF via `window.print()`)

## Implementation status (2026-01-22)
- ✅ Hero com ilustração gerada via Gemini Nano Banana
- ✅ Sidebar com 7 itens, estado ativo, recolhível em mobile
- ✅ Header com tema claro/escuro, botão PDF, progress bar via `window.scroll`
- ✅ Renderização integral do conteúdo Markdown (1.1 a 1.8) preservando títulos, parágrafos, ênfases, citações e quadros
- ✅ Quadro 1 (CLASS), Quadro 2 (Cronograma), Quadro 3 (Síntese para gestores) com tabela em desktop e cards responsivos em mobile
- ✅ Bloco expansível "Como implementar em outros contextos"
- ✅ Pull-quotes para todas as citações de entrevistados
- ✅ Cards de 3 fundamentos, 4 domínios CLASS, 3 formas de execução, 3 funções dos professores-clientes, 3 ordens da avaliação, escada de maturidade, mapa de ecossistema, mapa de papéis
- ✅ Checklist reflexivo persistido em localStorage com lazy useState (StrictMode-safe)
- ✅ Botão "Revisitar o guia" e navegação anterior/próxima
- ✅ Print-friendly: ao imprimir, todas as seções aparecem em sequência
- ✅ Tema claro/escuro funcional, persistido
- ✅ Testing agent: 100% (2/2 retest passou após corrigir progress + persistência)

## Backlog / próximos passos
- P1: Sumário interno por seção (lista lateral direita em telas xl+) com scrollspy
- P1: Permitir compartilhamento via link âncora (#secao-id) com sincronização de URL
- P2: Modo de leitura em foco (fullscreen, sem sidebar)
- P2: Exportação de notas do checklist em texto/markdown
- P2: Animação de revelação por seção (Motion library)

## Smart enhancement (próxima iteração)
**Sugestão:** Por que não publicar este guia em domínio próprio do IFSul ou no Pages do GitHub do programa de doutorado? Um link curto e citável aumenta a circulação acadêmica do produto, gera tráfego espontâneo de docentes/coordenadores e dá ao guia uma vida pública para além da defesa — exatamente o que o conceito de "ecossistema" propõe.
