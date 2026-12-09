// Conteudo completo de Lideranca (Prof. Marcelo Goncalves - Aulas 1 e 2)

export const liderancaSubject = {
  id: 'lideranca',
  name: 'Liderança',
  subtitle: 'Relações de Poder, Hierarquias Saudáveis & Team Building (Lencioni)',
  professor: 'Prof. Marcelo Gonçalves',
  weeks: '30/10 e 25/11/2026',
  color: '#f43f5e',
  icon: 'users',
  overview: 'Por que sistemas críticos falham por patologias de poder e não apenas por código: o caso Challenger (1986), Foucault e Bourdieu, Dialética Negativa no Ágil, 4 Pilares de Hierarquia Saudável (Lindred Greer), caso PaySafe e as 5 Disfunções das Equipes de Patrick Lencioni.',
  lessons: [
    // =========================================================================
    // AULA 1: Relações de Poder e Hierarquias
    // =========================================================================
    {
      id: 'lid-01-poder',
      week: 'Aula 1 (30/10)',
      title: 'Relações de Poder, Caso Challenger, Foucault/Bourdieu e Hierarquias Saudáveis',
      summary: 'Inversão do ônus da prova na Challenger, microfísica do poder (Foucault) e violência simbólica (Bourdieu), crítica ao Agile (Adorno/Pop Management), Poder de Competência, 4 Pilares de Greer e caso PaySafe.',
      estimatedMinutes: 30,
      labId: 'lideranca-techlead',
      materials: [
        { type: 'file', title: 'Slides Aula 1 (PPTX) — Relações de Poder e Hierarquias', path: 'Liderança/2026-10-30-Marcelo-01-T15-Relacoes-de-Poder-Hierarquias.pptx' }
      ],
      sections: [
        {
          id: 'challenger-foucault-bourdieu',
          title: '1. O Desastre da Challenger (1986) e as Lentes Sociológicas',
          blocks: [
            {
              type: 'text',
              html: `<p>As maiores catástrofes tecnológicas decorrem de <strong>patologias na comunicação e nas relações de poder</strong>, não apenas de falhas técnicas. Em 28/01/1986, os engenheiros da Morton Thiokol (<strong>Allan McDonald</strong> e <strong>Roger Boisjoly</strong>) alertaram que a 0 °C os <em>O-rings</em> perderiam elasticidade (como <strong>Richard Feynman</strong> provou depois em água gelada: <em>"a Natureza não pode ser enganada"</em>). Sob pressão de cronograma (48 missões/ano), visibilidade (Christa McAuliffe), discurso de Reagan e medo de perder contratos, ocorreu a <strong>Inversão do Critério de Segurança</strong>:</p>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'A Inversão do Ônus da Prova (Challenger → "Sobe em produção e corrige depois")',
              html: `<ul>
                <li><strong>Critério Original:</strong> <em>"Prove que é SEGURO lançar."</em> (Na dúvida, não lança.)</li>
                <li><strong>Critério Invertido sob Pressão:</strong> <em>"Prove que NÃO é seguro lançar."</em> — Executivos da Thiokol se reuniram <strong>sem os engenheiros</strong> às 23h; McDonald recusou-se a assinar. 73 s após a decolagem, a Challenger explodiu.</li>
              </ul>`
            },
            {
              type: 'table',
              headers: ['Lente Teórica', 'Conceitos Centrais Aplicados a Times de TI'],
              rows: [
                ['<strong>Michel Foucault</strong><br>(Microfísica do Poder)', 'Poder não fica só no topo: circula como rede capilar cotidiana. Excluir engenheiros criou um "regime de verdade". Em startups Ágeis, métricas públicas e dailies geram <strong>vigilância panóptica descentralizada</strong> (pares vigiam pares).'],
                ['<strong>Pierre Bourdieu</strong><br>(Violência Simbólica)', '<strong>Capital simbólico</strong> da NASA sobrepôs o <em>habitus</em> técnico dos engenheiros; <strong>violência simbólica</strong> ocorreu quando parte do time internalizou a lógica dominante e cedeu para "não causar problemas".'],
                ['<strong>Dialética Negativa (Adorno) &amp; Pop Management</strong>', 'Desmascara o "mito da gestão horizontal" (Ferreira, 2024): <strong>autonomia tática ≠ autonomia estratégica</strong> (<em>horizontalidade híbrida</em> + <em>sobrecarga de papéis</em> dev/SM/PO + <em>fragilização de vínculos</em> sob estética de hoodie e puff).']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-lid-1-1',
              prompt: 'Na análise do caso Challenger e sua transposição para startups de TI ("subam com o bug e corrigimos na próxima sprint"), o que caracteriza exatamente a "Inversão do Critério de Segurança"?',
              options: [
                'Exigir testes unitários antes do merge.',
                'Transferir o ônus da prova: em vez de quem quer lançar provar que o sistema é seguro, força-se o desenvolvedor a provar de forma irrefutável sob pressão que a falha vai quebrar em produção.',
                'Dar poder de veto irrestrito ao Tech Lead.',
                'Aplicar feedback 360 graus.'
              ],
              correct: 1,
              optionNotes: [
                'Testes antes do merge preservam o critério original de segurança.',
                'Exato! Na dúvida, deveria prevalecer a segurança; inverter o ônus favorece o cronograma/pressão comercial.',
                'A inversão acontece justamente quando o poder técnico é silenciado.',
                'Feedback 360 é ferramenta de confiança em Team Building.'
              ],
              explanation: 'A inversão muda a regra padrão de "prove que é seguro" para "prove que NÃO é seguro", usando tempo curto e hostilidade gerencial para forçar o lançamento.'
            }
          ]
        },
        {
          id: 'greer-paysafe',
          title: '2. Poder de Competência, 4 Pilares de Greer e Caso PaySafe',
          blocks: [
            {
              type: 'text',
              html: `<p>Baseado em <strong>French &amp; Raven / Soto (2002)</strong>, além dos poderes legítimo, coercitivo e de recompensa, destaca-se em TI o <strong>Poder de Competência</strong> (autoridade técnica legitimada pelos pares — que só funciona se houver <strong>segurança psicológica</strong>). Nos ambientes organizacionais, o equilíbrio fica entre a <strong>Anomia</strong> (ausência de regras → abuso arbitrário) e a <strong>Hiperburocracia</strong> (excesso de regras → sufocamento e medo). O assédio moral sutil em TI aparece como <em>silêncio estratégico</em>, <em>desengajamento gradual</em> e <em>normalização da sobrecarga</em>.</p>`
            },
            {
              type: 'callout',
              variant: 'memorize',
              title: 'Os 4 Pilares da Hierarquia Saudável (Lindred Greer, UC Berkeley)',
              html: `<ol>
                <li><strong>Liderança Baseada em Especialização:</strong> autoridade ligada a competência real e gestão interpessoal, não a tempo de casa ou coerção.</li>
                <li><strong>Áreas de Domínio e Autonomia Real:</strong> diferenciação horizontal clara — quem domina um módulo decide sobre ele sem microgerenciamento.</li>
                <li><strong>Pirâmide, Não Escada:</strong> base larga fomenta suporte mútuo e mentoria; "escada" estreita gera competição tóxica por cada degrau.</li>
                <li><strong>Reduzir a Distância de Poder:</strong> <em>"Um passo atrás"</em> (escuta ativa/humildade epistêmica ao ouvir risco técnico) e <em>"Um passo à frente"</em> (assumir responsabilidade sem terceirizar culpa).</li>
              </ol>
              <p><strong>Checklist do Tech Lead Ético (Caso FinTech PaySafe — buffer overflow 24h antes do go-live):</strong> identificar fontes de poder em jogo, documentar riscos formalmente, usar canais de escalada, nunca excluir a equipe técnica da decisão, recusar assinar o que não é seguro e negociar prazos com dados técnicos.</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-lid-1-2',
              prompt: 'Segundo os 4 Pilares de Lindred Greer, por que estruturar a equipe técnica como "Pirâmide" (com base colaborativa) funciona melhor do que uma "Escada" estreita?',
              options: [
                'Porque na pirâmide ninguém pode receber promoções.',
                'Porque a pirâmide permite colaboração, mentoria e apoio entre pares, enquanto a escada estreita transforma colegas em concorrentes diretos por cada degrau.',
                'Porque a pirâmide elimina totalmente qualquer coordenador vertical.',
                'Porque garante vigilância panóptica descentralizada.'
              ],
              correct: 1,
              optionNotes: [
                'Promoções existem, mas sem jogo de soma zero entre cada colega.',
                'Exato! Em uma escada estreita, subir exige eliminar o colega; na pirâmide, pares colaboram.',
                'Greer defende coordenação vertical clara combinada com domínios horizontais.',
                'Vigilância panóptica é uma patologia criticada por Foucault.'
              ],
              explanation: 'Pilar 3 de Greer: hierarquias em formato de pirâmide preservam espaço para apoio mútuo entre pares, evitando feudos e sabotagem silenciosa.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-l1-1', front: 'Explique a diferença entre Foucault e Bourdieu na análise de poder organizacional.', back: 'Foucault: micropoder capilar, disciplina cotidiana e vigilância panóptica (ex.: métricas em dailies). Bourdieu: capital simbólico, habitus, campo e violência simbólica (dominados internalizam a lógica dominante).' },
        { id: 'fc-l1-2', front: 'Quais as 3 contradições reveladas pela Dialética Negativa (Adorno) no modelo Ágil?', back: '1) Horizontalidade híbrida (autonomia tática no código, estratégica centralizada); 2) Sobrecarga de papéis (dev+SM+PO); 3) Fragilização dos vínculos sob estética informal (pop management).' },
        { id: 'fc-l1-3', front: 'Quais são os 4 Pilares da Hierarquia Saudável de Lindred Greer?', back: '1) Liderança baseada em especialização; 2) Áreas de domínio e autonomia real; 3) Pirâmide, não escada; 4) Reduzir distância de poder ("um passo atrás" para ouvir, "um passo à frente" para assumir).' },
        { id: 'fc-l1-4', front: 'Diferencie Anomia de Hiperburocracia no ambiente de trabalho.', back: 'Anomia: ausência de regras → poder arbitrário dos chefes e insegurança psicológica. Hiperburocracia: excesso rígido de regras → sufoca inovação e gera medo de reportar problemas.' }
      ],
      questions: [
        {
          id: 'q-lid-1-1',
          prompt: 'No caso PaySafe (vulnerabilidade crítica de buffer overflow descoberta 24h antes do lançamento e CFO pressionando para subir assim mesmo), qual conjunto de ações segue o Checklist do Tech Lead Ético?',
          options: [
            'Assinar o release em silêncio para proteger o contrato e abrir um ticket escondido.',
            'Documentar formalmente o risco técnico e seu impacto, incluir a especialista de segurança na reunião com os diretores, recusar-se a assinar o go-live inseguro e negociar alternativas/prazo com dados técnicos.',
            'Demitir a desenvolvedora que descobriu a falha na véspera.',
            'Desligar os testes de estresse para que o relatório fique verde.'
          ],
          correct: 1,
          optionNotes: [
            'Repetiria o erro dos executivos que assinaram a Challenger.',
            'Exato! Combina documentação formal, não exclusão da equipe técnica, coragem ética de dizer não e negociação baseada em evidências.',
            'Seria assédio moral e retaliação destrutiva.',
            'Fraude técnica grave.'
          ],
          explanation: 'O Tech Lead ético documenta riscos, impede a exclusão técnica da decisão (lição da Thiokol/Challenger), recusa assinar o inseguro e negocia com base factual.'
        }
      ]
    },

    // =========================================================================
    // AULA 2: Team Building e Lencioni
    // =========================================================================
    {
      id: 'lid-02-teambuilding',
      week: 'Aula 2 (25/11)',
      title: 'Team Building & As 5 Disfunções das Equipes (Patrick Lencioni)',
      summary: 'Team building (analogia do scrum no rugby e Bola no Copo), base na confiança e diagnóstico/intervenção das 5 disfunções de Lencioni.',
      estimatedMinutes: 25,
      labId: 'lideranca-techlead',
      materials: [
        { type: 'pdf', title: 'Slides Aula 2 — Team Building: Desenhando Rotinas Colaborativas', path: 'Liderança/2026-11-25-Marcelo-02-T15-TeamBuilding.pptx.pdf' }
      ],
      sections: [
        {
          id: 'lencioni-5-disfuncoes',
          title: '1. Team Building e a Pirâmide das 5 Disfunções (Lencioni)',
          blocks: [
            {
              type: 'text',
              html: `<p><strong>Team Building</strong> fortalece os laços entre membros para melhorar comunicação, resposta rápida a mudanças/conflitos e alinhamento a objetivos comuns. Na dinâmica <em>Bola no Copo</em> da aula, a conclusão central foi: construir relações eficazes gera <strong>confiança — a base de todo time</strong> (junto com objetivos compartilhados e guardião dos valores).</p>`
            },
            {
              type: 'table',
              headers: ['Disfunção (Base → Topo de Lencioni)', 'Como Identificar', 'Como Melhorar & Papel do Líder'],
              rows: [
                ['<strong>1. Ausência de Confiança</strong> (Base)', 'Escondem erros/fraquezas, evitam pedir ajuda, focam em impressionar.', 'Histórias pessoais, feedback 360º, análise de contribuições. <strong>Líder:</strong> demonstrar <em>vulnerabilidade genuína</em> primeiro!'],
                ['<strong>2. Medo do Conflito</strong>', 'Reuniões falsamente harmoniosas, repetitivas e decisões superficiais.', 'Técnica de <em>"mineradores"</em> (trazer problemas à tona) e <em>"permissão em tempo real"</em>. <strong>Líder:</strong> moderar conflitos de ideias sem suprimi-los.'],
                ['<strong>3. Falta de Comprometimento</strong>', 'Demora para decidir, ambiguidade e mudanças frequentes de direção.', 'Revisar decisões ao fim da reunião, prazos claros, contingência, <em>exposição ao baixo risco</em>. <strong>Líder:</strong> garantir clareza (decisões não exigem consenso absoluto, mas precisam ser ouvidas).'],
                ['<strong>4. Fuga da Responsabilidade</strong>', 'Prazos perdidos, tarefas sem dono e cobrança terceirizada ao líder.', 'Objetivos e padrões claros, revisões de progresso, recompensas coletivas. <strong>Líder:</strong> estimular cobrança <em>entre pares</em>, sem centralizar tudo em si.'],
                ['<strong>5. Falta de Atenção aos Resultados</strong> (Topo)', 'Ego/interesses individuais acima da meta do grupo; não aprende com falhas.', 'Gestão à vista com declaração pública de metas e reconhecimento por contribuição real. <strong>Líder:</strong> ser exemplo de foco coletivo.']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-lid-2-1',
              prompt: 'Em um time de projeto do Inteli, as reuniões são sempre educadas e sem atritos, ninguém questiona decisões técnicas ruins na hora e depois as tarefas ficam sem dono e fora do prazo. Na pirâmide de Lencioni, qual sequência causal explica esse sintoma e qual a primeira prática recomendada?',
              options: [
                'Começa na Falta de Atenção aos Resultados; basta prometer prêmios individuais.',
                'Sem Confiança (base) surge o Medo do Conflito ("harmonia artificial"), que gera Falta de Comprometimento e Fuga da Responsabilidade; o líder deve modelar vulnerabilidade e usar "mineradores" para estimular conflito construtivo.',
                'O problema é excesso de conflito; o líder deve proibir debates em reunião.',
                'Basta centralizar toda a cobrança de prazos exclusivamente no líder.'
              ],
              correct: 1,
              optionNotes: [
                'Falta de atenção aos resultados é o topo (efeito), e recompensas individuais pioram essa disfunção!',
                'Exato! As 5 disfunções formam uma cascata da base para o topo; sem confiança para debater abertamente, não há comprometimento real nem cobrança entre pares.',
                'O oposto: reuniões sem atrito revelam MEDO do conflito.',
                'Centralizar a cobrança no líder agrava a Fuga da Responsabilidade entre pares.'
              ],
              explanation: 'Na pirâmide de Lencioni, a ausência de confiança na base bloqueia o conflito saudável de ideias; sem debate real ninguém se compromete de verdade nem cobra os colegas.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-l2-1', front: 'Liste na ordem (base → topo) as 5 Disfunções de Equipe de Patrick Lencioni.', back: '1) Ausência de confiança; 2) Medo do conflito; 3) Falta de comprometimento; 4) Fuga da responsabilidade; 5) Falta de atenção aos resultados.' },
        { id: 'fc-l2-2', front: 'Qual o papel do líder para combater a 1ª disfunção (Ausência de Confiança)?', back: 'Demonstrar vulnerabilidade genuína (admitir erros e pedir ajuda primeiro) e criar ambiente seguro para o time fazer o mesmo.' },
        { id: 'fc-l2-3', front: 'O que são "mineradores" e "permissão em tempo real" no combate ao Medo do Conflito?', back: 'Mineradores puxam discordâncias escondidas para a mesa durante reuniões; permissão em tempo real lembra ao grupo que o debate acalorado é necessário e saudável.' }
      ],
      questions: [
        {
          id: 'q-lid-2-1',
          prompt: 'Para corrigir a 4ª disfunção de Lencioni ("Fuga da Responsabilidade"), qual postura do líder está CORRETA segundo os slides?',
          options: [
            'Assumir pessoalmente todas as cobranças de atraso em mensagens privadas.',
            'Definir padrões claros e estimular os membros a se cobrarem mutuamente, evitando centralizar a cobrança apenas no líder.',
            'Remover todos os prazos das tarefas.',
            'Evitar revisões regulares de progresso.'
          ],
          correct: 1,
          optionNotes: [
            'Isso mantém a equipe passiva e dependente do líder.',
            'Correto! Na pirâmide de Lencioni, a responsabilização eficaz é uma prática coletiva entre pares.',
            'Prazos e padrões claros são essenciais.',
            'Revisões regulares sustentam a responsabilidade.'
          ],
          explanation: 'Segundo os slides da Aula 2, o papel do líder na 4ª disfunção é estimular que os pares cobrem uns aos outros com base em padrões claros, sem centralizar essa função.'
        }
      ]
    }
  ]
};
