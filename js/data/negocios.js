// Conteudo completo de Negocios (Prof. Rafael Jacomossi - Aulas 1, 2 e 3)

export const negociosSubject = {
  id: 'negocios',
  name: 'Negócios',
  subtitle: 'Terceiro Setor, Negócios Sociais (Yunus) & Economia da Inovação',
  professor: 'Prof. Rafael Jacomossi',
  weeks: 'Aulas 1, 2 e 3',
  color: '#f59e0b',
  icon: 'briefcase',
  overview: 'Como o projeto se sustenta no mundo real: 1º/2º/3º Setores e setor 2.5, teorias econômicas das OSCs, capacitismo e Plano Nacional de TA, modelo Yunus e suas críticas, ciclos econômicos, destruição criativa (Schumpeter), Curva de Rogers e Abismo de Moore.',
  lessons: [
    // =========================================================================
    // AULA 1: Terceiro Setor
    // =========================================================================
    {
      id: 'neg-01-terceiro',
      week: 'Aula 1',
      title: 'Terceiro Setor, Teorias Econômicas, Marco Legal e Matriz de Origens Sociais',
      summary: 'Meios públicos/privados × fins, PIB (4,27%, R$ 220,1 bi), 5 critérios de Salamon & Anheier, 4 teorias econômicas, 7 marcos legais e 5 tensões críticas.',
      estimatedMinutes: 30,
      labId: 'negocios-rogers',
      materials: [
        { type: 'pdf', title: 'Slides Aula 1 — Reflexões sobre o Terceiro Setor', path: 'Negócios/Aula 01 - Reflexoes_Terceiro_Setor.pptx.pdf' },
        { type: 'pdf', title: 'Atividade de Sala — Canvas Do Protótipo ao Impacto', path: 'Negócios/Aula 01 - Atividade de sala.pdf' }
      ],
      sections: [
        {
          id: 'setores-teorias-oscs',
          title: '1. Os 3 Setores, Critérios das OSCs e 4 Teorias Econômicas',
          blocks: [
            {
              type: 'text',
              html: `<p>Rubem César Fernandes (1994) define o <strong>3º Setor</strong> como <strong>"Privado, porém público"</strong>: meios privados para fins públicos (ex.: o próprio Inteli, fundado com doação de R$ 200 mi em 2021). Ele convive com o <strong>1º Setor</strong> (Estado: meios e fins públicos — ex.: FMUSP, SUS), o <strong>2º Setor</strong> (Mercado: meios e fins privados) e zonas híbridas como o <strong>"Setor 2.5"</strong> (negócios de impacto entre Mercado e OSC) e parcerias <strong>MROSC</strong> (Estado + OSC).</p>
              <p><strong>No Brasil (Mapa das OSCs / Ipea):</strong> <strong>4,27% do PIB (R$ 220,1 bilhões)</strong> e <strong>4,7 milhões de empregos</strong> (~897 mil OSCs em 2024; 90% têm até 2 empregados, enquanto 10% — hospitais/escolas — concentram 40% dos empregos). <em>Fica fora do PIB:</em> trabalho voluntário não remunerado, coesão/autonomia social e gasto público evitado no futuro.</p>`
            },
            {
              type: 'table',
              headers: ['4 Teorias Econômicas do 3º Setor', 'Explicação Central'],
              rows: [
                ['<strong>1. Falha de Mercado</strong>', 'Bens públicos e problema do carona (<em>free-rider</em>): o mercado produz menos que o ótimo social.'],
                ['<strong>2. Falha de Governo (Weisbrod, 1975)</strong>', 'O Estado atende o <strong>eleitor mediano</strong>; demandas minoritárias ou muito específicas ficam descobertas.'],
                ['<strong>3. Falha Contratual (Hansmann, 1980)</strong>', '<strong>Assimetria de informação</strong>: quando o usuário não consegue fiscalizar a qualidade (ex.: cuidado médico/idosos), a restrição de não distribuir lucros (<em>non-distribution constraint</em>) gera confiança.'],
                ['<strong>4. Interdependência (Salamon, 1987)</strong>', 'OSCs sofrem de escassez/amadorismo; por isso o Estado e o 3º Setor cooperam em parceria.']
              ]
            },
            {
              type: 'callout',
              variant: 'memorize',
              title: '5 Critérios Estruturais (Salamon & Anheier), Origens Sociais e 5 Tensões',
              html: `<ul>
                <li><strong>5 Critérios de uma OSC:</strong> (1) Organizada; (2) Privada; (3) Sem lucro distribuído; (4) Autogovernada; (5) Voluntária.</li>
                <li><strong>Marco legal (7 passos):</strong> CF/1988 (imunidade tributária) → Lei 9.637/98 (OS) → Lei 9.790/99 (OSCIP) → <strong>Lei 13.019/14 (MROSC)</strong> → <strong>Lei 13.146/15 (LBI — define TA)</strong> → Lei 13.800/19 (Endowments) → LC 187/21 (CEBAS).</li>
                <li><strong>Matriz Origens Sociais 2×2 (Gasto Estatal × Tamanho 3º Setor):</strong> Alto/Pequeno = <em>Social-democrata</em> (Suécia); Alto/Grande = <em>Corporativista</em> (Alemanha); Baixo/Pequeno = <em>Estatista</em> (Japão); Baixo/Grande = <em>Liberal</em> (EUA, Reino Unido).</li>
                <li><strong>5 Tensões Críticas:</strong> Dependência (captura pelo Estado), Accountability, Mercantilização, Desigualdade territorial e Mensuração difícil de impacto.</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-neg-1-1',
              prompt: 'Uma família busca um dispositivo ou clínica de reabilitação para um familiar com déficit cognitivo que não consegue avaliar sozinho a qualidade técnica do serviço. Qual teoria econômica explica por que uma OSC sem distribuição de lucros tende a inspirar mais confiança que uma empresa com fins lucrativos nesse caso?',
              options: [
                'Falha de Governo (Weisbrod — eleitor mediano).',
                'Falha Contratual (Hansmann, 1980 — assimetria de informação + restrição à distribuição de lucros).',
                'Matriz Social-democrata.',
                'Problema do free-rider puro.'
              ],
              correct: 1,
              optionNotes: [
                'Weisbrod explica demandas minoritárias não atendidas pelo Estado.',
                'Exato! Quando há assimetria de informação e vulnerabilidade para auditar o serviço, não poder distribuir lucro reduz o incentivo a cortar qualidade por lucro.',
                'Origens Sociais compara regimes nacionais.',
                'Free-rider explica bens públicos não excludentes.'
              ],
              explanation: 'Na Falha Contratual de Hansmann (1980), a assimetria de informação torna o usuário vulnerável; a proibição de distribuir lucros (non-distribution constraint) sinaliza que excedentes vão para o serviço.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-n1-1', front: 'Como Rubem César Fernandes (1994) sintetiza o Terceiro Setor?', back: '"Privado, porém público": organizações com meios privados atuando para finalidades públicas.' },
        { id: 'fc-n1-2', front: 'Quais são os 5 critérios estrutural-operacionais de uma OSC (Salamon & Anheier)?', back: '1) Organizada; 2) Privada; 3) Sem lucro distribuído; 4) Autogovernada; 5) Voluntária.' },
        { id: 'fc-n1-3', front: 'Diferencie Falha de Governo (Weisbrod) de Falha Contratual (Hansmann).', back: 'Weisbrod: Estado atende o eleitor mediano e deixa minorias sem atendimento. Hansmann: assimetria de informação faz o público confiar mais em quem não distribui lucros.' },
        { id: 'fc-n1-4', front: 'Quais os 4 modelos na Matriz 2×2 das Origens Sociais (Salamon & Anheier, 1998)?', back: 'Alto Estado/Pequeno 3ºS: Social-democrata; Alto/Grande: Corporativista; Baixo/Pequeno: Estatista; Baixo/Grande: Liberal.' }
      ],
      questions: [
        {
          id: 'q-neg-1-1',
          prompt: 'Transferências federais para OSCs oscilaram de R$ 18,0 bi para R$ 6,8 bi e depois R$ 9,6 bi (Ipea 2025). Esse dado ilustra diretamente qual risco/tensão do Terceiro Setor?',
          options: [
            'Dependência de fonte única de financiamento estatal expondo a missão a ciclos fiscais e captura de agenda.',
            'Excesso de lucros distribuídos aos diretores.',
            'Ausência de marco legal no Brasil.',
            'Falha de mercado no setor automotivo.'
          ],
          correct: 0,
          optionNotes: [
            'Exato! Depender apenas de repasses públicos cria vulnerabilidade fiscal e risco de dependência.',
            'OSCs não distribuem lucros.',
            'O Brasil possui amplo marco legal (CF/88, OS, OSCIP, MROSC, Endowments, CEBAS).',
            'O dado trata das transferências às OSCs.'
          ],
          explanation: 'A queda abrupta de R$ 18 bi para R$ 6,8 bi comprova o risco de depender de uma única fonte estatal (tensão de Dependência).'
        }
      ]
    },

    // =========================================================================
    // AULA 2: Negócios Sociais, Capacitismo e Yunus
    // =========================================================================
    {
      id: 'neg-02-sociais',
      week: 'Aula 2',
      title: 'Negócios Sociais, Anticapacitismo, PNTA e Modelo Yunus',
      summary: 'Dados IBGE 2022, 4 dimensões do capacitismo, 4 riscos capacitistas da TA, DU × TA × Adaptação Razoável, 5 eixos do PNTA, Yunus Tipo I vs. Tipo II e críticas.',
      estimatedMinutes: 30,
      labId: 'negocios-rogers',
      materials: [
        { type: 'pdf', title: 'Slides Aula 2 — Negócios Sociais e Capacitismo', path: 'Negócios/Aula-02_Negocios_Sociais.pptx.pdf' },
        { type: 'pdf', title: 'Atividade Aula 2 — Auditoria Anticapacitista', path: 'Negócios/aula-02-atividade-negocios-sociais.pdf' }
      ],
      sections: [
        {
          id: 'capacitismo-pnta',
          title: '1. Capacitismo, Economia da TA e Plano Nacional (PNTA)',
          blocks: [
            {
              type: 'text',
              html: `<p>No Brasil (IBGE Censo/PNAD 2022), há <strong>14,4 milhões de PcDs (7,3%)</strong> com desigualdade severa: renda média <strong>R$ 1.860 vs. R$ 2.690</strong> e ocupação 26,6% vs. 60,7%. O <strong>capacitismo</strong> (tomar o corpo "padrão" como régua) manifesta-se em 4 dimensões: <strong>Estrutural</strong> (escadas, sites sem alt text), <strong>Atitudinal</strong> (infantilização, falar com o acompanhante), <strong>Linguístico</strong> ("deu uma de cego") e <strong>Tecnológico</strong> (produto só para "usuário médio").</p>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: '4 Riscos Capacitistas dentro da Própria Tecnologia Assistiva ("Nada sobre nós sem nós")',
              html: `<ol>
                <li><strong>Consertar a pessoa</strong> (normalizar em vez de ampliar o que ela deseja fazer);</li>
                <li><strong>Paternalismo</strong> (decidir rotina/metas sem ela);</li>
                <li><strong>Vigilância</strong> (apoio que vira monitoramento contínuo expondo falhas ao cuidador — critério direto da Auditoria de Controle do nosso projeto!);</li>
                <li><strong>Estigma</strong> (dispositivo "com cara de hospital" que vai para a gaveta!).</li>
              </ol>
              <p><strong>Economia da TA:</strong> quando embutida em produto de massa (leitor de tela nativo no celular), dilui custo e evita estigma; quando especializada (mercado fragmentado de déficit cognitivo), tem baixa escala e exige Estado, filantropia ou negócio social. O <strong>PNTA (Decreto 10.645/2021)</strong> atua em <strong>5 eixos</strong>: P&amp;D/inovação, Capacitação, Cadeia produtiva, Regulação/registro e Acesso (SUS/SUAS/isenções).</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-neg-2-1',
              prompt: 'Se o dispositivo de rotinas enviar automaticamente ao cuidador um relatório de cada erro ou atraso do paciente sem que o paciente possa pausar ou recusar o envio, qual risco capacitista interno à TA ele está cometendo?',
              options: [
                'Capacitismo linguístico apenas.',
                'Vigilância e paternalismo (violando a autonomia do paciente sob o pretexto de cuidado).',
                'Excesso de escala econômica da TA embutida.',
                'Violação do modelo Médico.'
              ],
              correct: 1,
              optionNotes: [
                'Linguístico trata de expressões preconceituosas na fala/texto.',
                'Exato! Os slides e a Auditoria Anticapacitista (Atividade 2) destacam exatamente Vigilância e Paternalismo como riscos a mitigar no controle da rotina.',
                'O problema aqui é ético/autonomia, não de escala.',
                'O modelo Médico tende a ser paternalista; quem se opõe é o modelo Social.'
              ],
              explanation: 'A Auditoria Anticapacitista exige definir quem controla a rotina e o que o paciente pode desligar/recusar para evitar paternalismo e vigilância.'
            }
          ]
        },
        {
          id: 'yunus-tipo1-tipo2',
          title: '2. Espectro Organizacional, Regras de Yunus (Tipo I vs. II) e Críticas',
          blocks: [
            {
              type: 'table',
              headers: ['Modelo no Espectro', 'Distribuição de Lucro / Retorno', 'Exemplo'],
              rows: [
                ['<strong>ONG Tradicional</strong>', 'Vive de doações; não distribui resultado.', 'OSCs filantrópicas clássicas'],
                ['<strong>Negócio Social Tipo I (Yunus)</strong>', 'Cobre custos vendendo; investidor recupera <strong>apenas capital nominal</strong> (credor filantrópico); <strong>todo lucro é reinvestido</strong>.', '<strong>Grameen Danone</strong> (iogurte fortificado)'],
                ['<strong>Negócio Social Tipo II (Yunus)</strong>', 'Pode distribuir lucro, mas a empresa pertence às <strong>próprias pessoas de baixa renda</strong>.', '<strong>Grameen Bank</strong> e cooperativas'],
                ['<strong>Negócio de Impacto (Setor 2.5)</strong>', 'Busca lucro <strong>e</strong> impacto socioambiental; pode pagar dividendos.', 'Startups de impacto com investidores'],
                ['<strong>Empresa Tradicional</strong>', 'Maximiza lucro; impacto eventual como estratégia.', 'Corporações tradicionais']
              ]
            },
            {
              type: 'text',
              html: `<p>A <strong>Yunus Social Business (YSB)</strong> opera em 3 etapas: <strong>Acelera</strong> (~3 meses) → <strong>Empresta</strong> (juros abaixo do mercado, até 25% participação minoritária) → <strong>Recicla</strong> (pagamento financia o próximo). <strong>4 Críticas (Pires et al., 2019):</strong> (1) lógica paliativa sem mudar estruturas; (2) tensão social × econômico quando o caixa aperta; (3) contradição (YSB capta doações, mas só empresta); (4) transparência limitada na mensuração de impacto.</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-neg-2-2',
              prompt: 'Um investidor coloca R$ 500 mil em um Negócio Social Tipo I (modelo Yunus). Após 5 anos de operação lucrativa, quanto ele pode retirar de retorno financeiro?',
              options: [
                'R$ 500 mil + dividendos proporcionais ao lucro anual.',
                'Apenas os R$ 500 mil nominais investidos; todo o lucro excedente deve ser reinvestido no negócio social.',
                'Zero (R$ 0), pois não há diferença entre credor filantrópico e doador tradicional.',
                'Qualquer valor acima da taxa Selic de 13,75%.'
              ],
              correct: 1,
              optionNotes: [
                'Dividendos são permitidos em Negócios de Impacto ou no Tipo II (se donos forem a própria população de baixa renda), nunca ao investidor no Tipo I.',
                'Exato! Diferença crucial: doador não recebe nada de volta; credor filantrópico (Tipo I) recebe apenas o capital nominal.',
                'No modelo Yunus Tipo I, o capital inicial retorna nominalmente para poder ser reciclado.',
                'Yunus exclui remuneração de juros/lucro ao investidor no Tipo I.'
              ],
              explanation: 'No Negócio Social Tipo I de Yunus, o investidor é um credor filantrópico: recupera apenas o valor nominal aportado e todo lucro excedente fica retido na missão.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-n2-1', front: 'Distinga Desenho Universal, Tecnologia Assistiva e Adaptação Razoável (Decreto 10.645/21).', back: 'DU: pensado para todos desde o início. TA: recurso para necessidade funcional específica (ex.: leitor de tela, dispositivo de rotina). Adaptação Razoável: ajuste caso a caso sem ônus desproporcional.' },
        { id: 'fc-n2-2', front: 'Quais são as 4 dimensões do capacitismo?', back: 'Estrutural (barreiras físicas/digitais), Atitudinal (piedade/infantilização), Linguístico (expressões pejorativas) e Tecnológico (treino/design só para corpo padrão).' },
        { id: 'fc-n2-3', front: 'Qual a diferença entre Negócio Social Tipo I e Tipo II em Yunus?', back: 'Tipo I: nenhum investidor recebe dividendos (todo lucro reinvestido; ex.: Grameen Danone). Tipo II: lucros podem ser distribuídos porque os donos são as próprias pessoas de baixa renda (ex.: Grameen Bank).' },
        { id: 'fc-n2-4', front: 'Cite as 4 críticas de Pires et al. (2019) ao modelo Yunus.', back: '1) Lógica paliativa; 2) Tensão Social × Econômico no caixa apertado; 3) Contradição da YSB viver de doações mas só emprestar; 4) Falta de transparência na mensuração.' }
      ],
      questions: [
        {
          id: 'q-neg-2-1',
          prompt: 'Por que TAs especializadas (como um dispositivo físico para dificuldades cognitivas) enfrentam grande barreira de mercado comparadas a TAs embutidas (como o VoiceOver no iPhone)?',
          options: [
            'Porque TAs especializadas pertencem a um mercado pequeno e fragmentado, sem escala para diluir custos, gerando preço alto e reposição difícil.',
            'Porque TAs embutidas nunca podem usar software commodity.',
            'Porque o PNTA proíbe a venda de TAs especializadas.',
            'Porque 100% da população brasileira precisa de TAs cognitivas.'
          ],
          correct: 0,
          optionNotes: [
            'Exato! Sem escala de massa, o custo unitário dispara — exigindo compras públicas/SUS, filantropia ou modelos de negócio social.',
            'TA embutida está justamente dentro de dispositivos commodity.',
            'O PNTA incentiva produção nacional e compras públicas.',
            'Dados do IBGE mostram 7,3% com deficiência no Brasil.'
          ],
          explanation: 'A Economia da TA explica que recursos embutidos em produtos de massa diluem o custo em milhões de unidades, enquanto dispositivos especializados sofrem com baixa escala.'
        }
      ]
    },

    // =========================================================================
    // AULA 3: Economia da Inovação
    // =========================================================================
    {
      id: 'neg-03-inovacao',
      week: 'Aula 3',
      title: 'Economia da Inovação: Ciclos, Schumpeter, Rogers e Abismo de Moore',
      summary: 'Safe Guide, 4 fases do ciclo, choque externo vs. risco endógeno, ondas longas, Destruição Criativa, Curva de Rogers (5 atributos) e Abismo de Moore.',
      estimatedMinutes: 30,
      labId: 'negocios-rogers',
      materials: [
        { type: 'pdf', title: 'Slides Aula 3 — Economia da Inovação', path: 'Negócios/Aula_Economia_da_Inovacao.pptx.pdf' },
        { type: 'pdf', title: 'Atividade 2 — Canvas Leitura Crítica (Safe Guide)', path: 'Negócios/Atividade-Inovação-2-Canvas.pdf' },
        { type: 'pdf', title: 'Atividade 3 — Canvas Atravessando o Abismo', path: 'Negócios/Atividade-Inovação-3-Canvas_Atravessando_o_Abismo.atividade3.pdf' }
      ],
      sections: [
        {
          id: 'ciclos-schumpeter',
          title: '1. Ciclos Econômicos e Destruição Criativa (Schumpeter)',
          blocks: [
            {
              type: 'text',
              html: `<p>A aula abre com o caso <strong>Safe Guide</strong> (colar ultrassônico com ESP8266): testado apenas pelos autores, sem usuários reais, métricas ou preço → <em>"Um bom protótipo não é um bom produto"</em>. Macroeconomia: o ciclo econômico passa por <strong>Expansão → Pico → Recessão → Vale</strong>. <strong>Choque externo</strong> (pandemia, guerra) exige caixa/adaptação; <strong>risco endógeno</strong> (inflação, bolhas) acumula-se dentro do ciclo e pode ser monitorado. No Brasil, P&amp;D é <strong>pró-cíclico</strong> (~1,1–1,3% do PIB) e juros altos (Selic <strong>13,75% a.a.</strong>) encarecem o investimento em inovação.</p>
              <p><strong>Adam Smith (1776)</strong> destacou a divisão do trabalho (inovação de processo); <strong>Schumpeter (1911/1942)</strong> mostrou que o motor do capitalismo é a <strong>Destruição Criativa</strong> por meio de <strong>5 novas combinações</strong>: novo produto, novo método, novo mercado, novos insumos, nova organização. <em>Empreendedor ≠ inventor</em>: o empreendedor transforma a ideia em negócio, obtém <strong>lucro extraordinário temporário</strong>, atrai imitadores e o lucro se dilui — reiniciando o ciclo. Tipos: <strong>Incremental</strong>, <strong>Radical</strong> e <strong>Disruptiva (Christensen)</strong>.</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-neg-3-1',
              prompt: 'Segundo a sequência da Destruição Criativa de Schumpeter nos slides, o que acontece logo após o empreendedor lançar uma nova combinação bem-sucedida?',
              options: [
                'O mercado entra em monopólio eterno sem concorrentes.',
                'Ele obtém lucro extraordinário temporário → imitadores copiam e entram → o lucro se dilui e vira padrão, incentivando a próxima inovação.',
                'Os juros caem a zero imediatamente.',
                'Apenas o Estado pode copiar a tecnologia.'
              ],
              correct: 1,
              optionNotes: [
                'O monopólio schumpeteriano é temporário, erodido pela imitação.',
                'Exato! 1) Inovação → 2) Lucro extraordinário → 3) Imitadores → 4) Lucro se dilui.',
                'Taxa de juros segue política monetária e ciclo.',
                'Concorrentes privados imitam e competem.'
              ],
              explanation: 'A dinâmica schumpeteriana gera lucro extraordinário temporário até que imitadores entrem, comprimam margens e obriguem novas inovações.'
            }
          ]
        },
        {
          id: 'rogers-abismo-moore',
          title: '2. Curva de Adoção de Rogers (1962) e o Abismo de Moore (1991)',
          blocks: [
            {
              type: 'callout',
              variant: 'memorize',
              title: 'Os 5 Grupos de Rogers e os 5 Atributos que Explicam 49%–87% da Adoção',
              html: `<p><strong>Distribuição na Curva de Rogers:</strong> <strong>Inovadores (2,5%)</strong> → <strong>Adotantes iniciais (13,5%)</strong> → <em>[ABISMO DE MOORE]</em> → <strong>Maioria inicial (34%)</strong> → <strong>Maioria tardia (34%)</strong> → <strong>Retardatários (16%)</strong>.</p>
              <p><strong>5 Atributos da Adoção (Rogers):</strong> (1) <strong>Vantagem relativa</strong> (melhor que o atual?); (2) <strong>Compatibilidade</strong> (encaixa nos valores/rotina?); (3) <strong>Simplicidade</strong> (fácil de entender e usar?); (4) <strong>Testabilidade</strong> (dá para testar antes de comprometer?); (5) <strong>Observabilidade</strong> (resultados visíveis para os pares?).</p>
              <p><strong>O Abismo de Moore (1991):</strong> Visionários (Inovadores + Adotantes iniciais — como nosso piloto na FMUSP!) compram a <em>promessa</em> e toleram falhas; Pragmáticos (Maioria inicial) exigem <strong>solução completa (<em>whole product</em>: suporte, treino, integração, garantia)</strong> e só confiam na referência de outros pragmáticos. Para atravessar: escolher <strong>um nicho específico</strong>, entregar o produto inteiro e dominá-lo antes de expandir.</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-neg-3-2',
              prompt: 'Para levar o dispositivo de rotinas do piloto na FMUSP (adotantes iniciais) para clínicas de reabilitação e hospitais gerais (Maioria Inicial), qual erro estratégico leva à queda no Abismo de Moore?',
              options: [
                'Focar em um único nicho com suporte e treinamento completos.',
                'Achar que o piloto acadêmico bem-sucedido na FMUSP basta como referência para pragmáticos e tentar escalar sem produto inteiro (suporte, reposição, manual, integração).',
                'Melhorar a Simplicidade e Compatibilidade do dispositivo.',
                'Validar com terapeutas ocupacionais reais.'
              ],
              correct: 1,
              optionNotes: [
                'Focar em um nicho com produto inteiro é justamente a receita de Moore para atravessar o abismo!',
                'Exato! Visionários aceitam protótipos promissores; a maioria inicial pragmática não compra sem produto completo e referência de outros pragmáticos.',
                'Esses atributos aceleram a adoção.',
                'Validação com usuários reais evita o erro do Safe Guide.'
              ],
              explanation: 'Moore (1991) alerta que os primeiros clientes (visionários) não servem de referência para a maioria pragmática, que exige produto completo (suporte, treino, manutenção) em um nicho focado.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-n3-1', front: 'Diferença entre Choque Externo e Risco Endógeno nos ciclos econômicos (HBR 2021)?', back: 'Choque externo vem de fora e é imprevisível (pandemia, guerra) → exige caixa/adaptação. Risco endógeno nasce dentro do ciclo (inflação, bolhas, dívida) → permite monitorar e preparar antes.' },
        { id: 'fc-n3-2', front: 'Quais são as porcentagens dos 5 grupos na Curva de Adoção de Rogers?', back: 'Inovadores 2,5% | Adotantes iniciais 13,5% | Maioria inicial 34% | Maioria tardia 34% | Retardatários 16%.' },
        { id: 'fc-n3-3', front: 'Cite os 5 atributos da inovação segundo Rogers (que explicam 49%–87% da velocidade de adoção).', back: 'Vantagem relativa, Compatibilidade, Simplicidade, Testabilidade e Observabilidade.' },
        { id: 'fc-n3-4', front: 'O que é o Abismo de Moore (1991) e como atravessá-lo?', back: 'Separação entre visionários (compram promessa) e maioria inicial pragmática (exige solução completa). Atravessa-se escolhendo 1 nicho, entregando o "produto inteiro" e dominando-o antes de crescer.' }
      ],
      questions: [
        {
          id: 'q-neg-3-1',
          prompt: 'Comparando Inovação Incremental, Radical e Disruptiva (Christensen) apresentadas na Aula 3, o que caracteriza especificamente a Inovação Disruptiva?',
          options: [
            'Lança uma nova versão mais cara com bateria melhor para o mesmo cliente premium.',
            'Entra inicialmente mais simples e barata atendendo um público ignorado pelos líderes, e depois evolui até tomar o mercado principal (ex.: Nubank no início).',
            'Exige obrigatoriamente uma nova descoberta científica tipo vacina de mRNA.',
            'Ocorre apenas durante recessões.'
          ],
          correct: 1,
          optionNotes: [
            'Isso descreve inovação incremental.',
            'Correto! Definição clássica de Christensen nos slides.',
            'Isso descreve inovação radical.',
            'Pode ocorrer em qualquer fase do ciclo.'
          ],
          explanation: 'Inovação disruptiva começa mais simples e acessível na base (não-consumidores ou público ignorado) e sobe de mercado com o tempo.'
        }
      ]
    }
  ]
};
