import ClassModel from "@/components/assets/ClassModel";

export default function Section02() {
  return (
    <>
      <p>
        Esta seção distingue colaboração docente de outras formas de trabalho conjunto, apresenta os quatro domínios em que ela pode ocorrer num projeto integrador e discute por que ela é tratada neste guia como propriedade emergente, e não como técnica aplicável.
      </p>

      <h3>1.3.1 Colaboração não é espontânea</h3>

      <p>
        A primeira coisa que os dados desta pesquisa deixaram clara é que colaboração docente não surge por acaso. Ela não é consequência natural do perfil dos professores nem da boa vontade de um grupo. No curso que investiguei, a colaboração foi construída antes mesmo de o curso começar, em trocas de e-mail de abril e outubro de 2012, em reuniões onde as ementas foram lidas coletivamente pela primeira vez, em decisões sobre quem entra em qual disciplina e em que condições.
      </p>

      <p>
        Nesse sentido, a colaboração docente pode ser compreendida como uma propriedade emergente das condições institucionais, das relações entre os sujeitos e das práticas construídas coletivamente ao longo do tempo.
      </p>

      <p>
        Quando um professor descreve a colaboração como "natural" ou "orgânica", isso não significa que ela surgiu sem esforço. Significa que o esforço foi tão bem absorvido pela cultura do grupo que deixou de ser percebido como tal. Isso é um sinal de maturidade do ecossistema, não de ausência de construção.
      </p>

      <p>
        Essa distinção importa porque, se tratarmos a colaboração como algo que "acontece" entre pessoas com perfil colaborativo, concluímos que basta contratar as pessoas certas. Os dados mostram o contrário: são as condições que tornam possível, ou impossível, a colaboração, independentemente do perfil individual dos professores.
      </p>

      <h3>1.3.2 Colaboração não é a mesma coisa em todos os momentos</h3>

      <p>
        A pesquisa identificou quatro domínios em que a colaboração docente pode ocorrer no ciclo de um projeto integrador. Esses domínios foram organizados no modelo CLASS, construído a partir da revisão da literatura e verificado com os dados empíricos desta pesquisa.
      </p>

      <ClassModel />

      <div className="quadro-container">
        <table>
          <caption style={{ display: "none" }}>Quadro 1 - CLASS</caption>
          <thead>
            <tr>
              <th>Domínio CLASS</th>
              <th>O que é</th>
              <th>Como aparece no curso investigado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Planejamento</strong></td>
              <td>Desenho conjunto dos projetos e alinhamento curricular</td>
              <td>Reunião semanal, documento compartilhado, cronograma integrado</td>
            </tr>
            <tr>
              <td><strong>Execução</strong></td>
              <td>Atuação conjunta durante o semestre</td>
              <td>Codocência, professores-clientes, encontros informais</td>
            </tr>
            <tr>
              <td><strong>Avaliação</strong></td>
              <td>Critérios e notas construídos em conjunto</td>
              <td>Padrão fragmentado; tentativas no 4º semestre e na pré-banca</td>
            </tr>
            <tr>
              <td><strong>Desenvolvimento Profissional</strong></td>
              <td>Aprendizado coletivo e suporte entre pares</td>
              <td>Formação em software, acolhimento de novos professores</td>
            </tr>
          </tbody>
        </table>
        <p className="quadro-caption">Fonte: Elaborado pela autora.</p>
      </div>

      <p>
        Esses domínios não são etapas, mas dimensões interdependentes do processo colaborativo.
      </p>

      <h3>1.3.3 O que este guia não faz</h3>

      <p>
        Este guia não resolve o problema da colaboração docente. Ele descreve condições que a tornam possível e apresenta práticas que funcionaram num contexto específico. O leitor precisará julgar o que se aplica ao seu contexto e o que precisa ser adaptado.
      </p>

      <p>
        O guia também não trata a colaboração como valor em si. Colaboração custa tempo, exige negociação e produz conflito. Os dados mostraram isso com clareza. O argumento não é que colaborar é sempre bom, é que, sem colaboração docente intencional, projetos integradores não funcionam do modo que se propõem a funcionar. Isso implica reconhecê-la não como uma técnica a ser aplicada, mas como um fenômeno emergente, que se produz nas condições em que o trabalho docente se realiza.
      </p>
    </>
  );
}
