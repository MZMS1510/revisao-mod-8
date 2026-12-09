// Conteudo completo de Programacao - Compiladores e Linguagens Formais (Prof. Fillipe Resina)

export const programacaoSubject = {
  id: 'programacao',
  name: 'Programação',
  subtitle: 'Linguagens Formais, Autômatos & Construção de Compiladores',
  professor: 'Prof. Fillipe Resina',
  weeks: 'Pastas 01 a 08',
  color: '#8b5cf6',
  icon: 'code',
  overview: 'Toda a jornada de Linguagens Formais e Compiladores: de AFD/AFN/AP e Gramáticas Livres de Contexto à construção em Python de Analisador Léxico, Sintático Descendente Recursivo, AST (NoInterno/NoFolha + RPN), Tabela de Símbolos Semântica e Transpilação Q?JO! → Python em 3 endereços.',
  lessons: [
    // =========================================================================
    // PASTA 01: Linguagens Formais, AFD, AFN e AP
    // =========================================================================
    {
      id: 'prog-01-formais',
      week: 'Aula 01 (e rev. M6)',
      title: 'Linguagens Formais, Hierarquia de Chomsky, AFD, AFN e AP',
      summary: 'Alfabeto Σ, fecho de Kleene Σ*, Chomsky ligado às fases do compilador, 5-uplas AFD/AFN, simulação Python e Autômato de Pilha (6-upla LIFO) para LLCs.',
      estimatedMinutes: 35,
      labId: 'automata-afd',
      materials: [
        { type: 'pdf', title: 'Slides 01 — Conceitos de Linguagens Formais', path: 'Programação - Resina/01 - Conc. Ling. Formais/01 - Conceitos de Linguagens Formais.pdf' },
        { type: 'pdf', title: 'Revisão M6 — Introdução a AFD', path: 'Programação - Resina/01 - Conc. Ling. Formais/M6-Intro-AFD.pdf' },
        { type: 'pdf', title: 'Revisão M6 — Introdução a AFND', path: 'Programação - Resina/01 - Conc. Ling. Formais/M6-Intro-AFND.pdf' }
      ],
      sections: [
        {
          id: 'alfabetos-chomsky',
          title: '1. Alfabetos, Fechos e Hierarquia de Chomsky no Compilador',
          blocks: [
            {
              type: 'text',
              html: `<p>Um <strong>alfabeto (Σ)</strong> é um conjunto finito de símbolos. Uma <strong>cadeia</strong> <em>w</em> é uma sequência finita sobre Σ de comprimento |<em>w</em>|. A <strong>cadeia vazia (ε)</strong> tem |ε| = 0 e <em>w</em>ε = ε<em>w</em> = <em>w</em> (ε é um conceito, não um símbolo de Σ).</p>
              <ul>
                <li><strong>Σ* (Fecho de Kleene):</strong> todas as cadeias possíveis sobre Σ, incluindo ε (Σ⁰ = {ε}).</li>
                <li><strong>Σ⁺ (Fecho positivo):</strong> todas as cadeias de comprimento ≥ 1 (exclui ε).</li>
                <li><strong>Linguagem (L):</strong> qualquer subconjunto <code>L ⊆ Σ*</code> (pode ser finita ou infinita, vazia ∅ ou {ε}).</li>
              </ul>`
            },
            {
              type: 'table',
              headers: ['Classe (Chomsky, 1959)', 'Autômato Reconhecedor', 'Papel no Compilador', 'Exemplos Clássicos dos Slides'],
              rows: [
                ['<strong>Linguagens Regulares</strong>', 'AFD / AFN (memória finita)', '<strong>Análise Léxica</strong> (tokens, palavras-chave, números)', 'Linguagens finitas; <code>{aⁿbᵐ | n,m≥1}</code>; termina em 0; <code>0ᵏ</code> múltiplo de 2 ou 3.'],
                ['<strong>Livres de Contexto (LLC)</strong>', 'Autômato de Pilha (AP — LIFO)', '<strong>Análise Sintática</strong> (blocos, parênteses, expressões)', '<code>{aⁿbⁿ | n≥1}</code>; <code>{wwᴿ}</code>; <code>{aⁿbᵐcᵏ | k=n+m}</code>; <code>{aⁱbʲcᵏ | i=j ou i=k}</code>.'],
                ['<strong>Sensíveis ao Contexto / Rec. Enum.</strong>', 'LBA / Máquina de Turing', '<strong>Análise Semântica</strong> (declaração prévia, tipos)', '<code>{aⁿbⁿcⁿ | n≥1}</code>; <code>{ww | w∈{a,b}*}</code> (checar uso de variável!); <code>k=nm</code>; <code>m=n²</code>.']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-prog-1-1',
              prompt: 'Por que verificar se uma variável foi declarada antes de ser usada no programa (análogo a {ww | w ∈ Σ*}) NÃO pode ser feito apenas com Análise Léxica nem apenas com Análise Sintática (GLC)?',
              options: [
                'Porque Σ⁺ não inclui a cadeia vazia ε.',
                'Porque reconhecer repetições dependentes como {ww} e {aⁿbⁿcⁿ} exige memória além de uma pilha LIFO (é uma linguagem não-LLC, sensível ao contexto).',
                'Porque AFDs conseguem reconhecer {aⁿbⁿ}, mas são lentos em Python.',
                'Porque todo alfabeto finito tem menos que 26 símbolos.'
              ],
              correct: 1,
              optionNotes: [
                'A presença ou não de ε não define essa limitação.',
                'Exato! Nem AFD (memória finita) nem AP (1 pilha LIFO) conseguem comparar duas cópias na mesma ordem {ww} ou três contagens iguais {aⁿbⁿcⁿ}.',
                'AFDs NÃO reconhecem {aⁿbⁿ} porque têm apenas número finito de estados!',
                'Alfabetos podem ter qualquer tamanho finito.'
              ],
              explanation: 'Na Hierarquia de Chomsky, {ww} e {aⁿbⁿcⁿ} ficam fora das LLCs — no compilador, esse controle contextual cabe à Análise Semântica (Tabela de Símbolos).'
            }
          ]
        },
        {
          id: 'afd-afn-ap',
          title: '2. AFD, AFN (Equivalência) e Autômato de Pilha (AP)',
          blocks: [
            {
              type: 'callout',
              variant: 'formula',
              title: 'Definições Formais (5-upla AFD/AFN × 6-upla AP)',
              html: `<ul>
                <li><strong>AFD:</strong> <code>M = (Q, Σ, δ, q₀, F)</code> onde <code>δ: Q × Σ → Q</code> (exatamente 1 destino por símbolo; exige <em>trap state</em> para rejeição).</li>
                <li><strong>AFN:</strong> <code>M = (Q, Σ, δ, q₀, F)</code> onde <code>δ: Q × Σ<sub>ε</sub> → P(Q)</code> (conjunto das partes, <code>|P(Q)| = 2<sup>|Q|</sup></code>; aceita <code>∅</code>, múltiplos destinos e transições <code>ε</code>). Aceita se <strong>ao menos um ramo</strong> terminar em <code>F</code> após ler toda a fita. <strong>AFN ≡ AFD em poder computacional!</strong></li>
                <li><strong>AP (não-determinístico):</strong> <code>M = (Q, Σ, Γ, δ, q₀, F)</code> onde <code>δ: Q × Σ<sub>ε</sub> × Γ<sub>ε</sub> → P(Q × Γ<sub>ε</sub>)</code>. Pilha infinita LIFO; transição <code>(fita, desempilha → empilha)</code>.</li>
              </ul>`
            },
            {
              type: 'code',
              lang: 'python',
              caption: 'Simulação de AFD em Python (M6-Intro-AFND.pdf)',
              code: 'def afd(delta, q0, F, cadeia):\n    estado = q0\n    for pos in range(len(cadeia)):\n        c = cadeia[pos]\n        estado = delta[estado][c]\n    return estado in F'
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Pegadinhas de AP e JFLAP nos Slides',
              html: `<ul>
                <li><strong>AP determinístico ≠ AP não-determinístico:</strong> diferentemente de AFD=AFN, APs determinísticos NÃO reconhecem todas as LLCs (ex.: <code>{wwᴿ}</code> precisa de não-determinismo para "chutar" o meio da cadeia!).</li>
                <li><strong>JFLAP:</strong> use <em>Empty String = Epsilon</em>, habilite <em>Single Character Input</em> e marque o fundo da pilha com <code>$</code>.</li>
                <li><strong>Pegadinha da Aula 01:</strong> tente construir AP para <code>L₁ = {0ⁿ1²ⁿ}</code> (empilha dois <code>0</code> ou desempilha a cada par de <code>1</code>s), <code>L₂ = {wwᴿ}</code>, <code>L₃ = {aⁱbʲcᵏ | i=j ou i=k}</code> (bifurcação não-determinística!), mas <code>L₄ = {aⁿbⁿcⁿ}</code> é <strong>IMPOSSÍVEL</strong> em AP!</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-prog-1-2',
              prompt: 'Qual das linguagens abaixo NÃO pode ser reconhecida por um Autômato de Pilha (AP) e qual precisa de não-determinismo no AP para ser reconhecida?',
              options: [
                'Não pode: {aⁿbⁿcⁿ | n≥1} | Precisa de não-determinismo: {wwᴿ | w∈{a,b}*}.',
                'Não pode: {aⁿbⁿ | n≥1} | Precisa de não-determinismo: {aⁿbᵐ | n,m≥1}.',
                'Não pode: {wwᴿ} | Precisa de não-determinismo: {aⁿbⁿcⁿ}.',
                'Todas podem ser reconhecidas por AFD se usarem trap state.'
              ],
              correct: 0,
              optionNotes: [
                'Perfeito! {aⁿbⁿcⁿ} não é LLC; já {wwᴿ} (palíndromos sem marcador central) é LLC, porém exige chute não-determinístico da metade.',
                '{aⁿbⁿ} é LLC determinística e {aⁿbᵐ} é até regular.',
                'Inverso do correto.',
                'AFDs não reconhecem nenhuma linguagem com contagem ilimitada.'
              ],
              explanation: '{aⁿbⁿcⁿ} exige duas contagens independentes após ler a, impossível numa única pilha LIFO. Já {wwᴿ} cabe em AP, mas o não-determinismo é essencial para adivinhar onde começa wᴿ.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-p1-1', front: 'Qual a diferença entre Σ* (fecho de Kleene) e Σ⁺ (fecho positivo)?', back: 'Σ* inclui a cadeia vazia ε (Σ⁰ = {ε}); Σ⁺ contém apenas cadeias de comprimento ≥ 1 (exclui ε).' },
        { id: 'fc-p1-2', front: 'Compare a função de transição δ de um AFD, um AFN e um AP.', back: 'AFD: Q×Σ → Q. AFN: Q×Σε → P(Q). AP: Q×Σε×Γε → P(Q×Γε).' },
        { id: 'fc-p1-3', front: 'AFNs são mais poderosos que AFDs? E APs determinísticos vs. não-determinísticos?', back: 'AFN = AFD (mesma classe: Linguagens Regulares). Já AP não-determinístico é ESTRITAMENTE mais poderoso que AP determinístico.' },
        { id: 'fc-p1-4', front: 'Qual o tamanho do conjunto das partes P(Q) se |Q| = 4?', back: '2⁴ = 16 subconjuntos.' },
        { id: 'fc-p1-5', front: 'Como se simula um AFN na prática?', back: 'Por paralelismo entre ramos, busca em largura (BFS) mantendo o conjunto de estados ativos, ou busca em profundidade (DFS) com backtracking.' }
      ],
      questions: [
        {
          id: 'q-prog-1-1',
          prompt: 'Sobre a relação entre a Hierarquia de Chomsky e as fases de um compilador apresentadas pelo Prof. Resina, assinale a correspondência EXATA:',
          options: [
            'Análise Léxica → GLC | Análise Sintática → Regular | Análise Semântica → AFD.',
            'Análise Léxica → Regular (AFD/AFN) | Análise Sintática → Livre de Contexto (AP/GLC) | Análise Semântica → Sensível ao Contexto.',
            'Todas as três etapas reconhecem apenas Linguagens Regulares.',
            'Análise Sintática usa AFD e Análise Léxica usa Máquina de Turing.'
          ],
          correct: 1,
          optionNotes: [
            'Léxico e Sintático estão trocados.',
            'Correto! Essa escada de expressividade explica exatamente os limites de cada etapa do frontend.',
            'GLCs são necessárias para aninhamento arbitrário (parênteses, blocos).',
            'Inverte o nível de poder.'
          ],
          explanation: 'Tokens são descritos por linguagens regulares (Léxico); estruturas aninhadas por GLCs/AP (Sintático); regras dependentes de contexto como declaração/tipos por Sensível ao Contexto (Semântico).'
        },
        {
          id: 'q-prog-1-2',
          prompt: 'No AFN que reconhece cadeias sobre {0,1} contendo "11" ou "101" como subcadeia (q1: 0→{q1}, 1→{q1,q2}; q2: 0→{q3}, ε→{q3}; q3: 1→{q4}; q4: 0,1→{q4}, F={q4}), o que ocorre ao processar a entrada "010110"?',
          options: [
            'Rejeita porque q2 não tem transição para 1.',
            'Aceita porque pelo menos um ramo da computação (seguindo q1→q2→q3→q4 via 1,0,1 ou 1,ε,1) atinge q4 e lá permanece até o fim.',
            'Rejeita porque ε não pode ser usado sem ler o último zero.',
            'Fica preso em loop infinito na transição ε.'
          ],
          correct: 1,
          optionNotes: [
            'Em AFN, ramos sem transição morrem (∅), mas outros ramos continuam vivos!',
            'Exato! O critério de aceitação de AFN é existir pelo menos um ramo que consuma toda a fita e termine em F.',
            'Transições ε ocorrem espontaneamente entre quaisquer símbolos.',
            'q2→q3 por ε não forma ciclo.'
          ],
          explanation: 'Na árvore de computação de um AFN, basta que um único ramo leia toda a cadeia "010110" e termine em estado final (q4).'
        }
      ]
    },

    // =========================================================================
    // PASTA 02: Análise Léxica
    // =========================================================================
    {
      id: 'prog-02-lexico',
      week: 'Aula 02',
      title: 'Análise Léxica: Lexemas, Tokens, Lookahead e Casos de Borda',
      summary: 'Frontend vs. Backend, classe Token(tipo, valor, linha), inclusão L₂ ⊆ L₁, lookahead para operadores compostos (==, >=) e casos de borda (2x, IF, whiles).',
      estimatedMinutes: 25,
      labId: 'compiler-pipeline',
      materials: [
        { type: 'pdf', title: 'Slides 02 — Análise Léxica', path: 'Programação - Resina/02 - Análise Léxica/02 - Análise Léxica.pdf' },
        { type: 'code', title: 'Casos de Teste (entradas.txt)', path: 'Programação - Resina/02 - Análise Léxica/entradas.txt' }
      ],
      sections: [
        {
          id: 'frontend-token-limites',
          title: '1. Arquitetura do Compilador, Classe Token e Limites do Léxico',
          blocks: [
            {
              type: 'text',
              html: `<p>Um compilador divide-se em <strong>Frontend</strong> (independente da máquina de destino: <em>Léxica → Sintática + AST → Semântica + Tabela de Símbolos</em>) e <strong>Backend</strong> (dependente do alvo: otimização / geração de código — JavaScript no projeto do módulo, Python nas aulas).</p>
              <p>O <strong>Analisador Léxico</strong> varre o código-fonte, descarta espaços/comentários, valida caracteres/lexemas pertencentes à linguagem (nível Regular) e produz uma lista de objetos <code>Token(tipo, valor, linha)</code>.</p>`
            },
            {
              type: 'code',
              lang: 'python',
              caption: 'Classe Token exata dos slides do Prof. Resina',
              code: 'class Token:\n    def __init__(self, tipo, valor, linha):\n        self.tipo = tipo\n        self.valor = valor\n        self.linha = linha\n    def __repr__(self):\n        return f"({self.tipo} {self.valor} {self.linha})"'
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Por que "x = if" e "1 >= 2 = x+3" PASSAM na Análise Léxica?',
              html: `<p>Pela inclusão <code>L₂ ⊆ L₁</code>: o léxico reconhece apenas se cada <em>lexema isolado</em> faz parte do vocabulário válido (<code>ID</code>, <code>ASSIGN</code>, <code>IF</code>, <code>INT</code>, <code>OPREL</code>), sem saber nada sobre a <strong>ordem/estrutura</strong> entre tokens! Quem barra <code>x = if</code> é o <strong>Analisador Sintático</strong>.</p>
              <p><strong>Casos de borda clássicos:</strong></p>
              <ul>
                <li><code>IF</code> em linguagem <em>case-sensitive</em> (onde reservada é <code>if</code>): é aceito como <code>IDENTIFICADOR</code> válido (assim como <code>whiles</code>, <code>whille</code>, <code>if2</code>)!</li>
                <li><code>2x</code>: decisão de design — pode gerar erro léxico imediato OU ser quebrado em <code>INTEIRO('2')</code> + <code>IDENTIFICADOR('x')</code> para o sintático barrar.</li>
                <li><strong>Lookahead:</strong> ao ler <code>=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>!</code>, olha o próximo caractere antes de decidir entre <code>=</code> vs <code>==</code>, <code>&gt;</code> vs <code>&gt;=</code>, <code>&lt;</code> vs <code>&lt;=</code>. Não é preciso escrever um motor de AFD genérico.</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-prog-2-1',
              prompt: 'Na dinâmica da Aula 02 (entradas.txt), identificadores aceitam apenas [abcxyz] e inteiros têm 1 dígito [0-9]. Por que "w = 15 + a;" falha no léxico?',
              options: [
                'Porque falta espaço antes do ponto e vírgula.',
                'Porque "w" não pertence a [abcxyz] e "15" possui 2 dígitos em vez de apenas 1 dígito.',
                'Porque "+" não é um operador válido na dinâmica.',
                'Porque o Analisador Léxico não suporta atribuição (=).'
              ],
              correct: 1,
              optionNotes: [
                'Espaços antes de ; são opcionais na tokenização.',
                'Exato! Na versão simplificada da dinâmica, [abcxyz] rejeita w (e @ em codigo_teste_2) e [0-9] só aceita 1 dígito por inteiro.',
                '+ e - são OPSOMA na dinâmica.',
                '= é mapeado para ATRIBUICAO.'
              ],
              explanation: 'Na dinâmica de entradas.txt, a especificação restringia IDENTIFICADOR a [abcxyz] e INTEIRO a [0-9] (1 dígito), tornando w, 15 e @ erros léxicos.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-p2-1', front: 'Quais etapas compõem o Frontend e o Backend de um compilador?', back: 'Frontend (independente do alvo): Análise Léxica, Sintática (AST) e Semântica (Tabela de Símbolos). Backend (dependente do alvo): Otimização e Geração de Código.' },
        { id: 'fc-p2-2', front: 'Qual a diferença entre lexema e token?', back: 'Lexema é o trecho literal lido do código-fonte (ex.: "5", "soma"). Token é a tupla classificada <tipo, valor, linha> (ex.: ("INTEIRO", "5", 2)).' },
        { id: 'fc-p2-3', front: 'Em uma linguagem case-sensitive com palavra reservada "while", como o léxico classifica "whiles" e "WHILE"?', back: 'Ambos são classificados como IDENTIFICADOR válido (desde que sigam a regra de identificador).' }
      ],
      questions: [
        {
          id: 'q-prog-2-1',
          prompt: 'Considerando o código "else x + % 2 *" em uma linguagem com palavras-chave, identificadores, operadores e números inteiros, qual afirmação é verdadeira?',
          options: [
            'O analisador léxico rejeita imediatamente porque "else" não pode começar uma linha sem "if".',
            'Todos os símbolos são lexemas válidos isoladamente; portanto o léxico produz a lista de tokens e delega o erro de ordem ao analisador sintático.',
            'O analisador léxico gera uma AST corrigindo a ordem.',
            'A análise semântica executa antes da léxica para descobrir o tipo de x.'
          ],
          correct: 1,
          optionNotes: [
            'Ordem entre tokens é responsabilidade do Sintático, não do Léxico.',
            'Correto! L₂ ⊆ L₁: cadeias sem sentido sintático podem ser perfeitamente válidas lexicamente.',
            'AST é construída no Sintático.',
            'A ordem é Léxico → Sintático → Semântico.'
          ],
          explanation: 'Cada pedaço (else, x, +, %, 2, *) é um lexema válido. Como o léxico não checa gramática/ordem, ele apenas devolve os tokens.'
        }
      ]
    },

    // =========================================================================
    // PASTA 03: Gramáticas
    // =========================================================================
    {
      id: 'prog-03-gramaticas',
      week: 'Aula 03',
      title: 'Gramáticas Formais, Derivações, Ambiguidade e Conversão GLC → AP',
      summary: '4-upla G=(V, Σ, R, S), Gramáticas Regulares vs. GLCs, Árvore de Derivação, Ambiguidade (expressões e dangling else), precedência hierárquica e GLC → AP.',
      estimatedMinutes: 25,
      labId: 'compiler-pipeline',
      materials: [
        { type: 'pdf', title: 'Slides 03 — Gramáticas', path: 'Programação - Resina/03 - Gramáticas/03 - Gramáticas.pdf' }
      ],
      sections: [
        {
          id: 'glc-ambiguidade',
          title: '1. Formalismo G = (V, Σ, R, S), Ambiguidade e Precedência',
          blocks: [
            {
              type: 'text',
              html: `<p>Uma gramática é uma 4-upla <code>G = (V, Σ, R, S)</code>: variáveis/não-terminais (<code>V</code>), terminais (<code>Σ</code>, com <code>V ∩ Σ = ∅</code>), regras de produção (<code>R</code>) e símbolo inicial (<code>S ∈ V</code>).</p>
              <ul>
                <li><strong>Gramáticas Regulares:</strong> regras restritas a <code>A → a</code>, <code>A → aB</code>, <code>A → Ba</code>, <code>A → ε</code>.</li>
                <li><strong>Gramáticas Livres de Contexto (GLCs):</strong> regras <code>A → β</code> com <code>β ∈ (V ∪ Σ)*</code>. Descrevem parênteses balanceados, blocos e expressões. Toda regular é LLC, mas a recíproca é falsa.</li>
              </ul>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Ambiguidade: Expressões Aritméticas e Dangling Else',
              html: `<p>Uma gramática é <strong>ambígua</strong> se gera uma mesma cadeia com <strong>duas ou mais árvores sintáticas (derivações)</strong> diferentes.</p>
              <ul>
                <li><strong>Clássico 1:</strong> <code>&lt;EXPR&gt; → &lt;EXPR&gt; + &lt;EXPR&gt; | &lt;EXPR&gt; x &lt;EXPR&gt; | (&lt;EXPR&gt;) | a</code> gera duas árvores para <code>a + a x a</code> (uma soma antes, outra multiplica antes!).</li>
                <li><strong>Clássico 2 (Dangling Else):</strong> <code>stmt → if expr then stmt | if expr then stmt else stmt | other</code> deixa ambíguo a qual <code>if</code> pertence o <code>else</code> em <code>if E1 then if E2 then S1 else S2</code>.</li>
              </ul>`
            },
            {
              type: 'code',
              lang: 'bnf',
              caption: 'Eliminando ambiguidade por níveis de precedência (Slide 03)',
              code: '<EXPR>   -> <EXPR> + <TERM> | <TERM>\n<TERM>   -> <TERM> x <FACTOR> | <FACTOR>\n<FACTOR> -> (<EXPR>) | a'
            },
            {
              type: 'text',
              html: `<p>Nessa gramática em camadas, <code>x</code> fica mais fundo (mais perto de <code>&lt;FACTOR&gt;</code>) e portanto tem <strong>maior precedência</strong> que <code>+</code>. Nota importante do slide: <em>"Essa gramática servirá muito bem em uma linguagem de programação! Ou quase…"</em> — ela tem <strong>recursão à esquerda</strong> (<code>&lt;EXPR&gt; → &lt;EXPR&gt; + ...</code>), o que causaria loop infinito numa descida recursiva direta (resolvido na Aula 06 com <code>EXPR2</code>!).</p>
              <p><strong>Equivalência GLC → AP:</strong> Para toda GLC existe um Autômato de Pilha equivalente que empilha o lado direito das produções ao expandir variáveis e casa terminais com a fita.</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-prog-3-1',
              prompt: 'Na gramática em camadas <EXPR> → <EXPR> + <TERM> | <TERM>, <TERM> → <TERM> * <FACTOR> | <FACTOR>, <FACTOR> → (<EXPR>) | a, qual operação é avaliada primeiro na árvore de "a + a * a" e por quê?',
              options: [
                'A soma (+), porque <EXPR> está no topo da gramática.',
                'A multiplicação (*), porque <TERM> fica num nível inferior mais próximo das folhas (<FACTOR>), sendo agrupado antes de subir para <EXPR>.',
                'Depende da ordem da derivação, pois a gramática continua ambígua.',
                'Nenhuma, pois falta o terminal ε.'
              ],
              correct: 1,
              optionNotes: [
                'Estar no topo da árvore significa ser avaliado por ÚLTIMO na pós-ordem!',
                'Exato! Operadores mais profundos na árvore ligam mais forte (maior precedência).',
                'A estratificação + o fato de expandir apenas à esquerda removem a ambiguidade.',
                'Não precisa de ε para gerar a + a * a.'
              ],
              explanation: 'Em árvores sintáticas de expressões, quanto mais próximo das folhas (mais fundo na hierarquia de não-terminais), maior a precedência do operador.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-p3-1', front: 'Quais os 4 componentes de uma gramática G = (V, Σ, R, S)?', back: 'V = não-terminais (variáveis); Σ = terminais (V ∩ Σ = ∅); R = regras de produção; S ∈ V = variável inicial.' },
        { id: 'fc-p3-2', front: 'Quando uma gramática livre de contexto é considerada ambígua?', back: 'Quando existe pelo menos uma cadeia na linguagem que possui duas ou mais árvores sintáticas (derivações) distintas.' },
        { id: 'fc-p3-3', front: 'Por que "<EXPR> -> <EXPR> + <TERM> | <TERM>" resolve ambiguidade, mas dá problema no parser descendente recursivo?', back: 'Resolve ambiguidade garantindo precedência e associatividade, mas tem recursão à esquerda imediata (<EXPR> chama <EXPR> antes de ler qualquer token), entrando em loop infinito na descida recursiva.' }
      ],
      questions: [
        {
          id: 'q-prog-3-1',
          prompt: 'Qual linguagem é gerada pela gramática S → aSa | bSb | ε ?',
          options: [
            '{aⁿbⁿ | n ≥ 1}',
            '{wwᴿ | w ∈ {a, b}*} (palíndromos de comprimento par sobre {a, b})',
            '{aⁿbᵐ | n, m ≥ 0}',
            'Apenas cadeias de comprimento ímpar.'
          ],
          correct: 1,
          optionNotes: [
            'aⁿbⁿ seria S → aAb, A → aAb | ε.',
            'Correto! Cada passo espelha o mesmo símbolo na ponta esquerda e direita até ε no centro.',
            'Esta seria regular.',
            'Todas as cadeias geradas aqui têm comprimento par (2k).'
          ],
          explanation: 'As regras aSa e bSb constroem simetricamente w à esquerda e wᴿ à direita, encerrando com ε no meio.'
        }
      ]
    },

    // =========================================================================
    // PASTA 05: Análise Sintática
    // =========================================================================
    {
      id: 'prog-05-sintatico',
      week: 'Aula 05',
      title: 'Análise Sintática Descendente Recursiva (Recursive Descent)',
      summary: 'Uso da pilha de chamadas da RAM para simular um AP, classe AnalisadorSintatico, métodos proximoToken(), comparar()/match() e EOF.',
      estimatedMinutes: 25,
      labId: 'compiler-pipeline',
      materials: [
        { type: 'pdf', title: 'Slides 05 — Análise Sintática', path: 'Programação - Resina/05 - Análise Sintática/05 - Análise Sintática.pdf' },
        { type: 'code', title: 'Exemplo 2 Inicial (exemplo2_ini.py)', path: 'Programação - Resina/05 - Análise Sintática/exemplo2_ini.py' },
        { type: 'code', title: 'Dinâmica AnalisadorBloco (dinamica_sintatica_ini.py)', path: 'Programação - Resina/05 - Análise Sintática/dinamica_sintatica_ini.py' }
      ],
      sections: [
        {
          id: 'descida-recursiva',
          title: '1. Como a Recursão Simula um Autômato de Pilha',
          blocks: [
            {
              type: 'text',
              html: `<p>O <strong>Analisador Sintático</strong> recebe a lista de tokens do léxico e valida a estrutura gramatical. Na abordagem <strong>descendente recursiva</strong>, escrevemos <strong>um método para cada não-terminal</strong> da gramática; a própria <strong>pilha de chamadas da RAM</strong> faz o papel da pilha do Autômato de Pilha!</p>`
            },
            {
              type: 'code',
              lang: 'python',
              caption: 'Estrutura padrão da classe do curso (dinamica_sintatica_ini.py)',
              code: 'class AnalisadorBloco:\n    def __init__(self, tokens):\n        self.tokens = tokens\n        self.tokenCorrente = None\n        self.posicao = -1\n        self.proximoToken()\n\n    def proximoToken(self):\n        if self.posicao <= len(self.tokens) - 2:\n            self.posicao += 1\n            self.tokenCorrente = self.tokens[self.posicao]\n        else:\n            self.tokenCorrente = None\n\n    def comparar(self, tipoEsperado):\n        if self.tokenCorrente == tipoEsperado:\n            self.proximoToken()\n        else:\n            raise Exception(f"Erro sintático: esperava \'{tipoEsperado}\', mas obtive \'{self.tokenCorrente}\'")\n\n    def analisar(self):\n        self.bloco()\n        self.comparar("EOF")'
            },
            {
              type: 'callout',
              variant: 'memorize',
              title: 'Regras de Implementação dos Métodos Não-Terminais',
              html: `<ul>
                <li>Para regra <code>&lt;lista_atribuicao&gt; ::= &lt;atribuicao&gt; &lt;lista_atribuicao&gt; | ε</code>: verifique se <code>self.tokenCorrente == "ID"</code> (início de <code>&lt;atribuicao&gt;</code>); se sim, chame <code>self.atribuicao()</code> e <code>self.lista_atribuicao()</code>; caso contrário (ex.: viu <code>FECHABLOCO</code>), apenas faça <code>return</code> (caso <code>ε</code>)!</li>
                <li>Sempre termine <code>analisar()</code> com <code>self.comparar("EOF")</code> para garantir que não sobrou lixo sintático após o bloco principal.</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-prog-5-1',
              prompt: 'Para a regra "<atribuicao> ::= ID ASSIGN (ID | INT) SEMICOLON", o que o método atribuicao() deve fazer se, após consumir ID e ASSIGN, o tokenCorrente for SEMICOLON?',
              options: [
                'Retornar silenciosamente como se fosse uma produção ε.',
                'Lançar Exception de erro sintático porque esperava ID ou INT, mas obteve SEMICOLON.',
                'Chamar proximoToken() e ignorar o ASSIGN.',
                'Criar uma variável na Tabela de Símbolos.'
              ],
              correct: 1,
              optionNotes: [
                'atribuicao não possui produção ε.',
                'Exato! Nem ID nem INT casa com SEMICOLON, então compara ou lança Exception.',
                'Pular tokens mascararia um erro de sintaxe real.',
                'Tabela de Símbolos pertence à Análise Semântica.'
              ],
              explanation: 'Na alternativa (ID | INT), testamos `if tokenCorrente == "ID": comparar("ID") else: comparar("INT")`, que levantará erro sintático se o token for SEMICOLON.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-p5-1', front: 'O que substitui a pilha explícita do AP no analisador sintático descendente recursivo?', back: 'A própria pilha de chamadas de funções (call stack) na RAM durante as chamadas recursivas entre métodos dos não-terminais.' },
        { id: 'fc-p5-2', front: 'Por que o método analisar() chama comparar("EOF") depois do símbolo inicial?', back: 'Para garantir que TODA a sequência de tokens foi consumida e não restaram tokens extras inválidos após o fim do programa.' },
        { id: 'fc-p5-3', front: 'Como se codifica uma alternativa "| ε" em um método de não-terminal?', back: 'Testando se tokenCorrente pode iniciar alguma produção não-vazia; caso contrário (ex.: token de fechamento), simplesmente retorna sem consumir nada.' }
      ],
      questions: [
        {
          id: 'q-prog-5-1',
          prompt: 'Dada a gramática S → aAb e A → cdAe | f (exemplo2_ini.py), qual sequência de tokens deve ser ACEITA?',
          options: [
            "['a', 'c', 'd', 'f', 'e', 'b', 'EOF']",
            "['a', 'c', 'd', 'e', 'b', 'EOF']",
            "['a', 'f', 'c', 'd', 'e', 'b', 'EOF']",
            "['a', 'c', 'd', 'f', 'e', 'b']"
          ],
          correct: 0,
          optionNotes: [
            'Exato! S→aAb expande A→cdAe expande A→f, formando a c d f e b + EOF.',
            'Faltou o caso base f dentro de A.',
            'A regra é cdAe, não fcd.',
            'Falta o token EOF exigido ao final de analisar().'
          ],
          explanation: 'Derivações: S ⇒ aAb ⇒ acdAeb ⇒ acdfeb, finalizando com comparar("EOF").'
        }
      ]
    },

    // =========================================================================
    // PASTA 06: Construção de Árvores Sintáticas (AST) & RPN
    // =========================================================================
    {
      id: 'prog-06-ast',
      week: 'Aula 05/06',
      title: 'Árvores Sintáticas Abstratas (AST), RPN e Associatividade',
      summary: 'NoInterno(**kwargs) e NoFolha, lista encadeada na AST, Notação Polonesa Reversa (pós-ordem), associatividade à esquerda (expr2(esq)) vs. à direita (powTerm).',
      estimatedMinutes: 30,
      labId: 'compiler-pipeline',
      materials: [
        { type: 'pdf', title: 'Slides 06 — Construção de Árvores Sintáticas', path: 'Programação - Resina/06 - Árvore Sintática/06 - Construção de Árvores Sintáticas.pdf' },
        { type: 'code', title: 'Parser com AST Completo (sintatico_arvore_completo.py)', path: 'Programação - Resina/06 - Árvore Sintática/sintatico_arvore_completo.py' },
        { type: 'code', title: 'Desafio Robô (ex_sintatico_arvore_desafio.py)', path: 'Programação - Resina/06 - Árvore Sintática/ex_sintatico_arvore_desafio.py' }
      ],
      sections: [
        {
          id: 'nointerno-nofolha-rpn',
          title: '1. Duas Classes na AST (NoInterno & NoFolha) e RPN',
          blocks: [
            {
              type: 'text',
              html: `<p>Em vez de criar dezenas de classes (uma por não-terminal), o curso adota <strong>apenas duas classes</strong> genéricas. Note que tokens puramente estruturais (como parênteses em <code>(2+3)*4</code> ou ponto e vírgula) ficam de fora da AST — a própria hierarquia da árvore já codifica a precedência!</p>`
            },
            {
              type: 'code',
              lang: 'python',
              caption: 'Classes NoInterno e NoFolha + comparar() retornando o token consumido',
              code: 'class NoInterno:\n    def __init__(self, op, **kwargs):\n        self.op = op\n        self.d = dict(kwargs)\n    def get(self, k):\n        return self.d.get(k)\n\nclass NoFolha:\n    def __init__(self, op, valor, linha):\n        self.op = op\n        self.valor = valor\n        self.linha = linha\n\n# No AnalisadorSintatico:\ndef comparar(self, tipoEsperado):\n    token = self.tokenCorrente\n    if token is not None and token.tipo == tipoEsperado:\n        self.proximoToken()\n        return token   # retorna o token para montar o NoFolha!\n    raise Exception(...)'
            },
            {
              type: 'text',
              html: `<p><strong>Listas encadeadas na AST:</strong> em <code>lista_atribuicao()</code>, cada nó tem <code>op="listaAtribuicao"</code>, <code>noAtribuicao=...</code> e <code>prox=self.lista_atribuicao()</code> (terminando em <code>None</code> quando atinge <code>ε</code>).</p>
              <p><strong>Notação Polonesa Reversa (RPN / Pós-fixa — Jan Łukasiewicz):</strong> elimina parênteses e avalia em <strong>percurso pós-ordem (Esq → Dir → Raiz)</strong>! Exemplos dos slides: <code>(3+4)*5</code> → <code>3 4 + 5 *</code>; <code>((3-1)*(5/2))+10</code> → <code>3 1 - 5 2 / * 10 +</code>; <code>a*(b+c)/d</code> → <code>a b c + * d /</code>.</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-prog-6-1',
              prompt: 'Qual a forma em Notação Polonesa Reversa (RPN / pós-ordem) da expressão infixa "a * (b + c) / d"?',
              options: [
                'a b * c + d /',
                'a b c + * d /',
                '/ * a + b c d',
                'a b c * + d /'
              ],
              correct: 1,
              optionNotes: [
                'Isso representaria (a * b + c) / d.',
                'Exato! Primeiro (b + c) vira b c +, depois multiplica por a (a b c + *), e por fim divide por d (a b c + * d /).',
                'Essa é a notação pré-fixa (polonesa direta), não pós-fixa.',
                'Isso multiplicaria b*c antes de somar a.'
              ],
              explanation: 'Na RPN (pós-ordem), visitamos filho esquerdo, filho direito e só então o operador.'
            }
          ]
        },
        {
          id: 'associatividade-ast',
          title: '2. Associatividade à Esquerda (expr2) vs. à Direita (powTerm)',
          blocks: [
            {
              type: 'callout',
              variant: 'memorize',
              title: 'O Truque Mais Cobrado de AST em Expressões!',
              html: `<p>Como eliminar recursão à esquerda sem inverter a associatividade de <code>2 + 3 - 4</code> (que deve ser <code>(2 + 3) - 4</code>, nunca <code>2 + (3 - 4)</code>)?</p>
              <p>Passamos a subárvore esquerda acumulada como <strong>parâmetro <code>esq</code></strong> para <code>expr2(esq)</code>! Já para exponenciação <code>^</code> (associativa à direita: <code>2 ^ 3 ^ 4 = 2 ^ (3 ^ 4)</code>), criamos o nó <strong>na volta</strong> da recursão em <code>powTerm()</code>.</p>`
            },
            {
              type: 'code',
              lang: 'python',
              caption: 'Associativa à esquerda (expr2(esq)) vs. Associativa à direita (powTerm)',
              code: '# + e - : associativos à esquerda => ((2 + 3) - 4)\ndef expr():\n    esq = term()\n    return expr2(esq)\n\ndef expr2(esq):\n    if tokenCorrente.tipo == "OPSUM":\n        token = comparar("OPSUM")\n        dir = term()\n        no = NoInterno("expr", oper=token.valor, esq=esq, dir=dir)\n        return expr2(no)   # passa "no" acumulado para baixo!\n    return esq\n\n# ^ : associativo à direita => (2 ^ (3 ^ 4))\ndef powTerm():\n    esq = factor()\n    if tokenCorrente.tipo == "OPPOW":\n        token = comparar("OPPOW")\n        dir = powTerm()    # resolve a direita inteira antes de montar o nó!\n        return NoInterno("powTerm", oper=token.valor, esq=esq, dir=dir)\n    return esq'
            },
            {
              type: 'checkpoint',
              id: 'cp-prog-6-2',
              prompt: 'Se um aluno implementasse expr2() SEM passar o parâmetro esq — fazendo "dir = expr2(); return NoInterno(..., esq, dir)" — como ficaria a árvore de "10 - 3 - 2"?',
              options: [
                'Ficaria correta: (10 - 3) - 2 = 5.',
                'Inverteria para associatividade à direita: 10 - (3 - 2) = 9!',
                'Daria recursão infinita no parser.',
                'Ignoraria o número 2.'
              ],
              correct: 1,
              optionNotes: [
                '(10 - 3) - 2 só acontece acumulando o nó à esquerda antes de recursar.',
                'Exato! Construir na volta agrupa pela direita: 10 - (3 - 2) = 9 em vez de 5 — erro grave para - e /!',
                'Como consome um token a cada chamada, termina, mas constrói a árvore semanticamente errada.',
                'Todos os operandos entram na árvore.'
              ],
              explanation: 'Para operadores associativos à esquerda (-, /, +, *), o nó pai precisa agrupar a esquerda primeiro (passando o nó acumulado para expr2(no)); montar o nó na volta só serve para operadores associativos à direita (^).'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-p6-1', front: 'Por que parênteses e ponto-e-vírgula normalmente não viram nós na AST?', back: 'Porque a AST representa a estrutura abstrata e hierarquia de execução: a própria árvore já codifica a precedência dos parênteses e a sequência das instruções.' },
        { id: 'fc-p6-2', front: 'Para que serve NoInterno.get(k) e o que guarda NoFolha?', back: 'NoInterno armazena op e atributos nomeados (**kwargs) acessados por .get(k). NoFolha guarda nós terminais com op, valor e linha.' },
        { id: 'fc-p6-3', front: 'Qual percurso em árvore binária gera Notação Polonesa Reversa (RPN)?', back: 'Pós-ordem: visita subárvore esquerda, subárvore direita e depois a raiz (operador).' },
        { id: 'fc-p6-4', front: 'Como manter associatividade à esquerda para 2 + 3 - 4 sem recursão à esquerda na gramática?', back: 'Regra <EXPR> -> <TERM> <EXPR2>; passar o nó esquerdo acumulado como parâmetro para expr2(esq), criando NoInterno antes da chamada recursiva expr2(no).' }
      ],
      questions: [
        {
          id: 'q-prog-6-1',
          prompt: 'Avalie os resultados dos métodos para as expressões "2 + 3 - 4" (usando expr2(esq)) e "2 ^ 3 ^ 4" (usando powTerm()). Quais estruturas de AST são produzidas?',
          options: [
            "NoInterno('-', esq=NoInterno('+', 2, 3), dir=4) e NoInterno('^', esq=2, dir=NoInterno('^', 3, 4)).",
            "NoInterno('+', esq=2, dir=NoInterno('-', 3, 4)) e NoInterno('^', esq=NoInterno('^', 2, 3), dir=4).",
            'Ambas associam à esquerda.',
            'Ambas associam à direita.'
          ],
          correct: 0,
          optionNotes: [
            'Perfeito! + e - associam à esquerda ((2+3)-4); ^ associa à direita (2^(3^4)).',
            'Inverteu as duas associatividades.',
            'Exponenciação ^ associa à direita.',
            'Subtração - associa à esquerda.'
          ],
          explanation: 'expr2(esq) agrupa 2+3 na subárvore esquerda antes de subtrair 4; powTerm() resolve 3^4 à direita antes de elevar 2.'
        }
      ]
    },

    // =========================================================================
    // PASTA 07: Análise Semântica
    // =========================================================================
    {
      id: 'prog-07-semantico',
      week: 'Aula 07',
      title: 'Análise Semântica, Tabela de Símbolos e Padrão Visitor',
      summary: 'Semântica estática vs. dinâmica, 6 classes de erros semânticos, NoTabela, visitante recursivo em pós-ordem, SemanticException e dinâmica/desafio.',
      estimatedMinutes: 30,
      labId: 'compiler-pipeline',
      materials: [
        { type: 'pdf', title: 'Slides 07 — Análise Semântica', path: 'Programação - Resina/07 - Análise Semântica/07 - Análise Semântica.pdf' },
        { type: 'code', title: 'Dinâmica Semântico Completo (dinamica_semantico_completo.py)', path: 'Programação - Resina/07 - Análise Semântica/dinamica_semantico_completo.py' },
        { type: 'code', title: 'Desafio Semântico (ex_semantico_desafio.py)', path: 'Programação - Resina/07 - Análise Semântica/ex_semantico_desafio.py' }
      ],
      sections: [
        {
          id: 'semantica-tabela',
          title: '1. Escopo, Tipos, Tabela de Símbolos (NoTabela) e Visitor',
          blocks: [
            {
              type: 'text',
              html: `<p>A <strong>Análise Semântica</strong> (3ª fase) trata propriedades <strong>sensíveis ao contexto</strong> (fora das GLCs) percorrendo a AST com auxílio da <strong>Tabela de Símbolos</strong>. Ao contrário de AFDs/GLCs, é "artesanal" porque depende das regras de cada linguagem (ex.: coerção, sobrecarga, escopo).</p>
              <ul>
                <li><strong>Semântica Estática:</strong> verificada em tempo de compilação (C, Java, Q?JO!).</li>
                <li><strong>Semântica Dinâmica:</strong> verificada em tempo de execução (Python, Lisp, PHP).</li>
              </ul>`
            },
            {
              type: 'table',
              headers: ['6 Categorias de Erros Semânticos', 'Exemplo Típico'],
              rows: [
                ['1. Análise contextual (declaração prévia)', 'Usar <code>z = 5</code> sem <code>var z</code> prévio (ou <code>x = w</code> sem declarar <code>w</code>).'],
                ['2. Verificação de tipos', 'Atribuir booleano (<code>false</code>) a uma variável já tipada como <code>int</code>, ou somar texto + booleano.'],
                ['3. Unicidade no escopo', 'Redeclaração: <code>var x; var x;</code> no mesmo escopo.'],
                ['4. Variável sem valor válido', 'Ler variável declarada antes de ser inicializada.'],
                ['5. Controle de fluxo', '<code>break</code> ou <code>continue</code> fora de um laço.'],
                ['6. Chamadas de função', 'Passar quantidade ou tipos errados de parâmetros.']
              ]
            },
            {
              type: 'code',
              lang: 'python',
              caption: 'NoTabela e lógica de visita da Dinâmica (dinamica_semantico_completo.py)',
              code: 'class NoTabela:\n    def __init__(self, valor, tipo, **kwargs):\n        self.valor = valor\n        self.tipo = tipo\n        self.d = dict(kwargs)\n    def get(self, k): return self.d.get(k)\n\n# No _analisarAtribuicao(noAtrib):\n# 1) Verifica lado direito (valor): se op == "ID" e nao in self.tabela -> SemanticException ("nao foi inicializado")\n# 2) Infere tipo_dir ("int" ou "bool")\n# 3) Se nome_esq ja esta em self.tabela e tipo_original != tipo_dir -> SemanticException ("nao pode ter o seu tipo modificado")\n#    Senao atualiza ou insere NoTabela(valor=valor_dir, tipo=tipo_dir, linha=linha_esq)'
            },
            {
              type: 'callout',
              variant: 'memorize',
              title: 'Ordem da Checagem na Atribuição + Expressões em Pós-Ordem',
              html: `<p>Ao visitar uma atribuição <code>x = expr</code>, avaliamos <strong>primeiro o lado direito (<code>expr</code>)</strong> em <strong>pós-ordem</strong> (descobre o tipo resultante das subexpressões antes do operador) e só depois verificamos/atualizamos o identificador à esquerda. No desafio <code>ex_semantico_desafio.py</code> (com bloco <code>DECL { var x; } INICIO { ... }</code>), o visitante primeiro popula a tabela em <code>visitarListaDecl()</code> (rejeitando redeclarações) e depois exige que tanto lado esquerdo quanto direito em <code>visitarAtribuicao()</code> já existam na tabela!</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-prog-7-1',
              prompt: 'Na dinâmica dinamica_semantico_completo.py (onde atribuição declara implicitamente a variável na primeira vez), o que acontece no trecho: "x = 10; y = x; x = false;"?',
              options: [
                'Passa sem erro, porque Python permite mudar o tipo de x.',
                'Lança SemanticException na linha 3: "O identificador \'x\' não pode ter o seu tipo modificado".',
                'Lança SemanticException na linha 2 dizendo que x não foi inicializado.',
                'Erro sintático porque false é booleano.'
              ],
              correct: 1,
              optionNotes: [
                'A linguagem da dinâmica proíbe mudança de tipo após a criação na Tabela de Símbolos.',
                'Exato! x nasceu como "int" na linha 1; tentar atribuir "bool" (false) na linha 3 viola a checagem de tipos.',
                'Na linha 2, x já estava na tabela.',
                'A gramática aceita <booleano> ::= true | false.'
              ],
              explanation: 'A Tabela de Símbolos guarda tipo="int" para x na linha 1; na linha 3, tipo_dir="bool" diverge de tipo_original="int", disparando SemanticException.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-p7-1', front: 'Qual a diferença entre Análise Semântica Estática e Dinâmica?', back: 'Estática ocorre em tempo de compilação (C, Java, Q?JO!); Dinâmica ocorre durante a execução (Python, PHP).' },
        { id: 'fc-p7-2', front: 'O que armazena a Tabela de Símbolos (NoTabela) e qual estrutura Python costuma representá-la?', back: 'Um dicionário { nome_id: NoTabela(valor, tipo, linha, escopo, categoria, qtd_params...) }.' },
        { id: 'fc-p7-3', front: 'Por que expressões na AST são visitadas em pós-ordem pelo analisador semântico?', back: 'Porque para validar o operador pai (ex.: + ou ==) e propagar seu tipo (tipo_inferido), é necessário conhecer primeiro os tipos dos filhos esquerdo e direito.' },
        { id: 'fc-p7-4', front: 'No desafio ex_semantico_desafio.py, quais 3 erros semânticos distintos são testados?', back: '1) Redeclaração em DECL (var x; var x;); 2) Variável à esquerda não declarada (z = 5;); 3) Variável à direita não declarada (x = w;).' }
      ],
      questions: [
        {
          id: 'q-prog-7-1',
          prompt: 'Em uma linguagem onde `x = x + 1` é escrito sem declaração prévia de `x`, em que ordem o método visitarAtribuicao deve verificar os lados para não mascarar o erro?',
          options: [
            'Inserir o lado esquerdo na tabela primeiro e depois checar o lado direito.',
            'Avaliar o lado direito (x + 1) primeiro — descobrindo que x ainda não foi declarado/inicializado — antes de atualizar/inserir o lado esquerdo.',
            'Delegar para o analisador léxico.',
            'Transformar x em 0 automaticamente no transpilador.'
          ],
          correct: 1,
          optionNotes: [
            'Se inserisse o lado esquerdo primeiro, `x = x + 1` acharia falsamente que `x` já existia!',
            'Exato! Avaliar o RHS antes do LHS impede que `x = x + 1` passe como válido.',
            'Léxico não enxerga inicialização.',
            'Isso violaria segurança semântica.'
          ],
          explanation: 'Sempre avaliamos/validamos a expressão do lado direito antes de registrar ou atualizar o identificador do lado esquerdo na Tabela de Símbolos.'
        }
      ]
    },

    // =========================================================================
    // PASTA 08: Geração de Código (TAC & Transpilador Q?JO!)
    // =========================================================================
    {
      id: 'prog-08-codegen',
      week: 'Aula 08',
      title: 'Geração de Código: 3 Endereços (TAC) e Transpilador Q?JO!',
      summary: 'Tradutor vs. Transpilador, Código de 3 Endereços (X = Y op Z), geração por pós-ordem na AST e anatomia exata de transpilador_qjo_python.py.',
      estimatedMinutes: 30,
      labId: 'compiler-pipeline',
      materials: [
        { type: 'pdf', title: 'Slides 08 — Geração de Código', path: 'Programação - Resina/08 - Geração de Código/08 - Geração de código.pdf' },
        { type: 'code', title: 'Transpilador Q?JO! → Python (transpilador_qjo_python.py)', path: 'Programação - Resina/08 - Geração de Código/transpilador_qjo_python.py' }
      ],
      sections: [
        {
          id: 'tac-pos-ordem',
          title: '1. Transpilador e Código de 3 Endereços (TAC)',
          blocks: [
            {
              type: 'text',
              html: `<p>Enquanto um compilador clássico traduz alto nível para código de máquina/Assembly, um <strong>transpilador</strong> (compilador <em>source-to-source</em>) traduz de uma linguagem de alto nível (ex.: <strong>Q?JO!</strong>) para outra linguagem de alto nível equivalente (Python nas aulas; JavaScript no projeto com o Prof. Tomaz).</p>
              <p>O <strong>Código de 3 Endereços (TAC)</strong> quebra expressões complexas em instruções simples da forma <code>X = Y op Z</code> (ou <code>t2 = - t1</code> para unários) usando variáveis temporárias (<code>_TEMP1</code>, <code>_TEMP2</code>...). Como o gerador percorre a AST em <strong>pós-ordem</strong>, a ordem de precedência sai garantida automaticamente sem precisar de parênteses!</p>`
            },
            {
              type: 'code',
              lang: 'python',
              caption: 'Exemplo 3 dos slides (Q?JO! → Python gerado por transpilador_qjo_python.py)',
              code: '// Entrada Q?JO!:\n// logico a = falso; num b = 0; num c = 0;\n// a = verdadeiro; b = 20 / 2; c = 5;\n// q? (b % c == 0) { mostre(a); }\n\n# Saida Python gerada:\na = False\nb = 0\nc = 0\na = True\n_TEMP1 = int(20 / 2)\nb = _TEMP1\nc = 5\n_TEMP1 = b % c\n_TEMP2 = _TEMP1 == 0\nif _TEMP2:\n    print("verdadeiro" if a else "falso")'
            },
            {
              type: 'callout',
              variant: 'memorize',
              title: 'Detalhes Exatos de transpilador_qjo_python.py',
              html: `<ul>
                <li><strong>Reset de temporários:</strong> <code>self.contador_temp = 0</code> é reiniciado a cada comando (<code>atribuicao</code>, <code>declaracao_variavel</code>, <code>saida</code>, <code>condicional</code>).</li>
                <li><strong>Divisão inteira de <code>num</code>:</strong> <code>/</code> é traduzido para <code>int(esq / dir)</code> (trunca em direção ao zero, diferente de <code>//</code> em Python para negativos).</li>
                <li><strong>Operadores lógicos e literais:</strong> <code>verdadeiro/falso</code> → <code>True/False</code>; <code>&amp;&amp;</code> → <code>and</code>; <code>||</code> → <code>or</code>; <code>q?</code>/<code>senao</code> → <code>if</code>/<code>else</code>.</li>
                <li><strong><code>mostre(expr)</code>:</strong> se <code>getattr(expr, "tipo_inferido", None) == "logico"</code>, gera <code>print("verdadeiro" if res else "falso")</code>; senão gera <code>print(res)</code>.</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-prog-8-1',
              prompt: 'Para a expressão Q?JO! "x = 2 * 3 + 4 * 5 - 1;", qual a sequência exata de código de 3 endereços gerada em pós-ordem pelo GeradorCodigo?',
              options: [
                '_TEMP1 = 2 * 3; _TEMP2 = _TEMP1 + 4; _TEMP3 = _TEMP2 * 5; _TEMP4 = _TEMP3 - 1; x = _TEMP4',
                '_TEMP1 = 2 * 3; _TEMP2 = 4 * 5; _TEMP3 = _TEMP1 + _TEMP2; _TEMP4 = _TEMP3 - 1; x = _TEMP4',
                '_TEMP1 = 4 * 5; _TEMP2 = 2 * 3; _TEMP3 = _TEMP1 - 1; x = _TEMP2 + _TEMP3',
                'x = 2 * 3 + 4 * 5 - 1 diretamente sem temporários.'
              ],
              correct: 1,
              optionNotes: [
                'Isso ignoraria a precedência de 4 * 5 antes da soma.',
                'Exato! Pós-ordem resolve 2*3 (_TEMP1), depois 4*5 (_TEMP2), soma (_TEMP3), subtrai 1 (_TEMP4) e atribui a x.',
                'Percurso pós-ordem visita a subárvore esquerda (2*3) antes da direita (4*5).',
                'GeradorCodigo sempre quebra nós internos de expressão em temporários.'
              ],
              explanation: 'Na AST de (2*3 + 4*5) - 1, o percurso pós-ordem (Esq → Dir → Raiz) gera _TEMP1=2*3, _TEMP2=4*5, _TEMP3=_TEMP1+_TEMP2, _TEMP4=_TEMP3-1, x=_TEMP4.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-p8-1', front: 'Qual a diferença entre compilador tradicional e transpilador?', back: 'Compilador traduz para baixo nível (Assembly/código de máquina). Transpilador (source-to-source) traduz de uma linguagem de alto nível para outra equivalente (ex.: Q?JO! → Python ou JS).' },
        { id: 'fc-p8-2', front: 'O que é Código de 3 Endereços (TAC)?', back: 'Representação intermediária com no máximo 1 operador e até 3 operandos por linha (X = Y op Z), usando temporários (_TEMP1, _TEMP2...) obtidos em pós-ordem na AST.' },
        { id: 'fc-p8-3', front: 'Como o transpilador Q?JO! → Python traduz "/", "&&", "||" e mostre() de um tipo lógico?', back: '"/": int(esq / dir); "&&": and; "||": or; mostre() com tipo_inferido=="logico": print("verdadeiro" if res else "falso").' }
      ],
      questions: [
        {
          id: 'q-prog-8-1',
          prompt: 'Em transpilador_qjo_python.py, por que visitarExpressao() recebe o nó com o atributo "tipo_inferido" anexado anteriormente?',
          options: [
            'Para o analisador léxico saber quantos caracteres tem o arquivo.',
            'Para que visitarSaida() saiba distinguir num de logico na hora de gerar print(res) vs. print("verdadeiro" if res else "falso").',
            'Para escolher entre AFD e AFN.',
            'Para pular a análise sintática.'
          ],
          correct: 1,
          optionNotes: [
            'Léxico já rodou muito antes.',
            'Correto! A Análise Semântica anota tipo_inferido na AST justamente para o Gerador de Código emitir a conversão adequada em mostre().',
            'Autômatos pertencem às fases iniciais.',
            'A AST só existe porque o sintático rodou.'
          ],
          explanation: 'A anotação semântica `tipo_inferido` na AST informa ao backend se o resultado booleano em Python (`True`/`False`) precisa ser impresso como `"verdadeiro"`/`"falso"` em Q?JO!.'
        }
      ]
    }
  ]
};
