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
import {
  Building2,
  Clock,
  UserPlus,
  ScrollText,
  Award,
  HandHeart,
} from "lucide-react";

export default function Section6Condicoes() {
  return (
    <article className="animate-fade-up" data-testid="section-condicoes">
      <div className="reading-col">
        <Eyebrow>Seção 06 · Condições</Eyebrow>
        <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-balance mt-3">
          As condições que sustentam, ou destroem, a colaboração
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          Espaço, presença, memória e suporte: as condições institucionais que tornam a
          colaboração docente possível.
        </p>
      </div>

      <div className="reading-col mt-10 prose-editorial print-section">
        <H2 id="1-7">1.7 As condições que sustentam, ou destroem, a colaboração</H2>
        <P>
          Esta seção identifica as condições institucionais que tornam a colaboração
          docente possível, descreve sinais de enfraquecimento do ecossistema
          colaborativo e apresenta ações concretas de gestão para criar ou preservar
          essas condições.
        </P>

        <H3 id="1-7-1">1.7.1 O argumento central desta seção</H3>
        <P>
          Esta é a seção mais importante do guia para quem ocupa posição de gestão. Ela
          trata de algo que as seções anteriores pressupõem mas não explicitam: a
          colaboração docente, como mostram os dados, configura-se como uma propriedade
          emergente de condições que não são criadas pelos professores individualmente.
          Elas são produzidas, ou destruídas, por decisões institucionais.
        </P>
        <P>
          O ecossistema colaborativo do Curso de Design de Interiores do IFSul não
          surgiu porque os professores eram colaborativos por natureza. Ele foi
          cultivado, ao longo de décadas, por pessoas que tinham consciência do que
          estavam construindo.
        </P>

        <H3 id="1-7-2">1.7.2 O espaço físico como condição, não como detalhe</H3>
        <P>
          O elemento do ecossistema mais citado em todo o corpus desta pesquisa não é
          uma metodologia, uma ferramenta ou um modelo de gestão. É a sala da
          Coordenadoria de Design, com mesa de reunião, computadores, copa com
          geladeira e microondas.
        </P>
        <P>
          Um dos entrevistados formula o paradoxo com precisão:
        </P>
        <PullQuote>
          nosso maior problema ao mesmo tempo é a nossa maior virtude.
        </PullQuote>
        <P>
          O espaço é insuficiente, professores reclamam da aglomeração. Mas é
          exatamente a insuficiência que produz o encontro: quando todo mundo divide o
          mesmo espaço, a conversa informal acontece sem precisar ser convocada.
        </P>

        <H3 id="1-7-3">1.7.3 A presença como condição estrutural</H3>
        <P>
          A carga horária presencial criava as condições para os encontros informais
          que alimentavam a colaboração. A pandemia de 2020 e a não retomada do
          controle de ponto nos anos seguintes aparecem nos dados como ponto de
          inflexão. Antes, a presença física obrigatória criava condições para esses
          encontros. Depois, a colaboração passou a depender inteiramente da
          disposição individual.
        </P>
        <P>
          Isso não é um argumento contra o trabalho remoto. É um dado sobre o que
          acontece com a colaboração quando ela perde sua âncora estrutural e passa a
          depender exclusivamente da vontade de quem já estava comprometido.
        </P>

        <H3 id="1-7-4">1.7.4 A memória institucional como condição invisível</H3>
        <P>
          A formulação mais precisa de todo o corpus vem do grupo focal:
        </P>
        <PullQuote attribution="grupo focal">
          sem memória, tudo desmemoriado. Chega lá, vai fazendo o que dá.
        </PullQuote>
        <P>
          Um professor novo que entra na Escola de Design hoje sabe que há reunião
          semanal, que existe o projeto integrador. Mas provavelmente não sabe por que
          o projeto integrador existe, como foi construído, quais decisões foram
          tomadas em 2012 e o que elas significaram. A memória institucional não é
          nostalgia. É a capacidade de um grupo de saber de onde vem o que faz, e por
          que funciona.
        </P>
      </div>

      <div className="reading-col">
        <AttentionBlock tone="sage" title="Para preservar a memória institucional">
          <em>
            Registre as decisões tomadas nas reuniões, não apenas as deliberações
            formais, mas os raciocínios que as sustentaram. Integre professores novos
            ao histórico do curso antes de integrá-los à dinâmica atual.
          </em>
        </AttentionBlock>
      </div>

      <div className="reading-col prose-editorial print-section">
        <H3 id="1-7-5">1.7.5 O suporte pedagógico que fortalece sem substituir</H3>
        <P>
          Um dos achados mais específicos do grupo focal é a descrição do papel da
          pedagoga da Escola de Design entre 2001 e 2020. Ela
        </P>
        <PullQuote>
          não chegou impondo metodologia, ela viu o que a gente fazia e tentou
          entender e conseguiu contribuir, não mudar o que a gente fazia.
        </PullQuote>
        <P>
          Essa distinção, entre suporte que fortalece e suporte que substitui, é
          relevante para qualquer pessoa em posição de apoio pedagógico. Quando o
          suporte chega como avaliação do que o grupo está fazendo errado, gera
          resistência. Quando chega como parceria para qualificar o que o grupo já
          faz, gera confiança.
        </P>

        <H3 id="1-7-6">1.7.6 Síntese para gestores</H3>
      </div>

      {/* Mapa de ecossistema colaborativo - cards visuais */}
      <div className="my-8 print-section">
        <h4 className="font-serif text-xl font-semibold mb-5">
          Mapa do ecossistema colaborativo
        </h4>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <CondCard icon={<Building2 className="w-5 h-5" />} title="Espaço físico compartilhado" />
          <CondCard icon={<Clock className="w-5 h-5" />} title="Tempo institucionalizado" />
          <CondCard icon={<UserPlus className="w-5 h-5" />} title="Integração de professores novos" />
          <CondCard icon={<ScrollText className="w-5 h-5" />} title="Registro das decisões coletivas" />
          <CondCard icon={<Award className="w-5 h-5" />} title="Reconhecimento formal da colaboração" />
          <CondCard icon={<HandHeart className="w-5 h-5" />} title="Suporte pedagógico que parte do que o grupo faz" />
        </div>
      </div>

      {/* Quadro 3 - Síntese para gestores */}
      <div className="max-w-6xl">
        <DataTable
          caption="Quadro 3 — Síntese para gestores"
          columns={["Condição", "O que significa na prática", "O que acontece sem ela"]}
          rows={[
            [
              <strong key="1">Espaço físico compartilhado</strong>,
              "Professores dividem o mesmo ambiente de trabalho",
              "A colaboração informal desaparece; só existe o que for convocado formalmente",
            ],
            [
              <strong key="2">Tempo institucionalizado</strong>,
              "Reunião semanal com pauta, presença esperada e decisões registradas",
              "O planejamento coletivo vira esforço individual de quem está disposto",
            ],
            [
              <strong key="3">Integração de professores novos</strong>,
              "Processo formal de apresentação ao histórico e à cultura do curso",
              "Cada novo professor recomeça do zero; o grupo perde o que levou anos para construir",
            ],
            [
              <strong key="4">Registro das decisões coletivas</strong>,
              "Memória de processo: por que se decidiu isso, o que se tentou antes",
              "O grupo repete erros já superados e perde conquistas consolidadas",
            ],
            [
              <strong key="5">Reconhecimento formal da colaboração</strong>,
              "Participação em bancas e codocência integram a carga horária docente",
              "A colaboração depende da boa vontade, e boa vontade não é política de curso",
            ],
            [
              <strong key="6">Suporte pedagógico que parte do que o grupo faz</strong>,
              "Apoio que qualifica sem substituir",
              "Gera resistência; o grupo fecha as portas para a contribuição externa",
            ],
          ]}
          source="Fonte: Elaborado pela autora."
        />
      </div>

      {/* Bloco especial Síntese para gestores */}
      <Card className="my-10 bg-petrol text-ivory border-petrol print-section">
        <LabelTag tone="ocre">Para gestores</LabelTag>
        <h4 className="font-serif text-2xl font-semibold mt-3 mb-2">
          Síntese para gestores
        </h4>
        <p className="text-ivory/85 leading-relaxed">
          As condições institucionais não são detalhes de infraestrutura. São o que
          permite, ou impede, que a colaboração docente exista. Cada uma delas pode
          ser cultivada — e cada uma delas, retirada uma a uma, faz o ecossistema
          colaborativo se enfraquecer sem que ninguém perceba até que o efeito já seja
          visível.
        </p>
      </Card>
    </article>
  );
}

function CondCard({ icon, title }) {
  return (
    <div className="card-soft p-4 flex items-start gap-3">
      <div className="w-10 h-10 rounded-lg bg-sage/15 text-sage-dark dark:text-sage-light flex items-center justify-center shrink-0">
        {icon}
      </div>
      <h5 className="font-serif text-base font-semibold leading-snug pt-1">{title}</h5>
    </div>
  );
}
