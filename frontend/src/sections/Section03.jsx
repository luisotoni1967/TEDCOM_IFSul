import TwoTimesFlow from "@/components/assets/TwoTimesFlow";
import IntegratedTimeline from "@/components/assets/IntegratedTimeline";

export default function Section03() {
  return (
    <>
      <p>
        Esta seção descreve os elementos que sustentam um planejamento coletivo funcional, a lógica de dois tempos (assíncrono e presencial) que os dados identificaram no contexto investigado, o papel do cronograma integrado como produto do planejamento e os fatores que ameaçam a continuidade dessa prática.
      </p>

      <h3>1.4.1 Por que o planejamento é o ponto de partida</h3>

      <p>
        Num projeto integrador, o planejamento não é uma etapa preparatória. É o trabalho em si. Quando os professores das disciplinas envolvidas não planejam juntos, o que aparece para o aluno não é um projeto integrado, são disciplinas paralelas que usam o mesmo objeto como pretexto.
      </p>

      <p>
        Os dados desta pesquisa mostram que o planejamento coletivo no 8º semestre foi o domínio de colaboração mais presente e mais consistente ao longo de toda a história do curso. Mas mostram também o que o sustenta e o que o ameaça. Essas duas coisas são igualmente importantes para quem quer replicar o modelo.
      </p>

      <h3>1.4.2 A estrutura que funciona: dois tempos, dois canais</h3>

      <TwoTimesFlow />

      <p>
        O planejamento que os professores descrevem nas entrevistas tem uma estrutura de dois tempos: circulação prévia de ideias por canais assíncronos, e-mail em 2012, aplicativo de mensagens hoje, e decisão presencial na reunião semanal. Essa lógica não foi criada agora. Aparece já nos e-mails de outubro de 2012.
      </p>

      <p>
        O canal assíncrono serve para circular, não para decidir. A reunião presencial serve para decidir, não para apresentar pela primeira vez. Grupos que tentam substituir a reunião presencial pelo aplicativo tendem a perder a decisão coletiva, porque o canal assíncrono favorece a concordância individual, não a negociação. Quem discorda numa mensagem de grupo frequentemente se cala. Quem discorda numa reunião tem mais chance de ser ouvido.
      </p>

      <h3>1.4.3 O cronograma integrado como produto do planejamento</h3>

      <p>
        O cronograma entregue aos alunos no início do semestre, com todas as datas, etapas e entregas especificadas, é descrito por uma das entrevistadas como o produto principal do planejamento conjunto. Não é um documento burocrático: é a evidência de que os professores se entenderam sobre o que vai acontecer e quando.
      </p>

      <p>
        Ele cumpre três funções: dar ao aluno visibilidade sobre o semestre inteiro desde o primeiro dia; criar um compromisso público entre os professores; e funcionar como memória coletiva das decisões tomadas.
      </p>

      <IntegratedTimeline />

      <p className="quadro-ref-label">Tabela de referência completa:</p>

      <div className="quadro-container">
        <table>
          <caption style={{ display: "none" }}>Quadro 2 - Cronograma</caption>
          <thead>
            <tr>
              <th>Semana</th>
              <th>Etapa</th>
              <th>Proj. Interiores</th>
              <th>Informática</th>
              <th>Maquetes</th>
              <th>Entrega ao aluno</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Briefing</td>
              <td>Leitura do espaço, definição do cliente</td>
              <td>—</td>
              <td>—</td>
              <td>Ficha de briefing</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Conceito</td>
              <td>Partido e conceito</td>
              <td>Planta baixa no software</td>
              <td>—</td>
              <td>Prancha de conceito</td>
            </tr>
            <tr>
              <td>6</td>
              <td>Est. Preliminar</td>
              <td>Planta, cortes, elevações</td>
              <td>Modelagem 3D iniciada</td>
              <td>Maquete de estudo</td>
              <td>Prancha preliminar</td>
            </tr>
            <tr>
              <td>10</td>
              <td>Ant. Projeto</td>
              <td>Projeto arquitetônico</td>
              <td>Renderização parcial</td>
              <td>Maquete desenvolvida</td>
              <td>Pré-banca</td>
            </tr>
            <tr>
              <td>16–18</td>
              <td>Banca Final</td>
              <td>Projeto executivo completo</td>
              <td>Imagens fotorrealistas</td>
              <td>Maquete final</td>
              <td>Apresentação pública</td>
            </tr>
          </tbody>
        </table>
        <p className="quadro-caption">Fonte: Elaborado pela autora.</p>
      </div>

      <h3>1.4.4 A socialização dos planos de ensino</h3>

      <p>
        Um dos achados do grupo focal que mais me marcou foi a descrição do momento em que o grupo parou de ler ementas individualmente e passou a ler os planos de ensino de todas as disciplinas juntos. Esse momento foi chamado de "virada". Antes, cada professor conhecia bem o que era esperado da sua disciplina e pouco do que acontecia nas demais. Depois, as sobreposições de conteúdo ficaram visíveis, e os buracos também.
      </p>

      <p>
        O primeiro passo para quem quer criar esse hábito é simples: cada professor compartilha seus objetivos de aprendizagem e suas principais entregas do semestre com os colegas das disciplinas envolvidas no projeto. Sem o plano de ensino completo. Só o essencial: o que espero que o aluno saiba fazer ao final, e o que ele vai produzir para mostrar isso.
      </p>

      <h3>1.4.5 O que ameaça o planejamento coletivo</h3>

      <p>
        Os dados identificam dois limites recorrentes.
      </p>

      <p>
        O primeiro é o tempo. O planejamento coletivo exige horas de trabalho conjunto antes do semestre começar. Quando não há tempo institucionalizado para isso, o planejamento acontece nas margens, nos corredores, nos aplicativos, entre uma aula e outra. Funciona para quem está comprometido. Não funciona como política de curso.
      </p>

      <p>
        O segundo é a entrada de professores novos sem processo de integração. O professor entra sem saber o que foi decidido antes, sem entender o papel da sua disciplina no projeto, sem ter participado das negociações.
      </p>
    </>
  );
}
