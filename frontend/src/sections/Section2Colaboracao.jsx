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
import { Sparkles } from "lucide-react";

export default function Section2Colaboracao() {
  return (
    <article className="animate-fade-up" data-testid="section-colaboracao">
      <div className="reading-col">
        <Eyebrow>Seção 02 · Conceitos</Eyebrow>
        <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-balance mt-3">
          O que é colaboração docente
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          Distinção da colaboração frente a outras formas de trabalho conjunto, os
          quatro domínios do modelo CLASS e a colaboração como propriedade emergente.
        </p>
      </div>

      <div className="reading-col mt-10 prose-editorial print-section">
        <H2 id="1-3">1.3 O que entendo por colaboração docente</H2>
        <P>
          Esta seção distingue colaboração docente de outras formas de trabalho
          conjunto, apresenta os quatro domínios em que ela pode ocorrer num projeto
          integrador e discute por que ela é tratada neste guia como propriedade
          emergente, e não como técnica aplicável.
        </P>

        <H3 id="1-3-1">1.3.1 Colaboração não é espontânea</H3>
        <P>
          A primeira coisa que os dados desta pesquisa deixaram clara é que colaboração
          docente não surge por acaso. Ela não é consequência natural do perfil dos
          professores nem da boa vontade de um grupo. No curso que investiguei, a
          colaboração foi construída antes mesmo de o curso começar, em trocas de e-mail
          de abril e outubro de 2012, em reuniões onde as ementas foram lidas
          coletivamente pela primeira vez, em decisões sobre quem entra em qual
          disciplina e em que condições.
        </P>
        <P>
          Nesse sentido, a colaboração docente pode ser compreendida como uma
          propriedade emergente das condições institucionais, das relações entre os
          sujeitos e das práticas construídas coletivamente ao longo do tempo.
        </P>
        <P>
          Quando um professor descreve a colaboração como “natural” ou “orgânica”, isso
          não significa que ela surgiu sem esforço. Significa que o esforço foi tão bem
          absorvido pela cultura do grupo que deixou de ser percebido como tal. Isso é
          um sinal de maturidade do ecossistema, não de ausência de construção.
        </P>
        <P>
          Essa distinção importa porque, se tratarmos a colaboração como algo que
          “acontece” entre pessoas com perfil colaborativo, concluímos que basta
          contratar as pessoas certas. Os dados mostram o contrário: são as condições
          que tornam possível, ou impossível, a colaboração, independentemente do perfil
          individual dos professores.
        </P>
      </div>

      {/* Bloco destaque emergente */}
      <div className="reading-col">
        <AttentionBlock
          tone="petrol"
          title="Propriedade emergente"
          icon={<Sparkles className="w-5 h-5 mt-0.5 text-petrol dark:text-sage-light shrink-0" />}
        >
          A colaboração não é uma técnica a ser aplicada, é um fenômeno emergente que se
          produz nas condições em que o trabalho docente se realiza.
        </AttentionBlock>
      </div>

      <div className="reading-col prose-editorial print-section">
        <H3 id="1-3-2">1.3.2 Colaboração não é a mesma coisa em todos os momentos</H3>
        <P>
          A pesquisa identificou quatro domínios em que a colaboração docente pode
          ocorrer no ciclo de um projeto integrador. Esses domínios foram organizados
          no modelo CLASS, construído a partir da revisão da literatura e verificado
          com os dados empíricos desta pesquisa.
        </P>
      </div>

      {/* Quadro 1 - CLASS */}
      <div className="max-w-5xl">
        <DataTable
          caption="Quadro 1 — CLASS"
          columns={["Domínio CLASS", "O que é", "Como aparece no curso investigado"]}
          rows={[
            [
              <strong key="1">Planejamento</strong>,
              "Desenho conjunto dos projetos e alinhamento curricular",
              "Reunião semanal, documento compartilhado, cronograma integrado",
            ],
            [
              <strong key="2">Execução</strong>,
              "Atuação conjunta durante o semestre",
              "Codocência, professores-clientes, encontros informais",
            ],
            [
              <strong key="3">Avaliação</strong>,
              "Critérios e notas construídos em conjunto",
              "Padrão fragmentado; tentativas no 4º semestre e na pré-banca",
            ],
            [
              <strong key="4">Desenvolvimento Profissional</strong>,
              "Aprendizado coletivo e suporte entre pares",
              "Formação em software, acolhimento de novos professores",
            ],
          ]}
          source="Fonte: Elaborado pela autora."
        />
      </div>

      <div className="reading-col prose-editorial print-section">
        <P>
          Esses domínios não são etapas, mas dimensões interdependentes do processo
          colaborativo.
        </P>

        <H3 id="1-3-3">1.3.3 O que este guia não faz</H3>
        <P>
          Este guia não resolve o problema da colaboração docente. Ele descreve
          condições que a tornam possível e apresenta práticas que funcionaram num
          contexto específico. O leitor precisará julgar o que se aplica ao seu
          contexto e o que precisa ser adaptado.
        </P>
        <P>
          O guia também não trata a colaboração como valor em si. Colaboração custa
          tempo, exige negociação e produz conflito. Os dados mostraram isso com
          clareza. O argumento não é que colaborar é sempre bom, é que, sem
          colaboração docente intencional, projetos integradores não funcionam do modo
          que se propõem a funcionar. Isso implica reconhecê-la não como uma técnica
          a ser aplicada, mas como um fenômeno emergente, que se produz nas condições
          em que o trabalho docente se realiza.
        </P>
      </div>
    </article>
  );
}
