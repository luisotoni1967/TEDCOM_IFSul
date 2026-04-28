import ManagerCards from "@/components/assets/ManagerCards";

export default function Section06() {
  return (
    <>
      <p>
        Esta seção identifica as condições institucionais que tornam a colaboração docente possível, descreve sinais de enfraquecimento do ecossistema colaborativo e apresenta ações concretas de gestão para criar ou preservar essas condições.
      </p>

      <h3>1.7.1 O argumento central desta seção</h3>

      <p>
        Esta é a seção mais importante do guia para quem ocupa posição de gestão. Ela trata de algo que as seções anteriores pressupõem mas não explicitam: a colaboração docente, como mostram os dados, configura-se como uma propriedade emergente de condições que não são criadas pelos professores individualmente. Elas são produzidas, ou destruídas, por decisões institucionais.
      </p>

      <p>
        O ecossistema colaborativo do Curso de Design de Interiores do IFSul não surgiu porque os professores eram colaborativos por natureza. Ele foi cultivado, ao longo de décadas, por pessoas que tinham consciência do que estavam construindo.
      </p>

      <h3>1.7.2 O espaço físico como condição, não como detalhe</h3>

      <p>
        O elemento do ecossistema mais citado em todo o corpus desta pesquisa não é uma metodologia, uma ferramenta ou um modelo de gestão. É a sala da Coordenadoria de Design, com mesa de reunião, computadores, copa com geladeira e microondas.
      </p>

      <p>
        Um dos entrevistados formula o paradoxo com precisão: "nosso maior problema ao mesmo tempo é a nossa maior virtude." O espaço é insuficiente, professores reclamam da aglomeração. Mas é exatamente a insuficiência que produz o encontro: quando todo mundo divide o mesmo espaço, a conversa informal acontece sem precisar ser convocada.
      </p>

      <h3>1.7.3 A presença como condição estrutural</h3>

      <p>
        A carga horária presencial criava as condições para os encontros informais que alimentavam a colaboração. A pandemia de 2020 e a não retomada do controle de ponto nos anos seguintes aparecem nos dados como ponto de inflexão. Antes, a presença física obrigatória criava condições para esses encontros. Depois, a colaboração passou a depender inteiramente da disposição individual.
      </p>

      <p>
        Isso não é um argumento contra o trabalho remoto. É um dado sobre o que acontece com a colaboração quando ela perde sua âncora estrutural e passa a depender exclusivamente da vontade de quem já estava comprometido.
      </p>

      <h3>1.7.4 A memória institucional como condição invisível</h3>

      <p>
        A formulação mais precisa de todo o corpus vem do grupo focal: "sem memória, tudo desmemoriado. Chega lá, vai fazendo o que dá."
      </p>

      <p>
        Um professor novo que entra na Escola de Design hoje sabe que há reunião semanal, que existe o projeto integrador. Mas provavelmente não sabe por que o projeto integrador existe, como foi construído, quais decisões foram tomadas em 2012 e o que elas significaram. A memória institucional não é nostalgia. É a capacidade de um grupo de saber de onde vem o que faz, e por que funciona.
      </p>

      <div className="note-block">
        <p>Para preservar a memória institucional: registre as decisões tomadas nas reuniões, não apenas as deliberações formais, mas os raciocínios que as sustentaram. Integre professores novos ao histórico do curso antes de integrá-los à dinâmica atual.</p>
      </div>

      <h3>1.7.5 O suporte pedagógico que fortalece sem substituir</h3>

      <p>
        Um dos achados mais específicos do grupo focal é a descrição do papel da pedagoga da Escola de Design entre 2001 e 2020. Ela "não chegou impondo metodologia, ela viu o que a gente fazia e tentou entender e conseguiu contribuir, não mudar o que a gente fazia."
      </p>

      <p>
        Essa distinção, entre suporte que fortalece e suporte que substitui, é relevante para qualquer pessoa em posição de apoio pedagógico. Quando o suporte chega como avaliação do que o grupo está fazendo errado, gera resistência. Quando chega como parceria para qualificar o que o grupo já faz, gera confiança.
      </p>

      <h3>1.7.6 Síntese para gestores</h3>

      <ManagerCards />

      <p className="quadro-ref-label">Tabela de referência completa:</p>

      <div className="quadro-container">
        <table>
          <caption style={{ display: "none" }}>Quadro 3 - Síntese para gestores</caption>
          <thead>
            <tr>
              <th>Condição</th>
              <th>O que significa na prática</th>
              <th>O que acontece sem ela</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Espaço físico compartilhado</strong></td>
              <td>Professores dividem o mesmo ambiente de trabalho</td>
              <td>A colaboração informal desaparece; só existe o que for convocado formalmente</td>
            </tr>
            <tr>
              <td><strong>Tempo institucionalizado</strong></td>
              <td>Reunião semanal com pauta, presença esperada e decisões registradas</td>
              <td>O planejamento coletivo vira esforço individual de quem está disposto</td>
            </tr>
            <tr>
              <td><strong>Integração de professores novos</strong></td>
              <td>Processo formal de apresentação ao histórico e à cultura do curso</td>
              <td>Cada novo professor recomeça do zero; o grupo perde o que levou anos para construir</td>
            </tr>
            <tr>
              <td><strong>Registro das decisões coletivas</strong></td>
              <td>Memória de processo: por que se decidiu isso, o que se tentou antes</td>
              <td>O grupo repete erros já superados e perde conquistas consolidadas</td>
            </tr>
            <tr>
              <td><strong>Reconhecimento formal da colaboração</strong></td>
              <td>Participação em bancas e codocência integram a carga horária docente</td>
              <td>A colaboração depende da boa vontade, e boa vontade não é política de curso</td>
            </tr>
            <tr>
              <td><strong>Suporte pedagógico que parte do que o grupo faz</strong></td>
              <td>Apoio que qualifica sem substituir</td>
              <td>Gera resistência; o grupo fecha as portas para a contribuição externa</td>
            </tr>
          </tbody>
        </table>
        <p className="quadro-caption">Fonte: Elaborado pela autora.</p>
      </div>
    </>
  );
}
