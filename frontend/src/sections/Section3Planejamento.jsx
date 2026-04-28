import React from "react";
import {
  H2,
  H3,
  P,
  Eyebrow,
  Card,
  PullQuote,
  DataTable,
  AttentionBlock,
  LabelTag,
} from "../components/Editorial.jsx";
import { MessageSquare, Users, ArrowRight, Calendar, AlertTriangle } from "lucide-react";

export default function Section3Planejamento() {
  return (
    <article className="animate-fade-up" data-testid="section-planejamento">
      <div className="reading-col">
        <Eyebrow>Seção 03 · CLASS · Planejamento</Eyebrow>
        <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-balance mt-3">
          Planejamento coletivo
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          Dois tempos, dois canais; o cronograma integrado como produto do planejamento;
          o que ameaça sua continuidade.
        </p>
      </div>

      <div className="reading-col mt-10 prose-editorial print-section">
        <H2 id="1-4">1.4 O planejamento coletivo na prática</H2>
        <P>
          Esta seção descreve os elementos que sustentam um planejamento coletivo
          funcional, a lógica de dois tempos (assíncrono e presencial) que os dados
          identificaram no contexto investigado, o papel do cronograma integrado como
          produto do planejamento e os fatores que ameaçam a continuidade dessa
          prática.
        </P>

        <H3 id="1-4-1">1.4.1 Por que o planejamento é o ponto de partida</H3>
        <P>
          Num projeto integrador, o planejamento não é uma etapa preparatória. É o
          trabalho em si. Quando os professores das disciplinas envolvidas não planejam
          juntos, o que aparece para o aluno não é um projeto integrado, são
          disciplinas paralelas que usam o mesmo objeto como pretexto.
        </P>
        <P>
          Os dados desta pesquisa mostram que o planejamento coletivo no 8º semestre foi
          o domínio de colaboração mais presente e mais consistente ao longo de toda a
          história do curso. Mas mostram também o que o sustenta e o que o ameaça.
          Essas duas coisas são igualmente importantes para quem quer replicar o
          modelo.
        </P>

        <H3 id="1-4-2">1.4.2 A estrutura que funciona: dois tempos, dois canais</H3>
        <P>
          O planejamento que os professores descrevem nas entrevistas tem uma estrutura
          de dois tempos: circulação prévia de ideias por canais assíncronos, e-mail em
          2012, aplicativo de mensagens hoje, e decisão presencial na reunião semanal.
          Essa lógica não foi criada agora. Aparece já nos e-mails de outubro de 2012.
        </P>
        <P>
          O canal assíncrono serve para circular, não para decidir. A reunião presencial
          serve para decidir, não para apresentar pela primeira vez. Grupos que tentam
          substituir a reunião presencial pelo aplicativo tendem a perder a decisão
          coletiva, porque o canal assíncrono favorece a concordância individual, não a
          negociação. Quem discorda numa mensagem de grupo frequentemente se cala. Quem
          discorda numa reunião tem mais chance de ser ouvido.
        </P>
      </div>

      {/* Fluxo Visual: Dois tempos */}
      <div className="my-10 grid md:grid-cols-2 gap-5 print-section">
        <Card className="border-l-4 border-l-sage">
          <LabelTag tone="sage">Tempo 1 · Assíncrono</LabelTag>
          <div className="flex items-center gap-3 mt-3">
            <div className="w-10 h-10 rounded-lg bg-sage/15 text-sage-dark dark:text-sage-light flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold">Circular</h4>
          </div>
          <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
            E-mail (2012), aplicativo de mensagens (hoje). Serve para fazer ideias
            circularem antes — não para decidir.
          </p>
        </Card>
        <Card className="border-l-4 border-l-petrol">
          <LabelTag tone="petrol">Tempo 2 · Presencial</LabelTag>
          <div className="flex items-center gap-3 mt-3">
            <div className="w-10 h-10 rounded-lg bg-petrol/15 text-petrol dark:text-sage-light flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold">Decidir</h4>
          </div>
          <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
            Reunião semanal: lugar da negociação coletiva. Quem discorda tem chance de
            ser ouvido — diferente do canal assíncrono.
          </p>
        </Card>
      </div>

      {/* Card destaque */}
      <div className="reading-col">
        <AttentionBlock
          tone="ocre"
          title="Princípio operacional"
          icon={<ArrowRight className="w-5 h-5 mt-0.5 text-ocre shrink-0" />}
        >
          O canal assíncrono <strong>circula</strong>; a reunião presencial{" "}
          <strong>decide</strong>.
        </AttentionBlock>
      </div>

      <div className="reading-col prose-editorial print-section">
        <H3 id="1-4-3">1.4.3 O cronograma integrado como produto do planejamento</H3>
        <P>
          O cronograma entregue aos alunos no início do semestre, com todas as datas,
          etapas e entregas especificadas, é descrito por uma das entrevistadas como o
          produto principal do planejamento conjunto. Não é um documento burocrático: é
          a evidência de que os professores se entenderam sobre o que vai acontecer e
          quando.
        </P>
        <P>
          Ele cumpre três funções: dar ao aluno visibilidade sobre o semestre inteiro
          desde o primeiro dia; criar um compromisso público entre os professores; e
          funcionar como memória coletiva das decisões tomadas.
        </P>
      </div>

      {/* Quadro 2 - Cronograma */}
      <div className="max-w-6xl">
        <DataTable
          caption="Quadro 2 — Cronograma"
          columns={[
            "Semana",
            "Etapa",
            "Proj. Interiores",
            "Informática",
            "Maquetes",
            "Entrega ao aluno",
          ]}
          rows={[
            [
              "1",
              "Briefing",
              "Leitura do espaço, definição do cliente",
              "—",
              "—",
              "Ficha de briefing",
            ],
            [
              "3",
              "Conceito",
              "Partido e conceito",
              "Planta baixa no software",
              "—",
              "Prancha de conceito",
            ],
            [
              "6",
              "Est. Preliminar",
              "Planta, cortes, elevações",
              "Modelagem 3D iniciada",
              "Maquete de estudo",
              "Prancha preliminar",
            ],
            [
              "10",
              "Ant. Projeto",
              "Projeto arquitetônico",
              "Renderização parcial",
              "Maquete desenvolvida",
              "Pré-banca",
            ],
            [
              "16–18",
              "Banca Final",
              "Projeto executivo completo",
              "Imagens fotorrealistas",
              "Maquete final",
              "Apresentação pública",
            ],
          ]}
          source="Fonte: Elaborado pela autora."
        />
      </div>

      <div className="reading-col prose-editorial print-section">
        <H3 id="1-4-4">1.4.4 A socialização dos planos de ensino</H3>
        <P>
          Um dos achados do grupo focal que mais me marcou foi a descrição do momento em
          que o grupo parou de ler ementas individualmente e passou a ler os planos de
          ensino de todas as disciplinas juntos. Esse momento foi chamado de “virada”.
          Antes, cada professor conhecia bem o que era esperado da sua disciplina e
          pouco do que acontecia nas demais. Depois, as sobreposições de conteúdo
          ficaram visíveis, e os buracos também.
        </P>
        <P>
          O primeiro passo para quem quer criar esse hábito é simples: cada professor
          compartilha seus objetivos de aprendizagem e suas principais entregas do
          semestre com os colegas das disciplinas envolvidas no projeto. Sem o plano de
          ensino completo. Só o essencial: o que espero que o aluno saiba fazer ao
          final, e o que ele vai produzir para mostrar isso.
        </P>

        <H3 id="1-4-5">1.4.5 O que ameaça o planejamento coletivo</H3>
        <P>Os dados identificam dois limites recorrentes.</P>
        <P>
          O primeiro é o tempo. O planejamento coletivo exige horas de trabalho conjunto
          antes do semestre começar. Quando não há tempo institucionalizado para isso, o
          planejamento acontece nas margens, nos corredores, nos aplicativos, entre uma
          aula e outra. Funciona para quem está comprometido. Não funciona como política
          de curso.
        </P>
        <P>
          O segundo é a entrada de professores novos sem processo de integração. O
          professor entra sem saber o que foi decidido antes, sem entender o papel da
          sua disciplina no projeto, sem ter participado das negociações.
        </P>
      </div>

      {/* Bloco "O que ameaça" */}
      <div className="reading-col">
        <AttentionBlock tone="terracota" title="Atenção · O que ameaça o planejamento coletivo">
          <ul className="list-none space-y-2 mt-1 text-foreground/90">
            <li className="flex gap-2"><span className="text-terracota font-bold">·</span><span><strong>Tempo não institucionalizado:</strong> o planejamento migra para as margens. Funciona para os comprometidos, falha como política de curso.</span></li>
            <li className="flex gap-2"><span className="text-terracota font-bold">·</span><span><strong>Entrada de professores novos sem integração:</strong> o histórico se perde, as decisões anteriores deixam de circular.</span></li>
          </ul>
        </AttentionBlock>
      </div>
    </article>
  );
}
