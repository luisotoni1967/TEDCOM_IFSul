import React from "react";
import {
  H2,
  H3,
  P,
  Eyebrow,
  Card,
  AttentionBlock,
  LabelTag,
} from "../components/Editorial.jsx";
import { AlertTriangle, Wrench, Users, Building, ArrowDown } from "lucide-react";

export default function Section5Avaliacao() {
  return (
    <article className="animate-fade-up" data-testid="section-avaliacao">
      <div className="reading-col">
        <Eyebrow>Seção 05 · CLASS · Avaliação</Eyebrow>
        <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-balance mt-3">
          Avaliação integrada: o nó que ainda não fechou
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          Três ordens de dificuldade, práticas que funcionam parcialmente, e três etapas
          para avançar.
        </p>
      </div>

      {/* Bloco de alerta acadêmico no topo */}
      <div className="reading-col">
        <AttentionBlock
          tone="terracota"
          title="Alerta acadêmico"
          icon={<AlertTriangle className="w-5 h-5 mt-0.5 text-terracota shrink-0" />}
        >
          Esta seção descreve <strong>um problema que não foi resolvido</strong> no
          curso investigado e que, segundo os dados, não foi resolvido em nenhum dos
          contextos analisados na literatura internacional sobre PBL. Reconhecê-lo é o
          primeiro passo para trabalhar com ele.
        </AttentionBlock>
      </div>

      <div className="reading-col mt-6 prose-editorial print-section">
        <H2 id="1-6">1.6 A avaliação integrada: o nó que ainda não fechou</H2>
        <P>
          Esta seção nomeia as três ordens de dificuldade que tornam a avaliação
          integrada resistente, descreve práticas avaliativas que funcionaram
          parcialmente no contexto investigado e apresenta três etapas para avançar na
          avaliação integrada.
        </P>

        <H3 id="1-6-1">1.6.1 Por que esta seção é diferente das anteriores</H3>
        <P>
          As seções anteriores descrevem práticas que funcionaram e indicam como
          replicá-las. Esta seção é diferente. Ela descreve um problema que não foi
          resolvido no curso investigado, e que, segundo os dados, não foi resolvido
          em nenhum dos contextos analisados na literatura internacional sobre PBL.
        </P>
        <P>
          Isso não é uma omissão do guia. É o dado mais honesto que posso oferecer: a
          avaliação integrada entre disciplinas num projeto integrador é genuinamente
          difícil, culturalmente resistida e institucionalmente negligenciada.
          Reconhecer isso é o primeiro passo para trabalhar com ela de forma mais
          consciente.
        </P>

        <H3 id="1-6-2">1.6.2 O padrão que os dados revelam</H3>
        <P>
          Em nove das dez entrevistas realizadas nesta pesquisa, a avaliação é descrita
          como predominantemente individualizada por disciplina. Cada professor avalia
          o que compete à sua disciplina. As notas não se comunicam. O aluno entrega um
          único projeto, que atravessa Projeto de Interiores, Informática e Maquetes,
          e recebe três avaliações separadas, com critérios distintos e pesos
          independentes.
        </P>
        <P>
          Isso não é necessariamente um erro de cada professor. É um padrão inscrito na
          própria estrutura do curso. O PPC prescreve projetos interdisciplinares como
          política formativa, mas não descreve como a avaliação desses projetos deve
          funcionar entre as disciplinas. Esse silêncio documental não é neutro: ele
          legitima a fragmentação avaliativa como prática conforme às normas.
        </P>

        <H3 id="1-6-3">1.6.3 Por que é tão difícil</H3>
        <P>Os dados identificam três ordens de dificuldade.</P>
      </div>

      {/* Diagrama do nó / 3 ordens */}
      <div className="grid md:grid-cols-3 gap-5 my-8 print-section">
        <Ordem
          icon={<Wrench className="w-5 h-5" />}
          tag="Ordem 01"
          title="Técnica"
          desc="Avaliar projeto de design não é como corrigir uma prova: critérios menos objetivos, pesos negociáveis, julgamentos distintos por formação."
          color="petrol"
        />
        <Ordem
          icon={<Users className="w-5 h-5" />}
          tag="Ordem 02"
          title="Cultural"
          desc="A disciplina funciona como território. A avaliação integrada exige que cada professor abra seus critérios para negociação com os colegas."
          color="terracota"
        />
        <Ordem
          icon={<Building className="w-5 h-5" />}
          tag="Ordem 03"
          title="Institucional"
          desc="Sistemas de registro de notas geralmente não permitem nota única por projeto integrador, exigindo notas separadas por disciplina."
          color="ocre"
        />
      </div>

      <div className="reading-col prose-editorial print-section">
        <P>
          A primeira é técnica. Avaliar um projeto de design não é como corrigir uma
          prova. Os critérios são menos objetivos, os pesos são negociáveis e o
          resultado final depende de decisões que professores de formações distintas
          julgam de maneiras diferentes.
        </P>
        <P>
          A segunda é cultural. A disciplina funciona como território. A avaliação
          integrada ameaça essa autonomia porque exige que cada professor abra seus
          critérios para negociação com os colegas.
        </P>
        <P>
          A terceira é institucional. Os sistemas de registro de notas geralmente não
          permitem nota única por projeto integrador, exigem notas separadas por
          disciplina. A burocracia do sistema avaliativo replica, por dentro, a
          fragmentação que o projeto integrador tenta superar por fora.
        </P>

        <H3 id="1-6-4">1.6.4 O que funciona, mesmo que parcialmente</H3>
        <P>Os dados registram três situações em que a avaliação foi mais integrada.</P>
        <P>
          A primeira é a avaliação intradisciplinar entre as duas professoras de
          Projeto de Interiores III: planejamento conjunto dos critérios, orientação
          conjunta durante o semestre, avaliação conjunta na banca.
        </P>
        <P>
          A segunda é o modelo do 4º semestre: os professores envolvidos definem
          coletivamente o que cada disciplina vai avaliar, comunicam isso aos alunos
          desde o início e revisam os critérios juntos ao final. Não é uma nota única,
          mas é uma avaliação planejada em conjunto, com critérios transparentes e
          negociados.
        </P>
        <P>
          A terceira é a pré-banca: os alunos apresentam uma etapa intermediária do
          projeto, recebem qualificação coletiva dos professores e chegam à banca final
          com trabalho mais maduro.
        </P>

        <H3 id="1-6-5">1.6.5 O que fazer diante disso</H3>
        <P>
          Não há uma solução que resolva o problema avaliativo de uma vez. O que é
          possível fazer, com base nos dados, é avançar por etapas.
        </P>
      </div>

      {/* Escada de maturidade */}
      <div className="my-10 print-section">
        <h4 className="font-serif text-xl font-semibold mb-5 flex items-center gap-2">
          Escada de maturidade · três etapas para avançar
        </h4>
        <div className="space-y-4">
          <Etapa
            n="01"
            title="Tornar os critérios visíveis e negociados antes do semestre"
            desc="Cada professor escreve o que vai avaliar e com qual peso. Os professores leem os critérios uns dos outros e identificam sobreposições e contradições. O aluno recebe, no primeiro dia, os critérios de todas as disciplinas envolvidas no projeto integrador."
          />
          <div className="ml-6 text-sage-dark dark:text-sage-light">
            <ArrowDown className="w-5 h-5" />
          </div>
          <Etapa
            n="02"
            title="Criar pelo menos um momento de avaliação conjunta durante o semestre"
            desc="Pode ser uma pré-banca, uma apresentação intermediária, uma roda de qualificação. O que importa é que os professores estejam juntos avaliando o mesmo trabalho ao mesmo tempo."
          />
          <div className="ml-6 text-sage-dark dark:text-sage-light">
            <ArrowDown className="w-5 h-5" />
          </div>
          <Etapa
            n="03"
            title="Revisar os critérios ao final de cada período"
            desc="O que funcionou? O que gerou contradição? O que o aluno não entendeu? Esse fechamento coletivo alimenta o planejamento do semestre seguinte."
          />
        </div>
      </div>

      <div className="reading-col prose-editorial print-section">
        <P>
          Etapa 1, Tornar os critérios visíveis e negociados antes do semestre. Cada
          professor escreve o que vai avaliar e com qual peso. Os professores leem os
          critérios uns dos outros e identificam sobreposições e contradições. O aluno
          recebe, no primeiro dia, os critérios de todas as disciplinas envolvidas no
          projeto integrador.
        </P>
        <P>
          Etapa 2, Criar pelo menos um momento de avaliação conjunta durante o
          semestre. Pode ser uma pré-banca, uma apresentação intermediária, uma roda
          de qualificação. O que importa é que os professores estejam juntos avaliando
          o mesmo trabalho ao mesmo tempo.
        </P>
        <P>
          Etapa 3, Revisar os critérios ao final de cada período. O que funcionou? O
          que gerou contradição? O que o aluno não entendeu? Esse fechamento coletivo
          alimenta o planejamento do semestre seguinte.
        </P>
      </div>
    </article>
  );
}

function Ordem({ icon, tag, title, desc, color }) {
  const map = {
    petrol: "border-l-petrol bg-petrol/5 text-petrol dark:text-sage-light",
    terracota: "border-l-terracota bg-terracota/5 text-terracota",
    ocre: "border-l-ocre bg-ocre/8 text-[#8a6620] dark:text-ocre",
  };
  return (
    <div className={`card-soft p-5 border-l-4 ${map[color]}`}>
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center">
          {icon}
        </div>
        <LabelTag tone={color}>{tag}</LabelTag>
      </div>
      <h4 className="font-serif text-lg font-semibold mt-3">{title}</h4>
      <p className="text-sm text-foreground/80 leading-relaxed mt-1">{desc}</p>
    </div>
  );
}

function Etapa({ n, title, desc }) {
  return (
    <div className="card-soft p-5 flex gap-5 items-start">
      <div className="font-serif text-3xl font-semibold text-sage-dark dark:text-sage-light shrink-0 w-12">
        {n}
      </div>
      <div>
        <h5 className="font-serif text-lg font-semibold leading-tight">{title}</h5>
        <p className="text-sm text-foreground/80 leading-relaxed mt-1.5">{desc}</p>
      </div>
    </div>
  );
}
