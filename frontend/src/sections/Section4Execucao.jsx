import React from "react";
import {
  H2,
  H3,
  P,
  Eyebrow,
  Card,
  PullQuote,
  Expandable,
  AttentionBlock,
  LabelTag,
} from "../components/Editorial.jsx";
import { Users, Briefcase, Coffee, Network, Award, ArrowRight } from "lucide-react";

export default function Section4Execucao() {
  return (
    <article className="animate-fade-up" data-testid="section-execucao">
      <div className="reading-col">
        <Eyebrow>Seção 04 · CLASS · Execução</Eyebrow>
        <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-balance mt-3">
          Execução colaborativa: formas e limites
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          Codocência, professores-clientes e a colaboração informal de corredor — três
          formas com intensidades distintas.
        </p>
      </div>

      <div className="reading-col mt-10 prose-editorial print-section">
        <H2 id="1-5">1.5 A execução colaborativa: formas e limites</H2>
        <P>
          Esta seção descreve as três formas de colaboração na execução identificadas
          na pesquisa, as condições necessárias para que cada forma funcione e os
          limites do caráter voluntário da colaboração no contexto investigado.
        </P>

        <H3 id="1-5-1">1.5.1 O que acontece durante o semestre</H3>
        <P>
          A colaboração na execução é o que acontece depois do planejamento, quando o
          semestre está em curso e os alunos estão desenvolvendo seus projetos. Os
          dados identificam três formas distintas, todas presentes no curso
          investigado, com intensidades e condições diferentes.
        </P>
      </div>

      {/* Cards comparativos das 3 formas */}
      <div className="grid md:grid-cols-3 gap-5 my-8 print-section">
        <FormaCard
          tone="petrol"
          icon={<Users className="w-5 h-5" />}
          tag="Forma 01"
          title="Codocência"
          desc="Duas professoras planejam, orientam, avaliam e resolvem problemas juntas, diariamente."
          intensidade={3}
        />
        <FormaCard
          tone="terracota"
          icon={<Briefcase className="w-5 h-5" />}
          tag="Forma 02"
          title="Professores-clientes"
          desc="Professores de outras disciplinas assumem o papel de cliente fictício do projeto do aluno."
          intensidade={2}
        />
        <FormaCard
          tone="sage"
          icon={<Coffee className="w-5 h-5" />}
          tag="Forma 03"
          title="Colaboração no corredor"
          desc="Encontros informais, conversas pontuais, opinião pedida em sala. Depende da presença física."
          intensidade={1}
        />
      </div>

      <div className="reading-col prose-editorial print-section">
        <H3 id="1-5-2">1.5.2 A codocência</H3>
        <P>
          A forma mais intensa de colaboração na execução que os dados registram é a
          codocência dentro de Projeto de Interiores III: duas professoras que
          planejam juntas, orientam juntas, avaliam juntas e resolvem problemas juntas,
          diariamente. O Plano de Ensino de 2016/2 formaliza essa prática ao registrar
          dois nomes no campo “Professores”.
        </P>
        <P>
          A codocência funciona quando há confiança mútua suficiente para que as
          professoras discordem sem que isso chegue ao aluno como contradição. Quando
          essa confiança não existe, o aluno ouve critérios diferentes de professores
          diferentes e não sabe a quem seguir. O problema não é a divergência, é a
          divergência não mediada.
        </P>

        <H3 id="1-5-3">1.5.3 Os professores-clientes</H3>
        <P>
          A prática dos professores-clientes é uma das contribuições mais originais que
          os dados revelam em relação à literatura sobre PBL. Ela não aparece nos
          estudos internacionais revisados, é uma invenção do contexto de Design, onde
          o projeto simula uma situação profissional real.
        </P>
        <P>
          No 8º semestre do curso investigado, professores de outras disciplinas da
          Escola de Design assumem o papel de clientes fictícios dos projetos dos
          alunos. A prática nasceu da mesma lógica que orientou a parceria com o
          shopping: aproximar o processo formativo das condições reais da prática
          profissional do designer de interiores. Na prática profissional, o designer
          não escolhe seus problemas: recebe um briefing de um cliente, interpreta suas
          necessidades, propõe soluções e as submete à aprovação de alguém que não é
          especialista em Design, mas que tem poder de decisão sobre o projeto.
        </P>
        <P>
          O funcionamento é o seguinte. Antes do início do semestre, os professores
          responsáveis pelo projeto integrador definem os temas das lojas comerciais
          que serão desenvolvidas e enviam convite por correio eletrônico a todos os
          professores do curso. Cada professor-cliente escolhe um tema, elabora um
          programa de necessidades para aquele espaço e registra esse programa em
          documento que será entregue ao aluno. Na primeira semana de aula, realiza-se
          um sorteio: os alunos recebem seus temas e o contato do professor-cliente
          correspondente. Ao longo do semestre, o professor-cliente acompanha o
          desenvolvimento do projeto e precisa produzir um documento relatando os
          contatos realizados com o aluno e as aprovações das etapas apresentadas. Na
          banca final, o professor-cliente participa como convidado, com voz sobre o
          resultado. A avaliação formal, com nota, permanece a cargo dos professores
          das três disciplinas do projeto integrador.
        </P>
      </div>

      {/* Mapa de papéis */}
      <div className="my-10 print-section">
        <h4 className="font-serif text-xl font-semibold mb-4 flex items-center gap-2">
          <Network className="w-5 h-5 text-sage" /> Mapa de papéis na prática dos professores-clientes
        </h4>
        <div className="grid md:grid-cols-4 gap-3">
          {[
            { t: "Aluno", d: "Recebe briefing, interpreta, propõe, defende.", c: "ocre" },
            { t: "Professores responsáveis", d: "Conduzem as três disciplinas, avaliam formalmente.", c: "petrol" },
            { t: "Professor-cliente", d: "Aprova etapas, acompanha o aluno, registra contatos.", c: "terracota" },
            { t: "Banca final", d: "Recebe a apresentação pública e qualifica o projeto.", c: "sage" },
          ].map((item) => (
            <div key={item.t} className="card-soft p-4">
              <LabelTag tone={item.c}>{item.t}</LabelTag>
              <p className="mt-2 text-sm text-foreground/80 leading-relaxed">{item.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="reading-col prose-editorial print-section">
        <P>
          Essa prática cumpre três funções simultâneas. A função pedagógica é a
          aproximação do projeto a uma situação profissional real: o aluno aprende a
          interpretar um programa de necessidades, a comunicar suas decisões de design
          para alguém com interesses específicos e sem formação técnica na área, a
          justificar escolhas estéticas e funcionais para quem tem poder de aprovar ou
          rejeitar o projeto.
        </P>

        <PullQuote attribution="E5 (Informática IV)">
          eles já tinha como se fosse um cliente fictício, então eles começaram a
          pensar nas ideias baseadas no que o cliente pedia, então eles tinham total
          liberdade autonomia de executar essas tarefas
        </PullQuote>
        <PullQuote attribution="E5 (Informática IV)">
          o aluno ele começa como se fosse um verdadeiro profissional.
        </PullQuote>

        <P>
          A função colaborativa é a ampliação da rede de colaboração docente para além
          do núcleo das três disciplinas: professores que não estão diretamente
          envolvidos no projeto integrador são incorporados ao processo e passam a
          conhecer o trabalho dos colegas.
        </P>
        <PullQuote attribution="E9">
          o oitavo semestre ele integra bem várias disciplinas e também vários
          professores desde o início da ideia de professores serem os clientes dos
          alunos.
        </PullQuote>
        <P>E1 registrou um desdobramento:</P>
        <PullQuote attribution="E1">
          esse contato dos professores clientes motivou eles aplicarem o mesmo projeto
          [em] Comunicação Visual
        </PullQuote>
        <P>evidência de que a lógica integradora se expandiu para outras disciplinas.</P>

        <P>
          A função institucional é a criação de uma rede de corresponsabilidade
          coletiva pelo projeto dos alunos que não depende de designação formal. O
          professor-cliente não foi obrigado a participar: foi convidado, escolheu seu
          tema e assumiu um compromisso. Esse compromisso voluntário, registrado em
          documento e materializado na participação na banca, ancora a prática na
          cultura do curso de forma diferente do que uma obrigação burocrática faria.
        </P>
      </div>

      {/* Três funções dos professores-clientes */}
      <div className="grid md:grid-cols-3 gap-5 my-8 print-section">
        <FuncaoCard
          icon={<Award className="w-5 h-5" />}
          tag="Função 01"
          title="Pedagógica"
          desc="Aproximação do projeto a uma situação profissional real."
          color="text-petrol dark:text-sage-light bg-petrol/10"
        />
        <FuncaoCard
          icon={<Network className="w-5 h-5" />}
          tag="Função 02"
          title="Colaborativa"
          desc="Ampliação da rede de colaboração docente para além das três disciplinas."
          color="text-sage-dark dark:text-sage-light bg-sage/15"
        />
        <FuncaoCard
          icon={<Users className="w-5 h-5" />}
          tag="Função 03"
          title="Institucional"
          desc="Rede de corresponsabilidade coletiva, ancorada no compromisso voluntário."
          color="text-terracota bg-terracota/10"
        />
      </div>

      <div className="reading-col prose-editorial print-section">
        <P>
          O limite está na sobrecarga que pode gerar ao longo do tempo. E3 registra
          esse desgaste:
        </P>
        <PullQuote attribution="E3">talvez eles como clientes estejam já cansados.</PullQuote>
        <P>
          A solução é rodar o grupo de professores-clientes a cada semestre ou a cada
          ano e reconhecer formalmente a participação como atividade pedagógica, não
          como favor.
        </P>
      </div>

      {/* Bloco expansível: Como implementar */}
      <div className="max-w-4xl">
        <Expandable
          label="Prática"
          title="Como implementar em outros contextos"
          defaultOpen={false}
        >
          <ul className="space-y-3 mt-2">
            <li className="flex items-start gap-3">
              <ArrowRight className="w-4 h-4 mt-1 text-sage shrink-0" />
              <span>
                Defina o tema do projeto com antecedência suficiente para convidar os
                professores-clientes
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ArrowRight className="w-4 h-4 mt-1 text-sage shrink-0" />
              <span>
                Explique ao professor-cliente o que se espera dele: qual o papel que vai
                assumir, em quantas apresentações vai participar e como funciona a banca
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ArrowRight className="w-4 h-4 mt-1 text-sage shrink-0" />
              <span>Varie os professores-clientes a cada semestre ou a cada ano</span>
            </li>
            <li className="flex items-start gap-3">
              <ArrowRight className="w-4 h-4 mt-1 text-sage shrink-0" />
              <span>
                Registre a participação como atividade pedagógica, não como favor
              </span>
            </li>
          </ul>
        </Expandable>
      </div>

      <div className="reading-col prose-editorial print-section">
        <H3 id="1-5-4">1.5.4 A colaboração informal no corredor</H3>
        <P>
          A terceira forma de colaboração na execução não tem nome formalizado. É o que
          acontece quando um professor entra na sala do outro para ver como está o
          projeto de um aluno, quando dois professores conversam sobre uma dificuldade
          específica de uma turma, quando alguém pede opinião sobre uma decisão técnica
          que vai afetar o trabalho coletivo.
        </P>
        <P>
          Essa colaboração informal é descrita por vários entrevistados como frequente e
          importante. O espaço da Coordenadoria aparece como o lugar onde isso
          acontece, não por acaso, mas porque o espaço compartilhado cria as condições
          para os encontros não planejados que alimentam a troca.
        </P>
        <P>
          O problema é que essa forma de colaboração depende inteiramente da presença
          física. Quando os professores não estão no mesmo espaço ao mesmo tempo, ela
          desaparece.
        </P>

        <H3 id="1-5-5">1.5.5 O caráter voluntário como limite</H3>
        <P>
          Os dados são claros sobre isso: a colaboração na execução, no curso
          investigado, é voluntária. Quem não quer participar, não participa. O
          caráter voluntário tem uma virtude, garante que quem está dentro está
          comprometido. Mas tem um custo: produz assimetrias, sobrecarrega quem aceita
          e exclui quem resiste sem que haja consequência para nenhum dos dois.
        </P>
        <P>
          A institucionalização, incluir a colaboração na carga horária, no plano de
          ensino, na matriz curricular, não elimina o voluntarismo, mas cria uma
          estrutura que o ultrapassa.
        </P>
      </div>
    </article>
  );
}

function FormaCard({ tone, icon, tag, title, desc, intensidade }) {
  const palette = {
    petrol: "border-l-petrol bg-petrol/5",
    terracota: "border-l-terracota bg-terracota/5",
    sage: "border-l-sage bg-sage/5",
  };
  const dots = [1, 2, 3].map((n) => (
    <span
      key={n}
      className={`w-1.5 h-1.5 rounded-full ${
        n <= intensidade ? "bg-ocre" : "bg-muted-foreground/25"
      }`}
    />
  ));
  return (
    <div className={`card-soft p-5 border-l-4 ${palette[tone]} flex flex-col gap-3`}>
      <div className="flex items-center justify-between">
        <LabelTag tone={tone}>{tag}</LabelTag>
        <div className="flex gap-1 items-center" title="Intensidade">
          {dots}
        </div>
      </div>
      <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-petrol dark:text-sage-light">
        {icon}
      </div>
      <h4 className="font-serif text-lg font-semibold">{title}</h4>
      <p className="text-sm text-foreground/80 leading-relaxed">{desc}</p>
    </div>
  );
}

function FuncaoCard({ icon, tag, title, desc, color }) {
  return (
    <div className="card-soft p-5">
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}
      >
        {icon}
      </div>
      <div className="text-[0.7rem] uppercase tracking-[0.16em] font-semibold text-muted-foreground mt-3">
        {tag}
      </div>
      <h4 className="font-serif text-lg font-semibold mt-1">{title}</h4>
      <p className="text-sm text-foreground/80 leading-relaxed mt-1">{desc}</p>
    </div>
  );
}
