// Conteudo completo de Design (Prof. Bruno Rodilha - Aulas 1 a 4 + Wobbrock ABD)

export const designSubject = {
  id: 'design',
  name: 'Design',
  subtitle: 'Acessibilidade, Ability-Based Design, Prototipação, Ergonomia & Usabilidade',
  professor: 'Prof. Bruno Rodilha',
  weeks: 'Aulas 1 a 4 + Artigo Base',
  color: '#ec4899',
  icon: 'palette',
  overview: 'Dos 4 modelos de deficiência e WCAG 2.2 (POUR) ao Ability-Based Design (Wobbrock), prototipação exploratória, antropometria/biomecânica/Lei de Fitts e testes de usabilidade moderados — aplicados diretamente ao dispositivo e à IDE da FOFITO/FMUSP.',
  lessons: [
    // =========================================================================
    // AULA 1: Acessibilidade, Desenho Universal e WCAG 2.2 (POUR)
    // =========================================================================
    {
      id: 'des-01-acess',
      week: 'Aula 1',
      title: 'Acessibilidade, Desenho Universal e WCAG 2.2 (POUR)',
      summary: 'Modelos Médico, Social, Biopsicossocial (CIF) e LBI; Acessibilidade vs. Inclusão vs. TA; Desenho Universal × Inclusivo × Acessível; Foco/Ativação e WCAG 2.2 (A/AA/AAA).',
      estimatedMinutes: 30,
      labId: 'design-fitts-pour',
      materials: [
        { type: 'pdf', title: 'Slides Aula 1 — Princípios da Acessibilidade e Desenho Universal', path: 'Design/[Aula 1] Princípios da acessibilidade e desenho universal.pdf' }
      ],
      sections: [
        {
          id: 'modelos-abordagens',
          title: '1. Modelos da Deficiência e Abordagens Projetuais',
          blocks: [
            {
              type: 'text',
              html: `<p>Os slides apresentam <strong>4 modelos/definições de deficiência</strong>: (1) <strong>Médico</strong> (atributo do corpo; foco em curar/normalizar); (2) <strong>Social</strong> (UPIAS 1976, Oliver — separa <em>impedimento</em> do corpo de <em>deficiência</em> produzida por barreiras); (3) <strong>Biopsicossocial</strong> (CIF/OMS 2001 — articula corpo, atividades, participação, ambiente e fatores pessoais); e (4) <strong>LBI art. 2º</strong> (impedimento de longo prazo em interação com barreiras). Além disso, limitações podem ser <strong>permanentes, temporárias ou situacionais</strong>.</p>`
            },
            {
              type: 'table',
              headers: ['Conceito / Abordagem', 'Pergunta Central & Foco', 'Como trata a diferença / Risco'],
              rows: [
                ['<strong>Acessibilidade</strong> (LBI art. 3º, I)', '"O produto pode ser usado?" (alcance com autonomia)', 'Ex.: alto contraste em telas.'],
                ['<strong>Inclusão</strong>', '"Quem pode participar?" (mais ampla que deficiência: língua, renda, cultura)', 'Ex.: intérprete de Libras.'],
                ['<strong>Tecnologia Assistiva (TA)</strong>', '"O que está entre a pessoa e o produto?" (CAT 2006 / LBI)', 'Ex.: leitor de tela, cadeira motorizada.'],
                ['<strong>Desenho Universal</strong> (Ronald Mace)', '"Funciona para o maior número sem adaptação?" | Foco: <strong>o produto</strong>', 'Absorve no projeto padrão. <em>Risco:</em> o "todos" apagar necessidades conflitantes.'],
                ['<strong>Design Inclusivo</strong>', '"Quem estamos excluindo, e como?" | Foco: <strong>o processo</strong>', 'Incorpora pela participação. <em>Risco:</em> justificar só quando beneficia a maioria.'],
                ['<strong>Design Acessível</strong>', '"O que esta pessoa consegue fazer?" | Foco: <strong>sistema adaptativo</strong>', 'Acomoda pela adaptação. <em>Risco:</em> esconder adaptações ou coletar dados demais.']
              ]
            },
            {
              type: 'text',
              html: `<p><strong>Princípios do Desenho Universal (Ronald Mace):</strong> (1) <strong>Uso equitativo</strong> (mesmo meio para todos, sem "site acessível paralelo"); (2) <strong>Uso simples e intuitivo</strong>; (3) <strong>Informação perceptível</strong> (avisos sonoros + visuais, independência de cor); <em>[nos slides pula o nº 4 "Uso flexível"]</em>; (5) <strong>Tolerância ao erro</strong> (undo, proteção em botões críticos); (6) <strong>Baixo esforço físico</strong> (maçaneta de alavanca, sem gestos longos); (7) <strong>Tamanho e espaço</strong> (alvos de toque adequados).</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-des-1-1',
              prompt: 'Criar um "site alternativo separado para PcDs" em vez de tornar o site principal acessível viola diretamente qual princípio do Desenho Universal?',
              options: [
                'Princípio 1 — Uso equitativo (mesmo meio de uso, evitando segregação/estigma).',
                'Princípio 6 — Baixo esforço físico.',
                'Princípio 7 — Tamanho e espaço.',
                'Nenhum, pois o Desenho Universal recomenda versões paralelas.'
              ],
              correct: 0,
              optionNotes: [
                'Exato! Uso equitativo exige meios idênticos quando possível (ou equivalentes sem segregar).',
                'Baixo esforço físico trata de fadiga e força.',
                'Tamanho e espaço trata de dimensões e alcance.',
                'O Desenho Universal condena criar versões segregadas.'
              ],
              explanation: 'O Princípio 1 (Uso equitativo) pede que todos usem o mesmo ambiente/produto sempre que possível, sem estigmatizar com versões "paralelas".'
            }
          ]
        },
        {
          id: 'interacao-wcag-pour',
          title: '2. Diversidade de Interação e WCAG 2.2 (Princípios POUR)',
          blocks: [
            {
              type: 'text',
              html: `<p>Para garantir <strong>independência do dispositivo de entrada</strong> (teclado colmeia, rastreamento ocular, acionadores com varredura, voz, toque), todo componente deve sustentar duas ações básicas: <strong>Foco</strong> (navegar e identificar o elemento ativo) e <strong>Ativação</strong> (disparar a ação por qualquer entrada). Na saída: visual, sonoro (NVDA/VoiceOver/TalkBack), tátil (linha braille/vibração) e Libras (VLibras/Hand Talk).</p>
              <p>A norma <strong>WCAG 2.2 (W3C, 2023)</strong> — obrigatória no Brasil pela <strong>LBI art. 63</strong> e traduzida na <strong>ABNT NBR 17225</strong> — organiza <strong>4 princípios (POUR), 13 diretrizes e 86 critérios</strong> em 3 níveis: <strong>A</strong> (básico: alt text, teclado, legenda), <strong>AA</strong> (padrão legal: contraste mínimo <strong>4.5:1</strong>, zoom <strong>200%</strong>, foco visível) e <strong>AAA</strong> (avançado: contraste <strong>7:1</strong>, Libras).</p>`
            },
            {
              type: 'table',
              headers: ['Princípio POUR', 'O que exige', 'Exemplo de violação da Atividade em Sala'],
              rows: [
                ['<strong>P — Perceptível</strong>', 'Informação perceptível por ao menos 1 sentido.', 'Texto com contraste < 4.5:1 ou informação só pela cor; imagem sem texto alternativo.'],
                ['<strong>O — Operável</strong>', 'Componentes e navegação operáveis por vários meios.', 'Botão não acessível via Tab/teclado ou sem tempo suficiente.'],
                ['<strong>U — Compreensível</strong>', 'Conteúdo e operação claros e previsíveis.', 'Placeholder que some ao digitar deixando o campo sem rótulo visível; erro de login sem dizer como corrigir.'],
                ['<strong>R — Robusto</strong>', 'Interpretado de forma confiável por leitores de tela e TAs.', 'Botão "Favoritar" cujo leitor de tela lê o mesmo texto antes e depois do clique (estado não exposto!).']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-des-1-2',
              prompt: 'Na atividade em sala de POUR, um botão "Favoritar" muda visualmente para um coração preenchido quando clicado, mas o leitor de tela continua anunciando apenas "Favoritar, botão" sem indicar se está marcado. Qual princípio POUR foi violado e qual o nível mínimo padrão de contraste exigido em leis (AA)?',
              options: [
                'Perceptível | contraste 7:1.',
                'Robusto (estado do componente não exposto para TAs) | contraste AA de 4.5:1.',
                'Operável | contraste 2:1.',
                'Compreensível | contraste 3:1.'
              ],
              correct: 1,
              optionNotes: [
                '7:1 é nível AAA.',
                'Exato! Nome, função e estado (Name, Role, Value) para tecnologias assistivas pertencem ao princípio Robusto; e o padrão legal AA exige contraste 4.5:1 e zoom 200%.',
                'O botão pode ser clicado/focado, mas não informa seu estado semanticamente.',
                'Contraste padrão AA é 4.5:1.'
              ],
              explanation: 'Robusto garante que TAs (como leitores de tela) leiam corretamente o estado atualizado do componente. Em WCAG 2.2 AA, o contraste de texto mínimo é 4.5:1.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-d1-1', front: 'Qual a diferença entre Modelo Médico e Modelo Social da deficiência?', back: 'Médico vê deficiência como atributo do corpo a ser curado/normalizado. Social (UPIAS/Oliver) distingue impedimento (do corpo) de deficiência (criada pelas barreiras do ambiente).' },
        { id: 'fc-d1-2', front: 'Quais são os 4 princípios POUR da WCAG 2.2 e quantos critérios ela possui?', back: 'Perceptível, Operável, Compreensível e Robusto — 4 princípios, 13 diretrizes e 86 critérios (níveis A, AA e AAA).' },
        { id: 'fc-d1-3', front: 'Quais os valores numéricos de WCAG 2.2 Nível AA vs. AAA para contraste e zoom?', back: 'Nível AA (padrão em leis/LBI): contraste mínimo 4.5:1, redimensionamento 200%, foco visível. Nível AAA: contraste 7:1, Libras.' },
        { id: 'fc-d1-4', front: 'O que significa Independência do Dispositivo de Entrada em UIs acessíveis?', back: 'Garantir duas ações básicas independentes de mouse/toque/voz/varredura: Foco (navegar/identificar) e Ativação (disparar ação).' }
      ],
      questions: [
        {
          id: 'q-des-1-1',
          prompt: 'Comparando Desenho Universal, Design Inclusivo e Design Acessível nos slides da Aula 1, qual associação de foco e risco está EXATA?',
          options: [
            'Desenho Universal foca no processo; Design Acessível foca no produto.',
            'Desenho Universal foca no produto ("todos sem adaptação", risco de apagar necessidades conflitantes); Design Inclusivo foca no processo ("quem excluímos?"); Design Acessível foca no sistema adaptativo ("o que esta pessoa consegue fazer?").',
            'Todos os três têm exatamente a mesma pergunta central e nenhum risco.',
            'Design Acessível proíbe qualquer tipo de adaptação personalizada.'
          ],
          correct: 1,
          optionNotes: [
            'Focos invertidos.',
            'Exato! Essa matriz comparativa diferencia as três abordagens de projeto.',
            'Cada abordagem tem foco, pergunta e risco distintos.',
            'Design Acessível justamente acomoda pela adaptação.'
          ],
          explanation: 'DU = foco no produto ("para todos"); Design Inclusivo = foco no processo participativo ("quem estamos excluindo?"); Design Acessível = foco nas habilidades/adaptações de grupos específicos.'
        }
      ]
    },

    // =========================================================================
    // AULA 1B: Wobbrock - Ability-Based Design
    // =========================================================================
    {
      id: 'des-01b-abd',
      week: 'Artigo Base (Wobbrock, 2011)',
      title: 'Ability-Based Design (Wobbrock et al., TACCESS 2011)',
      summary: 'De dis-ability para ability (design-for-one), Adaptivity vs. Adaptability, comparação com 8 abordagens (incl. SIIDs) e os 7 Princípios do ABD.',
      estimatedMinutes: 25,
      labId: 'design-fitts-pour',
      materials: [
        { type: 'pdf', title: 'Artigo — Ability-Based Design (Wobbrock et al., 2011)', path: 'Design/Wobbrock_AbilityBasedDesignConceptPrinciplesAndExamples_TACCESS2011.pdf' }
      ],
      sections: [
        {
          id: 'abd-conceito-7-principios',
          title: '1. Mudança de Paradigma e os 7 Princípios do Ability-Based Design',
          blocks: [
            {
              type: 'text',
              html: `<p><strong>Ability-Based Design (ABD)</strong> muda a pergunta de <em>"Qual deficiência a pessoa tem?"</em> ou <em>"O que todos conseguem fazer?"</em> para <strong>"O que esta pessoa consegue fazer (e em qual contexto)?"</strong> — um <em>design-for-one</em> que transfere o ônus da adaptação <strong>do usuário para o sistema</strong>.</p>
              <ul>
                <li><strong>Adaptivity (adaptatividade):</strong> o software se ajusta automaticamente ao comportamento do usuário (ex.: <em>Angle Mouse</em>, <em>SUPPLE</em>).</li>
                <li><strong>Adaptability (adaptabilidade):</strong> o software pode ser customizado pelo usuário, terapeuta ou cuidador (ex.: <em>WebAnywhere</em>).</li>
                <li><strong>Extra-Ordinary HCI (Newell) & Impedimentos Situacionais (SIIDs):</strong> derruba o mito do "usuário médio" — ruído, pouca luz, vibração/caminhada ou mãos ocupadas causam impedimentos equivalentes aos permanentes.</li>
              </ul>`
            },
            {
              type: 'table',
              headers: ['Categoria & Obrigatoriedade', 'Princípio do ABD (Wobbrock, 2011)', 'Significado'],
              rows: [
                ['<strong>Stance</strong> (OBRIGATÓRIO)', '<strong>1. Ability</strong> (Habilidade)', 'Focar no que a pessoa consegue fazer, não na deficiência.'],
                ['<strong>Stance</strong> (OBRIGATÓRIO)', '<strong>2. Accountability</strong> (Responsabilidade)', 'Se o desempenho cai, mudar o <strong>sistema</strong> — nunca exigir que o usuário mude.'],
                ['<strong>Interface</strong> (Recomendado)', '<strong>3. Adaptation</strong> (Adaptação)', 'Interfaces auto-adaptativas ou adaptáveis pelo usuário/terapeuta.'],
                ['<strong>Interface</strong> (Recomendado)', '<strong>4. Transparency</strong> (Transparência)', 'Dar consciência das adaptações e deixar inspecionar, reverter, testar (<em>preview</em>) e sobrescrever.'],
                ['<strong>System</strong> (Recomendado)', '<strong>5. Performance</strong> (Desempenho)', 'Monitorar, medir e modelar o desempenho real do usuário.'],
                ['<strong>System</strong> (Recomendado)', '<strong>6. Context</strong> (Contexto)', 'Sensoriar o contexto (luz, ruído, movimento) e antecipar seu efeito nas habilidades.'],
                ['<strong>System</strong> (Encorajado)', '<strong>7. Commodity</strong>', 'Usar hardware/software padrão de mercado (baixo custo, sem estigma — ex.: <em>Slide Rule</em> virou o <em>split-tap</em> do iOS VoiceOver!).']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-des-abd-1',
              prompt: 'Quais são os DOIS únicos princípios classificados como OBRIGATÓRIOS (Required — Stance) na Tabela 1 de Wobbrock (2011)?',
              options: [
                'Adaptation e Commodity.',
                'Ability (Habilidade) e Accountability (Responsabilidade).',
                'Performance e Context.',
                'Transparency e Universal Design.'
              ],
              correct: 1,
              optionNotes: [
                'Adaptation é Recomendado (Interface) e Commodity é Encorajado (System).',
                'Exato! Ability e Accountability definem a postura obrigatória do designer no ABD.',
                'Performance e Context são Recomendados (System).',
                'Transparency é Recomendado (Interface).'
              ],
              explanation: 'Na arquitetura do ABD, Ability e Accountability (categoria Stance) são obrigatórios; os demais 4 são recomendados e Commodity (7) é encorajado.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-d-abd-1', front: 'Diferença entre Adaptivity e Adaptability segundo Wobbrock (2011)?', back: 'Adaptivity: o sistema muda a si próprio automaticamente em resposta ao uso. Adaptability: o usuário, terapeuta ou cuidador customiza o sistema manualmente.' },
        { id: 'fc-d-abd-2', front: 'O que são SIIDs (Situationally Induced Impairments and Disabilities)?', back: 'Impedimentos situacionais (ruído, sol forte, pouca luz, caminhada, mãos ocupadas) que afetam qualquer pessoa como uma deficiência temporária.' },
        { id: 'fc-d-abd-3', front: 'Por que Wobbrock recomenda o Princípio 7 (Commodity)?', back: 'Hardware e software padrão (off-the-shelf) reduzem custo, manutenção, configuração e estigma social (evita abandono de TAs caríssimas).' }
      ],
      questions: [
        {
          id: 'q-des-abd-1',
          prompt: 'Em nosso projeto (FOFITO/FMUSP), o terapeuta ajusta na IDE o tempo limite de espera e o volume do alerta para cada paciente, e consegue visualizar uma prévia antes de gravar no dispositivo. Quais princípios do ABD (Wobbrock, 2011) estão diretamente aplicados?',
          options: [
            'Apenas Commodity e Context.',
            'Adaptation (adaptabilidade pelo terapeuta) e Transparency (pré-visualizar e inspecionar ajustes).',
            'Exclusivamente Accountability, proibindo customização manual.',
            'Modelo Médico, normalizando o paciente.'
          ],
          correct: 1,
          optionNotes: [
            'Não envolve sensoriamento automático de contexto nem hardware aqui.',
            'Exato! Customização pelo terapeuta é Adaptability (Princípio 3) e pré-visualizar/reverter é Transparency (Princípio 4).',
            'Accountability exige adaptar o sistema ao usuário, combinando muito bem com Adaptation.',
            'O ABD se opõe ao foco em deficiência do Modelo Médico.'
          ],
          explanation: 'Permitir ajuste sob medida (Adaptation) com previsão e controle claro das mudanças (Transparency) materializa os princípios de Interface do ABD.'
        }
      ]
    },

    // =========================================================================
    // AULA 2: Prototipação como Método Exploratório
    // =========================================================================
    {
      id: 'des-02-proto',
      week: 'Aula 2',
      title: 'Prototipação como Método Exploratório & Ideação Divergente',
      summary: '1 Problema = N Soluções, Duplo Diamante (Desenvolver), Brainwriting 6-3-5, Crazy 8, "E se...", os 4 Princípios da Prototipação e "Todo protótipo é um filtro".',
      estimatedMinutes: 20,
      labId: 'design-fitts-pour',
      materials: [
        { type: 'pdf', title: 'Slides Aula 2 — Prototipação como Método Exploratório', path: 'Design/[Aula 2] Prototipação como método exploratório.pptx.pdf' }
      ],
      sections: [
        {
          id: 'ideacao-4-principios',
          title: '1. Duplo Diamante, Ideação e os 4 Princípios da Prototipação',
          blocks: [
            {
              type: 'text',
              html: `<p>Partindo de <strong><code>1 PROBLEMA = N SOLUÇÕES</code></strong>, a aula situa a prototipação na abertura do segundo diamante do <strong>Duplo Diamante</strong> (<em>Descobrir → Definir → <strong>Desenvolver</strong> → Entregar</em>) com divergência propositiva usando 4 dinâmicas: <strong>Brainwriting individual</strong>, <strong>Brainwriting 6-3-5</strong> (6 pessoas, 3 ideias, 5 minutos rodando a folha), <strong>"E se…"</strong> (confronto constante) e <strong>Crazy 8</strong> (dobrar folha em 8 partes e desenhar 1 ideia por minuto em 8 minutos).</p>`
            },
            {
              type: 'callout',
              variant: 'memorize',
              title: 'Os 4 Princípios da Prototipação Exploratória & Tese Central',
              html: `<ol>
                <li><strong>Encontre a maneira mais rápida de experimentar:</strong> protótipos iniciais devem ser toscos, rápidos e certeiros.</li>
                <li><strong>Use materiais que acompanhem a velocidade do seu pensamento:</strong> não reinvente a roda, desmonte/combine coisas existentes (ex.: <em>Palmtop de madeira</em> dos anos 1990 com tela impressa).</li>
                <li><strong>Fazer é a melhor maneira de pensar:</strong> quebrar faz parte; documente sempre; protótipo é <em>instrumento de aprendizagem</em>, não produto final.</li>
                <li><strong>Divirta-se!</strong></li>
              </ol>
              <p><strong>Tese de fechamento:</strong> <em>"Todo protótipo é um filtro: define as possibilidades de futuro e apaga outras."</em></p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-des-2-1',
              prompt: 'Por que o slide final afirma que "Todo protótipo é um filtro: define as possibilidades de futuro e apaga outras"?',
              options: [
                'Porque o protótipo já é o código final de produção.',
                'Porque escolher o que materializar no protótipo (ex.: focar em botões e ignorar som) direciona o que será aprendido/validado e deixa outras dimensões de fora.',
                'Porque Crazy 8 só permite desenhar 1 solução.',
                'Porque protótipos em madeira não servem para testar interface.'
              ],
              correct: 1,
              optionNotes: [
                'Protótipo é instrumento de aprendizagem, não produto final.',
                'Exato! Cada protótipo filtra perguntas específicas; por isso prototipar rápido e barato permite testar vários futuros antes de travar o projeto.',
                'Crazy 8 gera 8 ideias em 8 minutos.',
                'O Palmtop de madeira com papel provou exatamente o contrário!'
              ],
              explanation: 'Protótipos sempre escolhem certas hipóteses para testar (filtram a realidade); prototipar de forma rápida e exploratória impede ficar preso cedo demais a um único filtro.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-d2-1', front: 'Como funciona a dinâmica Brainwriting 6-3-5?', back: '6 pessoas escrevem 3 ideias em 5 minutos na folha e passam para a pessoa seguinte construir em cima, repetindo rodadas antes de discutir todas.' },
        { id: 'fc-d2-2', front: 'Quais são os 4 princípios da prototipação exploratória da Aula 2?', back: '1) Maneira mais rápida de experimentar; 2) Materiais na velocidade do pensamento; 3) Fazer é a melhor maneira de pensar (documentar); 4) Divirta-se!' }
      ],
      questions: [
        {
          id: 'q-des-2-1',
          prompt: 'O exemplo do protótipo em madeira com tela impressa de Palmtop (anos 1990) ilustra qual princípio da Aula 2?',
          options: [
            'Só prototipar quando o PCB final estiver fabricado.',
            'Usar materiais baratos e rápidos (madeira + papel) que acompanham a velocidade do pensamento para testar ergonomia e interação antes de construir software/hardware real.',
            'Evitar documentar falhas durante a exploração.',
            'Aplicar testes somativos estatísticos em 500 usuários.'
          ],
          correct: 1,
          optionNotes: [
            'Oposto direto da prototipação exploratória.',
            'Correto! Madeira e papel permitiram testar porte no bolso e interação no dia a dia em horas.',
            'Os slides enfatizam: documente sempre.',
            'Protótipo exploratório inicial foca em aprendizado rápido.'
          ],
          explanation: 'O Palmtop de madeira materializou o Princípio 2 (materiais que acompanham a velocidade do pensamento) e Princípio 3 (fazer para aprender).'
        }
      ]
    },

    // =========================================================================
    // AULA 3: Fundamentos da Ergonomia & Lei de Fitts
    // =========================================================================
    {
      id: 'des-03-ergo',
      week: 'Aula 3',
      title: 'Ergonomia: Antropometria, Biomecânica, Lei de Fitts e Projeto CC08',
      summary: 'Desempenho + Bem-estar, percentis P5/P50/P95 ("projetar para a média não acomoda ninguém"), 3 padrões de carga, Lei de Fitts (armadilha de unidades!) e barreira sensorial/sequência.',
      estimatedMinutes: 30,
      labId: 'design-fitts-pour',
      materials: [
        { type: 'pdf', title: 'Slides Aula 3 — Fundamentos da Ergonomia', path: 'Design/[Aula 3] Fundamentos da Ergonomia.pdf' }
      ],
      sections: [
        {
          id: 'antropometria-biomecanica',
          title: '1. Ergonomia Sistêmica, Antropometria e Biomecânica',
          blocks: [
            {
              type: 'text',
              html: `<p><strong>Ergonomia</strong> estuda pessoa, tarefa e ambiente juntos com <strong>dois resultados inseparáveis</strong>: <strong>Desempenho</strong> (a tarefa sai bem) e <strong>Bem-estar</strong> (sem o corpo pagar por isso). Medir só desempenho justifica fadiga!</p>
              <p><strong>Antropometria (P5, P50, P95):</strong> <em>"Projetar para a média (P50) não acomoda quase ninguém"</em> e <em>"Dado sem população é dado inútil"</em>. Há <strong>3 estratégias</strong>: (1) <strong>Projeto para o extremo</strong> (ex.: altura máxima de um botão de emergência deve usar <strong>P5</strong> de alcance para que até os menores alcancem!); (2) <strong>Faixa ajustável</strong> (P5 a P95); (3) <strong>Seleção do usuário</strong> (exclui quem não cabe).</p>
              <p><strong>Biomecânica — 3 padrões de carga:</strong> <em>Postura mantida</em> (mesma carga sem pausa), <em>Manuseio e preensão</em> (picos de força com folga) e <em>Movimento repetitivo</em> (pouco de cada vez, muitas vezes). Caso clássico: a <strong>tampa de remédio à prova de criança</strong> exige força para baixo + giro ao mesmo tempo, barrando crianças, mas também idosos com artrite que mais precisam do remédio!</p>`
            },
            {
              type: 'callout',
              variant: 'formula',
              title: 'Lei de Fitts e Armadilha das Unidades',
              html: `<div class="math-block">MT = A + B · log<sub>2</sub>( <span class="frac"><span class="num">2D</span><span class="den">W</span></span> )</div>
              <p><code>MT</code> = tempo de movimento; <code>D</code> = distância até o alvo; <code>W</code> = largura do alvo. Quanto maior <code>D</code> ou menor <code>W</code>, mais lento (e sujeito a erro) é o toque. <strong>Pergunta da aula:</strong> como encurtar <code>MT</code> sem aumentar o tamanho do botão <code>W</code>? <strong>Reduzindo a distância <code>D</code></strong>!</p>
              <p><strong>Alerta "Onde a IA erra de forma plausível":</strong> (1) dar medida sem população ("polegar 19 mm" — de quem?); (2) aplicar <code>log₂(D/W + 1)</code> com <code>D</code> em <strong>cm</strong> e <code>W</code> em <strong>mm</strong> ("a conta fecha, o número mente"!).</p>`
            },
            {
              type: 'callout',
              variant: 'project',
              title: 'Devolutiva no Projeto CC08: "A condição decide a barreira"',
              html: `<p>No TAPI da FMUSP, os pacientes têm <strong>dificuldade cognitiva com motricidade preservada</strong>. Portanto, no dispositivo físico (luz, som e botão), a barreira central do projeto é <strong>sensorial e de sequência</strong> — não de força ou alcance motor. Já na IDE, o outro usuário é a <strong>terapeuta</strong>.</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-des-3-1',
              prompt: 'Para posicionar um botão físico de emergência que precisa ser alcançado sentado por quase toda a população adulta, qual estratégia antropométrica e percentil devemos usar?',
              options: [
                'Projeto para a média (P50), pois atende a maioria central.',
                'Projeto para o extremo mínimo de alcance (P5), pois quem tem braço maior (P50, P95) alcança por tabela.',
                'Projeto para o extremo máximo (P95) de alcance.',
                'Seleção do usuário excluindo quem não alcança.'
              ],
              correct: 1,
              optionNotes: [
                'Metade da população (abaixo da média) não alcançaria!',
                'Exato! Para alcances máximos, projeta-se pelo P5 (menor alcance), acomodando até P95 por tabela.',
                'Se colocar na distância limite do P95, 95% das pessoas não alcançam!',
                'Inaceitável em dispositivos de emergência/acessibilidade.'
              ],
              explanation: 'Para alcance de botões, usa-se o extremo inferior (P5 de alcance): se quem tem menor alcance consegue tocar, todos os demais também conseguem.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-d3-1', front: 'Quais são os dois resultados inseparáveis da Ergonomia e por que um só não basta?', back: 'Desempenho e Bem-estar. Medir apenas desempenho (tarefa concluída) oculta fadiga, dor e sobrecarga biomecânica.' },
        { id: 'fc-d3-2', front: 'O que significa "Dado sem população é dado inútil" em Antropometria?', back: 'Medidas corporais (como "largura do polegar = 19 mm") variam por faixa etária, sexo, região e época; sem informar a população amostrada, o número é inválido.' },
        { id: 'fc-d3-3', front: 'Escreva a Lei de Fitts e as duas formas de diminuir o tempo de movimento MT.', back: 'MT = A + B · log₂(2D / W). Diminui-se MT aumentando a largura do alvo (W) ou reduzindo a distância (D) — sempre na mesma unidade!' }
      ],
      questions: [
        {
          id: 'q-des-3-1',
          prompt: 'Considerando a devolutiva de Ergonomia para o dispositivo da FOFITO/FMUSP ("A condição decide a barreira"), qual afirmação está correta?',
          options: [
            'Como os pacientes têm comprometimento motor severo e cognição intacta, precisamos priorizar acionadores por sopro.',
            'Como a condição do TAPI é cognitiva com motricidade preservada, a barreira primária é sensorial e de sequência (sinalizar passo claro sem sobrecarga cognitiva), embora mantenhamos alvos confortáveis.',
            'O único usuário do projeto é o paciente; a IDE não entra na ergonomia.',
            'Projetar tudo para o percentil P50 resolve automaticamente as barreiras cognitivas.'
          ],
          correct: 1,
          optionNotes: [
            'O TAPI especifica exatamente o oposto: dificuldades cognitivas com capacidade motora preservada.',
            'Correto! A condição do público define onde está a barreira real do sistema.',
            'Há dois usuários explícitos: dispositivo (pessoa na rotina) e IDE (terapeuta).',
            'Média antropométrica não acomoda bem nem medidas físicas, quanto mais cognitivas.'
          ],
          explanation: 'Nos slides da Aula 3, a condição cognitiva com motricidade preservada coloca o foco da barreira na percepção sensorial e na clareza da sequência de passos.'
        }
      ]
    },

    // =========================================================================
    // AULA 4: Testes de Usabilidade Moderados
    // =========================================================================
    {
      id: 'des-04-usab',
      week: 'Aula 4',
      title: 'Testes de Usabilidade Moderados: Problema, Roteiro e Moderação',
      summary: 'Comportamento vs. opinião, Formativo vs. Somativo, regra dos 3–5 participantes, técnicas Eco/Bumerangue/Columbo, cadeia de 6 elos, sessão de 45 min e planilhas.',
      estimatedMinutes: 30,
      labId: 'design-fitts-pour',
      materials: [
        { type: 'pdf', title: 'Slides Aula 4 — Testes de Usabilidade Moderado', path: 'Design/[Aula 4] Testes de usabilidade moderado - problema, roteiro e métodos.pptx.pdf' }
      ],
      sections: [
        {
          id: 'principios-moderacao',
          title: '1. Formativo × Somativo, 3–5 Usuários e Técnicas de Moderação',
          blocks: [
            {
              type: 'text',
              html: `<p>Um teste de usabilidade observa diretamente o que a pessoa <strong>faz</strong> (comportamento), nunca o que ela <strong>diz</strong> (opinião — <em>"Ela disse que gostou não prova que consegue usar"</em>). Na disciplina aplicamos teste <strong>Formativo</strong> (encontrar e corrigir problemas na iteração Protótipo → Teste → Iteração) e <strong>Moderado + Qualitativo</strong>.</p>
              <p><strong>Amostra de 3 a 5 participantes (NN/g):</strong> <strong>SUSTENTA</strong> uma lista de problemas, onde ocorrem e por quê. <strong>NÃO SUSTENTA</strong> taxa de sucesso estatística nem pontuação <strong>SUS</strong> (System Usability Scale)! E lembre do limite: <em>"Conseguir usar ≠ valer a pena usar"</em> (eficácia clínica e valor não são medidos aqui).</p>`
            },
            {
              type: 'table',
              headers: ['Momento / Técnica', 'Regra de Ouro do Moderador'],
              rows: [
                ['<strong>Antes da sessão</strong>', '1) <strong>Piloto</strong> (testar roteiro fora do grupo); 2) <strong>Consentimento</strong> antes da 1ª tarefa; 3) <strong>Papéis</strong> (moderador conduz, anotador registra).'],
                ['<strong>Durante a sessão</strong>', 'Testa-se o sistema, não a pessoa! Use o <strong>silêncio</strong>; <strong>não explique nem elogie</strong>. <em>Ajuda só com critério combinado antes, e toda ajuda vira dado!</em>'],
                ['<strong>3 Técnicas Clássicas</strong>', '<strong>Eco:</strong> repetir a última palavra em tom de pergunta. <strong>Bumerangue:</strong> devolver a pergunta ("O que você acha que aconteceria?"). <strong>Columbo:</strong> fingir não saber para a pessoa completar.'],
                ['<strong>Depois da sessão</strong>', 'Separar <strong>Observação</strong> ("clicou 3× no lugar errado") de <strong>Interpretação</strong> ("não entendeu a lógica" — só na análise final!).']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-des-4-1',
              prompt: 'Durante um teste formativo moderado com 5 participantes sobre a IDE do terapeuta, um participante pergunta: "Eu devo clicar em Salvar Rotina agora?". Qual a resposta adequada do moderador e o que 5 participantes NÃO permitem afirmar no relatório?',
              options: [
                '"Sim, clique ali em Salvar" | Não permite achar problemas de interface.',
                'Usar técnica Bumerangue ("O que você faria aqui se eu não estivesse na sala?") | 5 usuários NÃO sustentam taxa estatística de sucesso nem nota SUS.',
                'Encerrar o teste imediatamente | Não permite fazer observações qualitativas.',
                '"Não, o botão está errado" | Não permite iterar o protótipo.'
              ],
              correct: 1,
              optionNotes: [
                'Ajudar/induzir contamina o teste; e 5 usuários servem justamente para achar problemas!',
                'Perfeito! Bumerangue devolve sem induzir; e amostra de 3–5 é qualitativa (acha problemas, não gera métrica estatística/SUS).',
                'A pergunta do usuário é dado valioso de confusão, não motivo para abortar.',
                'Nunca critique nem revele o caminho.'
              ],
              explanation: 'O moderador não induz nem responde pela interface (usa Bumerangue/Eco/Columbo) e sabe que 3–5 participantes sustentam lista qualitativa de problemas, jamais métricas quantitativas/SUS.'
            }
          ]
        },
        {
          id: 'esquema-6-elos-roteiro',
          title: '2. Cadeia de 6 Elos, Bons Enunciados e Sessão de 45 min',
          blocks: [
            {
              type: 'callout',
              variant: 'memorize',
              title: 'O Esquema de 6 Elos ("Tarefa sem pergunta de investigação é demonstração!")',
              html: `<div class="math-block">Dúvida sobre o protótipo → Pergunta de investigação → Tarefa → Evidência → Critério → Pergunta posterior</div>
              <p><strong>3 Critérios de um bom enunciado para o participante:</strong> (1) <strong>Realista</strong> (cenário plausível), (2) <strong>Pede ação</strong> (não descrição hipotética) e (3) <strong>Sem pistas</strong> (nunca copie os rótulos dos botões!). Ex. ruim: <em>"Crie uma sequência e adicione quatro blocos"</em>. Ex. bom: <em>"Suponha que você atende uma paciente que esquece a ordem das roupas. Use o sistema para guiá-la ao se vestir."</em></p>
              <p><strong>Sessão de 45 min:</strong> Abertura e consentimento <strong>5 min (11%)</strong> → Perfil/contexto <strong>7 min (16%)</strong> → 3 tarefas <strong>23 min (51%)</strong> → Encerramento/debriefing <strong>10 min (22%)</strong>. A <em>Ficha do anotador</em> alimenta a <strong>Aba Registro</strong> (resultado por etapa: sucesso / dificuldade / não conseguiu) e a <strong>Aba Ocorrências</strong> (problemas priorizados por severidade).</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-des-4-2',
              prompt: 'Qual enunciado de tarefa atende simultaneamente aos 3 critérios da Aula 4 (Realista, Pede ação, Sem pistas)?',
              options: [
                '"Clique no menu Nova Rotina, arraste o bloco LED Verde e aperte Enviar para o Arduino."',
                '"Como você imagina que usaria um sistema desses na clínica?"',
                '"Você vai atender a Sra. Maria, que troca a ordem de meia e sapato. Monte no computador a sequência de vestir para ela usar hoje."',
                '"Veja como este botão azul funciona e diga se você gostou da cor."'
              ],
              correct: 2,
              optionNotes: [
                'Deu pistas literais dos rótulos ("Nova Rotina", "bloco LED Verde", "Enviar").',
                'Pede opinião/hipótese, não ação no protótipo.',
                'Exato! Cenário realista, pede ação prática e não entrega nomes de botões ou menus.',
                'Demonstração + pergunta sobre opinião/gosto.'
              ],
              explanation: 'Um bom enunciado cria um cenário realista e dá um objetivo de ação sem entregar os rótulos exatos da interface.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-d4-1', front: 'Diferença entre Teste Formativo e Teste Somativo em UX?', back: 'Formativo busca encontrar e corrigir problemas durante o desenvolvimento (3–5 usuários). Somativo mede e compara métricas (taxas, tempo, SUS) contra um benchmark.' },
        { id: 'fc-d4-2', front: 'Explique as 3 técnicas de moderação: Eco, Bumerangue e Columbo.', back: 'Eco: repetir a última palavra do participante como pergunta. Bumerangue: devolver a pergunta a ele. Columbo: fingir desconhecimento para fazê-lo completar o raciocínio.' },
        { id: 'fc-d4-3', front: 'Quais são os 6 elos do esquema de planejamento de tarefas?', back: 'Dúvida sobre o protótipo → Pergunta de investigação → Tarefa → Evidência → Critério de sucesso → Pergunta posterior.' },
        { id: 'fc-d4-4', front: 'Por que 3 a 5 participantes NÃO sustentam nota SUS nem taxa de sucesso estatística?', back: 'Porque amostras pequenas (3–5) servem para descoberta qualitativa de falhas e suas causas, com margem de erro estatística altíssima para métricas quantitativas.' }
      ],
      questions: [
        {
          id: 'q-des-4-1',
          prompt: 'Nas anotações de um teste de usabilidade, qual registro mistura prematuramente Observação com Interpretação (violando a regra da Aula 4)?',
          options: [
            '"14:05 — Clicou três vezes no ícone de sino e hesitou 12 segundos antes de pedir ajuda."',
            '"14:05 — Falou em voz alta: \'Cadê o botão de salvar?\'"',
            '"14:05 — O usuário não entendeu a lógica da interface porque o ícone é confuso."',
            '"14:05 — Concluiu a etapa 2 após o moderador aplicar a ajuda combinada."'
          ],
          correct: 2,
          optionNotes: [
            'Observação pura e objetiva.',
            'Fala literal entre aspas é observação pura.',
            'Exato! "Não entendeu a lógica" e "é confuso" são interpretações — devem ficar apenas para a análise conjunta posterior.',
            'Registro objetivo de evento e ajuda.'
          ],
          explanation: 'Durante a sessão anotam-se apenas fatos observáveis (cliques, hesitações, falas literais); interpretações de causa vêm depois ao cruzar todas as sessões.'
        }
      ]
    }
  ]
};
