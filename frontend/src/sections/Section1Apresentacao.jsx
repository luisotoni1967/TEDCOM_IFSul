import React from "react";
import {
  H2,
  H3,
  P,
  Eyebrow,
  Card,
  PullQuote,
  AttentionBlock,
  LabelTag,
} from "../components/Editorial.jsx";
import { META } from "../data/meta.js";
import { Lightbulb, Network, Layers, Sparkles, Users } from "lucide-react";

export default function Section1Apresentacao() {
  return (
    <article className="animate-fade-up" data-testid="section-apresentacao">
      <div className="reading-col">
        <Eyebrow>Seção 01 · Abertura</Eyebrow>
        <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-balance mt-3">
          Apresentação e fundamentos
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          Origem do guia, percurso da pesquisa e os três campos de conhecimento que
          o sustentam.
        </p>
      </div>

      {/* 1.1 De onde vem este guia */}
      <div className="reading-col mt-12 prose-editorial print-section">
        <H2 id="1-1">1.1 De onde vem este guia</H2>

        <P>
          Sou professora do Curso Técnico Integrado em Design de Interiores do IFSul,
          Campus Pelotas, desde 2005. Ministro a disciplina de Projeto de Interiores III
          e participei da criação do curso em 2012. Exerci a coordenação pedagógica de
          julho de 2018 a abril de 2022 e, ao longo desse tempo, acompanhei de perto o
          que acontece quando professores trabalham juntos, e o que acontece quando não
          trabalham.
        </P>

        <P>
          Este guia é o produto de uma pesquisa de doutorado que realizei aqui mesmo, no
          curso em que trabalho. Entrevistei dez professores que atuaram ou atuam nas
          disciplinas do projeto integrador do 8º semestre. Conduzi um grupo focal com as
          pessoas que criaram e sustentaram as condições da Escola de Design ao longo de
          décadas. Analisei documentos de criação do curso desde 2012. O que escrevo aqui
          vem desses dados, não de prescrições gerais sobre como se deve ensinar.
        </P>

        <P>
          Falo de dentro. Isso tem vantagens e limites. A vantagem é que conheço o
          ambiente que descrevo. O limite é que minha posição nunca é neutra. Reconheço
          essa condição e a trato como dado da pesquisa, não como problema a esconder.
        </P>

        <P>
          Este guia é para professores de Design e áreas afins que trabalham ou querem
          trabalhar com projetos integradores. É também para coordenadores pedagógicos e
          gestores que precisam entender o que as condições institucionais têm a ver com a
          colaboração docente, porque têm muito.
        </P>

        <PullQuote>
          Não ofereço receitas. Ofereço o que os dados mostraram: o que funcionou, o que
          travou, e por quê.
        </PullQuote>

        <P>
          A colaboração docente, como mostram os dados desta pesquisa, não é uma prática
          que se implementa, mas uma condição que se cultiva. Essa distinção orienta todo
          este guia.
        </P>
      </div>

      {/* Card "Este guia não oferece receitas" */}
      <div className="reading-col">
        <Card className="my-8 border-l-4 border-l-terracota print-section">
          <LabelTag tone="terracota">Síntese</LabelTag>
          <h4 className="font-serif text-xl font-semibold mt-3 mb-2">
            Este guia não oferece receitas
          </h4>
          <p className="text-foreground/85 leading-relaxed">
            Oferece o que os dados mostraram: o que funcionou, o que travou, e por quê.
            A colaboração docente é tratada aqui como uma condição que se cultiva, não
            como uma prática que se implementa.
          </p>
        </Card>
      </div>

      {/* 1.2 O que fundamenta este guia */}
      <div className="reading-col prose-editorial print-section">
        <H2 id="1-2">1.2 O que fundamenta este guia</H2>

        <P>
          Este guia é ancorado em três campos de conhecimento que se articulam na
          pesquisa que lhe deu origem: a Aprendizagem Baseada em Projetos (PBL), a
          colaboração docente e o conceito de ecossistema criativo.
        </P>

        <P>
          <strong>Aprendizagem Baseada em Projetos.</strong> O PBL é uma metodologia
          ativa em que os alunos aprendem por meio do desenvolvimento de projetos reais
          ou simulados, articulando conhecimentos de diferentes disciplinas em torno de
          um problema concreto (BIE, 2010). No ensino de Design, o projeto integrador é
          a forma mais recorrente dessa metodologia: um único trabalho atravessa
          múltiplas disciplinas ao longo de um semestre, exigindo que professores
          planejem e atuem de forma coordenada.
        </P>

        <P>
          <strong>Colaboração docente.</strong> A literatura distingue diferentes níveis
          de trabalho conjunto entre professores. Fiorentini (2004) diferencia
          colaboração de coordenação e cooperação: colaborar implica negociação de
          objetivos, responsabilidade compartilhada e aprendizado mútuo, não apenas
          divisão de tarefas. Hargreaves (1998) acrescenta que culturas colaborativas
          se constroem institucionalmente, não dependem apenas do perfil individual dos
          professores. Esta pesquisa verificou empiricamente essas distinções no
          contexto investigado.
        </P>

        <P>
          <strong>Ecossistema criativo e propriedade emergente.</strong> O conceito de
          ecossistema criativo, ambiente que combina condições físicas, relacionais e
          institucionais favoráveis à criação coletiva, orienta a leitura dos dados
          desta pesquisa. A colaboração docente é tratada aqui não como técnica a ser
          implementada, mas como propriedade emergente: resultado não planejado
          diretamente, mas produzido pelas condições que o grupo e a instituição
          sustentam ao longo do tempo.
        </P>

        <P>
          <strong>O modelo CLASS.</strong> Para organizar os domínios em que a
          colaboração docente ocorre num projeto integrador, esta pesquisa construiu o
          modelo CLASS, Colaboração no Planejamento, na Execução, na Avaliação e no
          Desenvolvimento Profissional. O modelo foi elaborado a partir da revisão
          sistemática da literatura e verificado com os dados empíricos do curso
          investigado. Ele estrutura as Seções 2, 3 e 4 deste guia.
        </P>
      </div>

      {/* Diagrama 3 fundamentos */}
      <div className="my-12 grid md:grid-cols-3 gap-5 print-section">
        <FoundamentoCard
          icon={<Layers className="w-6 h-6" />}
          tag="Fundamento 01"
          title="Aprendizagem Baseada em Projetos"
          desc="Metodologia ativa em que alunos aprendem por meio de projetos reais ou simulados, articulando conhecimentos de diferentes disciplinas."
        />
        <FoundamentoCard
          icon={<Users className="w-6 h-6" />}
          tag="Fundamento 02"
          title="Colaboração docente"
          desc="Negociação de objetivos, responsabilidade compartilhada e aprendizado mútuo. Mais que divisão de tarefas."
        />
        <FoundamentoCard
          icon={<Network className="w-6 h-6" />}
          tag="Fundamento 03"
          title="Ecossistema criativo"
          desc="Ambiente que combina condições físicas, relacionais e institucionais favoráveis à criação coletiva. Colaboração como propriedade emergente."
        />
      </div>

      {/* Card especial CLASS */}
      <Card className="my-10 bg-petrol text-ivory border-petrol print-section">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-ocre/20 flex items-center justify-center text-ocre shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="text-[0.7rem] uppercase tracking-[0.2em] text-ocre font-semibold mb-1">
              Modelo CLASS
            </div>
            <h4 className="font-serif text-2xl font-semibold mb-2">
              Os quatro domínios da colaboração docente
            </h4>
            <p className="text-ivory/80 leading-relaxed mb-4">
              Construído a partir da revisão sistemática da literatura e verificado com
              os dados empíricos do curso investigado.
            </p>
            <div className="grid sm:grid-cols-4 gap-2">
              {["Planejamento", "Execução", "Avaliação", "Desenvolvimento Profissional"].map(
                (d) => (
                  <div
                    key={d}
                    className="rounded-lg border border-ivory/15 bg-ivory/5 px-3 py-2 text-center text-sm font-medium"
                  >
                    {d}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </Card>
    </article>
  );
}

function FoundamentoCard({ icon, tag, title, desc }) {
  return (
    <div className="card-soft p-6 flex flex-col gap-3">
      <div className="w-11 h-11 rounded-lg bg-sage/15 text-petrol dark:text-sage-light flex items-center justify-center">
        {icon}
      </div>
      <div className="text-[0.7rem] uppercase tracking-[0.18em] font-semibold text-ocre">
        {tag}
      </div>
      <h4 className="font-serif text-xl font-semibold leading-snug">{title}</h4>
      <p className="text-sm text-foreground/80 leading-relaxed">{desc}</p>
    </div>
  );
}
