// Banco expandido de questoes ENADE (5 alternativas A-E): Programacao - Compiladores (25)

export const BANCO_PROGRAMACAO = [
  {
    id: 'bq-prog-01',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Sobre os conceitos básicos de Linguagens Formais (Aula 01), qual afirmação distingue corretamente cadeia vazia (ε), linguagem vazia (∅) e fechos de Kleene/positivo sobre Σ = {0, 1}?',
    options: [
      'ε é um símbolo obrigatório do alfabeto Σ; logo |ε| = 1.',
      '∅ e {ε} são exatamente a mesma linguagem.',
      'Σ* contém ε (Σ⁰ = {ε}), enquanto Σ⁺ contém apenas cadeias de comprimento ≥ 1; ademais, {ε} possui 1 cadeia (de tamanho 0) e ∅ possui 0 cadeias.',
      'Se α = 110 e β = ab, a concatenação αβ é igual a βα.',
      'Toda linguagem finita requer um Autômato de Pilha porque não é regular.'
    ],
    correct: 2,
    optionNotes: [
      'ε é um conceito abstrato, não símbolo do alfabeto; |ε| = 0.',
      '{ε} tem cardinalidade 1; ∅ tem cardinalidade 0.',
      'Exato! Definições precisas da Aula 01.',
      'Concatenação não é comutativa (110ab ≠ ab110).',
      'Toda linguagem finita é regular (reconhecível por AFD!).'
    ],
    explanation: '|ε| = 0 e ε não faz parte de Σ. Σ* = Σ⁺ ∪ {ε}. Diferentemente de ∅ (nenhuma palavra), {ε} contém a palavra vazia.'
  },
  {
    id: 'bq-prog-02',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Classifique as três linguagens abaixo na Hierarquia de Chomsky conforme os exemplos da Aula 01:<br>L₁ = {0ᵏ | k é múltiplo de 2 ou 3} &nbsp;|&nbsp; L₂ = {0ⁿ1²ⁿ | n ≥ 1} &nbsp;|&nbsp; L₃ = {aⁿbᵐcᵏ | k = n · m}',
    options: [
      'L₁ Regular | L₂ Regular | L₃ Livre de Contexto.',
      'L₁ Regular | L₂ Livre de Contexto | L₃ Sensível ao Contexto (Não-LLC).',
      'L₁ Livre de Contexto | L₂ Não-LLC | L₃ Regular.',
      'Todas são Regulares porque usam alfabetos finitos.',
      'Todas exigem Máquina de Turing e nenhuma tem AFD/AP.'
    ],
    correct: 1,
    optionNotes: [
      'L₂ = {0ⁿ1²ⁿ} exige contagem ilimitada (AP), não é regular; L₃ envolve multiplicação k=n·m (não-LLC).',
      'Exato! Exemplos exatos dos slides da Aula 01.',
      'L₁ checa divisibilidade por 2 ou 3 com ciclo finito de 6 estados (Regular!).',
      'Alfabeto finito não torna uma linguagem regular.',
      'L₁ tem AFD e L₂ tem AP (desempilha um 0 a cada dois 1s).'
    ],
    explanation: 'Divisibilidade por constantes (L₁) é Regular; proporção linear 0ⁿ1²ⁿ (L₂) é LLC; multiplicação n·m (L₃) excede uma pilha (Não-LLC).'
  },
  {
    id: 'bq-prog-03',
    format: 'Cálculo & Traçado',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Dado o conjunto de estados Q = {q₀, q₁, q₂, q₃} de um AFN, quantos elementos existem em seu contradomínio P(Q) (conjunto das partes), e quais os dois requisitos para um AFD aceitar uma cadeia w?',
    options: [
      '|P(Q)| = 4 | Basta passar por um estado de F no meio da leitura.',
      '|P(Q)| = 16 (= 2⁴) | O AFD deve ler TODOS os símbolos da fita e terminar exatamente em um estado pertencente a F.',
      '|P(Q)| = 8 | Basta parar antes do último símbolo se já estiver em F.',
      '|P(Q)| = 24 | Deve visitar todos os estados de Q.',
      '|P(Q)| = 16 | Em AFD basta que 1 entre vários ramos chegue em F.'
    ],
    correct: 1,
    optionNotes: [
      '2⁴ = 16, e passar por F no meio sem terminar em F não aceita!',
      'Correto! Ambos os critérios de aceitação estão exatos e |P(Q)| = 2^|Q| = 16.',
      'É obrigatório consumir toda a fita.',
      '4! = 24 é permutação, não conjunto das partes.',
      'AFD tem apenas um único caminho determinístico, não ramos múltiplos.'
    ],
    explanation: 'O conjunto das partes tem 2^|Q| = 16 subconjuntos. Um AFD aceita w sse após consumir toda a entrada seu estado final está em F.'
  },
  {
    id: 'bq-prog-04',
    format: 'Diagnóstico de Código',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: `Analise o simulador de AFD da Aula 01 (<code>M6-Intro-AFND.pdf</code>):<br>
    <code>def afd(delta, q0, F, cadeia): estado = q0; for pos in range(len(cadeia)): c = cadeia[pos]; estado = delta[estado][c]; return estado in F</code><br><br>
    O que acontece se a <code>cadeia</code> for vazia (<code>""</code>), e o que ocorre se faltar um <em>trap state</em> em <code>delta</code> quando chega um símbolo inesperado?`,
    options: [
      'Com "" retorna sempre False; sem trap state corrige sozinho para q0.',
      'Com "" o laço roda 0 vezes e retorna (q0 in F) — aceita ε sse q0 ∈ F; sem trap state, delta[estado][c] lança KeyError em Python.',
      'Com "" entra em loop infinito.',
      'Converte automaticamente para AFN quando ocorre KeyError.',
      'Sempre retorna True para "".'
    ],
    correct: 1,
    optionNotes: [
      'Se q0 ∈ F, range(0) não executa e retorna True.',
      'Exato! Em um AFD formal δ: Q×Σ → Q é função total; na implementação Python, omitir transições de erro causa KeyError.',
      'range(0) termina imediatamente.',
      'Python lança KeyError.',
      'Só retorna True se q0 estiver em F.'
    ],
    explanation: 'Para cadeia vazia, o laço não executa e o retorno depende de q0 ∈ F. Sem trap state explícito, a busca no dicionário delta falha com KeyError.'
  },
  {
    id: 'bq-prog-05',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Na definição formal de um Autômato de Pilha <code>M = (Q, Σ, Γ, δ, q₀, F)</code> e no uso prático do JFLAP ensinado na Aula 01, qual alternativa está correta?',
    options: [
      'A pilha permite acesso aleatório a qualquer posição (O(1)) como um array.',
      'A pilha é infinita com acesso estrito LIFO (apenas topo); em JFLAP deve-se usar Empty String = Epsilon, Single Character Input em PDA e marcar o fundo da pilha com $.',
      'Γ é sempre igual a Σ e nunca pode ter símbolos extras como $.',
      'Transições (a, ε → b) leem b da fita e desempilham a.',
      'APs reconhecem {aⁿbⁿcⁿ} se tiverem dois estados iniciais.'
    ],
    correct: 1,
    optionNotes: [
      'Pilha é estritamente LIFO (acesso só ao topo).',
      'Exato! Reúne a formalização da 6-upla e todas as boas práticas do JFLAP da Aula 01.',
      'Γ (alfabeto da pilha) frequentemente inclui marcadores como $ que não estão em Σ.',
      'A notação (fita, desempilha → empilha) lê "a" da fita, não desempilha nada (ε) e empilha "b".',
      'Mais estados não mudam a limitação de 1 única pilha.'
    ],
    explanation: 'AP usa pilha LIFO infinita com alfabeto próprio Γ; no JFLAP usa-se Single Character Input, Epsilon e marcador de base $.'
  },
  {
    id: 'bq-prog-06',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Na Aula 01, por que a linguagem <code>L₃ = {aⁱbʲcᵏ | i, j, k ≥ 0 e (i = j ou i = k)}</code> é reconhecível por um Autômato de Pilha, apesar de ter duas possibilidades de igualdade?',
    options: [
      'Porque um AP possui duas pilhas independentes.',
      'Porque o AP usa não-determinismo logo após ler os "a"s (ou no início) para bifurcar em dois ramos: um compara a=b ignorando c, e outro mantém a na pilha ignorando b para comparar com c.',
      'Porque i=j ou i=k torna a linguagem regular.',
      'Porque k pode ser descartado sempre.',
      'Porque o topo da pilha armazena o produto j×k.'
    ],
    correct: 1,
    optionNotes: [
      'AP padrão tem apenas 1 pilha.',
      'Exato! O não-determinismo do AP permite explorar ambos os ramos (i=j e i=k) em paralelo.',
      'Contar i=j ou i=k não cabe em memória finita.',
      'Se i≠j e i=k, os "c"s são essenciais.',
      'A pilha guarda símbolos, não aritmética.'
    ],
    explanation: 'Como a condição é OU (i=j ou i=k), a união de duas LLCs é LLC e o AP não-determinístico bifurca para verificar uma das igualdades.'
  },
  {
    id: 'bq-prog-07',
    format: 'Asserção-Razão',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: `Sobre as etapas de um compilador apresentadas na Aula 02:<br><br>
    <strong>I.</strong> Análise Léxica, Análise Sintática e Análise Semântica formam o <em>Frontend</em> do compilador, sendo independentes da arquitetura de destino.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> Essas três etapas verificam apenas lexemas, gramática e coerência contextual da linguagem-fonte, gerando uma AST anotada que o <em>Backend</em> traduz depois para o alvo específico (como JavaScript ou Python).<br><br>
    Assinale a opção correta.`,
    options: [
      'As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.',
      'As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.',
      'A asserção I é verdadeira, e a II é falsa.',
      'A asserção I é falsa, e a II é verdadeira.',
      'As asserções I e II são falsas.'
    ],
    correct: 0,
    optionNotes: [
      'Correto! Divisão exata Frontend × Backend da Aula 02.',
      'II justifica diretamente por que o Frontend independe da máquina alvo.',
      'II é verdadeira.',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'O Frontend analisa a linguagem de entrada até a AST validada; o Backend gera código para a máquina/linguagem alvo.'
  },
  {
    id: 'bq-prog-08',
    format: 'Diagnóstico de Código',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Em uma linguagem <em>case-sensitive</em> cuja palavra reservada é <code>while</code> e identificadores seguem <code>[a-zA-Z_][a-zA-Z0-9_]*</code>, como o analisador léxico deve tokenizar <code>"WHILE whiles 2x"</code> (adotando a abordagem modular de 2x)?',
    options: [
      'WHILE (reservada) | whiles (erro léxico) | 2x (ID válido).',
      'IDENTIFICADOR("WHILE") | IDENTIFICADOR("whiles") | INTEIRO("2"), IDENTIFICADOR("x") (delegando o erro de "2x" ao sintático — ou lançando erro léxico imediato conforme design).',
      'Todos os três geram erro léxico imediato.',
      'WHILE e whiles viram tokens de laço WHILE.',
      '2x é aceito como INTEIRO("2x").'
    ],
    correct: 1,
    optionNotes: [
      'Em case-sensitive, WHILE ≠ while; whiles é ID válido; 2x começa com dígito.',
      'Exato! Casos de borda discutidos textualmente na Aula 02.',
      'WHILE e whiles são IDs perfeitamente válidos.',
      'Case-sensitive diferencia maiúsculas e exige correspondência exata do lexema inteiro.',
      'x não é dígito.'
    ],
    explanation: 'Case-sensitive trata WHILE e whiles como IDENTIFICADOR; 2x ou falha no léxico ou vira INTEIRO(2)+ID(x) para o sintático barrar.'
  },
  {
    id: 'bq-prog-09',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Por que um Analisador Léxico precisa de <em>lookahead</em> ao reconhecer operadores em linguagens de programação?',
    options: [
      'Para calcular expressões aritméticas durante a leitura.',
      'Para distinguir lexemas de 1 caractere de lexemas prefixados mais longos (ex.: "=" vs. "==", ">" vs. ">=", "<" vs. "<=") antes de fechar o token.',
      'Para construir a Tabela de Símbolos inteira antes da primeira linha.',
      'Para eliminar ambiguidade de dangling else.',
      'Para converter números inteiros para ponto flutuante.'
    ],
    correct: 1,
    optionNotes: [
      'Cálculo é feito só depois na execução/interpretação.',
      'Exato! Sem olhar o próximo caractere (lookahead), "=" encerraria prematuramente antes de perceber que era "==".',
      'Tabela de Símbolos pertence à Semântica.',
      'Dangling else é problema sintático.',
      'Léxico apenas classifica lexemas.'
    ],
    explanation: 'Quando um operador pode ter comprimento > 1 compartilhando prefixo (= e ==, > e >=), o léxico usa lookahead do caractere seguinte.'
  },
  {
    id: 'bq-prog-10',
    format: 'Cálculo & Traçado',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Dada a gramática da Aula 03 <code>G = ({A, B}, {0, 1, #}, R, A)</code> com <code>A → 0A1 | B</code> e <code>B → #</code>, qual cadeia pertence a L(G) e qual é sua derivação?',
    options: [
      '00#111, pois 0 e 1 são independentes.',
      '000#111, via A ⇒ 0A1 ⇒ 00A11 ⇒ 000A111 ⇒ 000B111 ⇒ 000#111.',
      '#01, via B ⇒ #01.',
      '0011, sem o símbolo #.',
      '0#01#, usando B duas vezes.'
    ],
    correct: 1,
    optionNotes: [
      'Cada regra A→0A1 adiciona um 0 à esquerda e um 1 à direita na mesma quantidade.',
      'Exato! Derivação exata do slide da Aula 03.',
      'B produz exclusivamente #.',
      'Toda derivação termina substituindo A por B → # no centro.',
      'Só há um não-terminal A por passo.'
    ],
    explanation: 'A linguagem gerada é {0ⁿ#1ⁿ | n ≥ 0}; para n = 3 obtém-se 000#111.'
  },
  {
    id: 'bq-prog-11',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Na Aula 03, compara-se Gramática Regular com Gramática Livre de Contexto (GLC). Qual forma de produção é PROIBIDA em uma Gramática Regular, mas PERMITIDA em uma GLC?',
    options: [
      'A → a',
      'A → aB',
      'A → ε',
      'A → 0A1 (símbolos terminais envolvendo a variável nos dois lados, ou múltiplos não-terminais no lado direito).',
      'S → aS'
    ],
    correct: 3,
    optionNotes: [
      'Permitida em Gramática Regular.',
      'Permitida em Gramática Regular (linear à direita).',
      'Permitida em Gramática Regular.',
      'Exato! Gramáticas Regulares aceitam apenas A→a, A→aB, A→Ba e A→ε; regras como A→0A1 exigem GLC.',
      'Permitida em Gramática Regular.'
    ],
    explanation: 'Gramáticas regulares permitem no máximo 1 não-terminal na extremidade (A→aB ou A→Ba); aninhamento central como A→0A1 pertence às GLCs.'
  },
  {
    id: 'bq-prog-12',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Por que a gramática <code>stmt → if expr then stmt | if expr then stmt else stmt | other</code> é considerada ambígua?',
    options: [
      'Porque não possui símbolos terminais.',
      'Porque para a cadeia "if E1 then if E2 then S1 else S2" existem duas árvores sintáticas diferentes: o "else S2" pode se ligar tanto ao "if E2" interno quanto ao "if E1" externo.',
      'Porque if e else são sempre inválidos na análise léxica.',
      'Porque contém recursão à esquerda.',
      'Porque não consegue gerar nenhum comando sem else.'
    ],
    correct: 1,
    optionNotes: [
      'Possui os terminais if, then, else, expr, other.',
      'Exato! Problema clássico do dangling else apresentado na Aula 03.',
      'São tokens válidos.',
      'O problema específico dessa gramática é ambiguidade do else pendente, não recursão à esquerda.',
      'A primeira produção gera comando sem else.'
    ],
    explanation: 'Uma gramática é ambígua quando uma mesma cadeia admite ≥ 2 árvores de derivação distintas, como o clássico dangling else.'
  },
  {
    id: 'bq-prog-13',
    format: 'Diagnóstico de Código',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: `Considere o método <code>proximoToken()</code> de <code>dinamica_sintatica_ini.py</code>:<br>
    <code>if self.posicao <= len(self.tokens) - 2: self.posicao += 1; self.tokenCorrente = self.tokens[self.posicao]</code><br><br>
    Qual é o efeito do trecho <code>len(self.tokens) - 2</code> no último passo de <code>analisar()</code>?`,
    options: [
      'Pula os dois últimos tokens de entrada.',
      'Permite avançar até o último índice válido (len - 1, onde está "EOF"); ao chamar comparar("EOF"), como posicao já está em len - 1, entra no else e define tokenCorrente = None sem causar IndexError.',
      'Sempre lança IndexError ao ler o último token.',
      'Reinicia o parser voltando para posição 0.',
      'Apaga o token EOF da lista.'
    ],
    correct: 1,
    optionNotes: [
      'Quando posicao == len - 2, ele soma 1 e chega exatamente a len - 1!',
      'Exato! Garante navegação segura até EOF e seta None quando EOF é consumido.',
      'A condição <= len - 2 existe justamente para evitar IndexError.',
      'Nunca volta para 0.',
      'A lista self.tokens permanece intacta.'
    ],
    explanation: 'Se posicao <= len - 2, incrementar leva no máximo a len - 1 (último item). Ao consumir esse último item, cai no else e coloca tokenCorrente = None.'
  },
  {
    id: 'bq-prog-14',
    format: 'Diagnóstico de Código',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: `Na gramática de <code>dinamica_sintatica_ini.py</code>:<br>
    <code>&lt;bloco&gt; ::= ABREBLOCO &lt;lista_atribuicao&gt; FECHABLOCO</code><br>
    <code>&lt;lista_atribuicao&gt; ::= &lt;atribuicao&gt; &lt;lista_atribuicao&gt; | ε</code><br>
    Se a entrada for <code>["ABREBLOCO", "FECHABLOCO", "EOF"]</code> (bloco vazio), o parser deve:`,
    options: [
      'Lançar erro sintático porque falta pelo menos uma atribuição.',
      'Aceitar sem erros: bloco() consome ABREBLOCO, lista_atribuicao() vê FECHABLOCO (não é ID), cai no caso ε retornando sem erro, e bloco() consome FECHABLOCO seguido de EOF.',
      'Entrar em recursão infinita dentro de lista_atribuicao().',
      'Lançar erro léxico.',
      'Criar um NoFolha para o ponto e vírgula.'
    ],
    correct: 1,
    optionNotes: [
      'A produção "| ε" permite zero atribuições.',
      'Exato! Traçado passo a passo do parser descendente recursivo com caso base ε.',
      'Só recursa se tokenCorrente == "ID".',
      'Tokens já estão validados.',
      'Não há ponto e vírgula nessa entrada.'
    ],
    explanation: 'Graças à alternativa ε em <lista_atribuicao>, um bloco vazio {} é aceito quando tokenCorrente não inicia <atribuicao>.'
  },
  {
    id: 'bq-prog-15',
    format: 'Cálculo & Traçado',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Converta a expressão infixa da Aula 06 <code>((3 - 1) * (5 / 2)) + 10</code> para Notação Polonesa Reversa (RPN / pós-ordem):',
    options: [
      '3 1 - 5 2 / * 10 +',
      '+ * - 3 1 / 5 2 10',
      '3 1 5 2 - * / 10 +',
      '3 - 1 * 5 / 2 + 10',
      '3 1 - 5 * 2 / 10 +'
    ],
    correct: 0,
    optionNotes: [
      'Correto! Exemplo literal da Aula 06: (3-1) → 3 1 -; (5/2) → 5 2 /; multiplica → *; soma 10 → 10 +.',
      'Essa é a notação pré-fixa.',
      'Ordem incorreta dos operadores.',
      'Essa continua sendo a forma infixa sem parênteses.',
      'Isso calcularia ((3-1)*5)/2 + 10.'
    ],
    explanation: 'Em pós-ordem visitamos subárvore esquerda (3 1 -), subárvore direita (5 2 /) e raiz (*), depois o operando direito 10 e a raiz (+).'
  },
  {
    id: 'bq-prog-16',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Na Aula 06, por que o professor escolheu a abordagem de apenas duas classes (<code>NoInterno(op, **kwargs)</code> e <code>NoFolha(op, valor, linha)</code>) em vez de criar uma classe Python diferente para cada não-terminal da linguagem W?',
    options: [
      'Porque Python não suporta mais de duas classes por arquivo.',
      'Para evitar a proliferação excessiva de dezenas de classes semelhantes (Alg, Declarations, VarDeclarationList...), centralizando atributos nomeados em um dicionário acessado via .get(k).',
      'Porque NoInterno substitui a necessidade de Analisador Léxico.',
      'Porque linguagens formais proíbem herança de classes.',
      'Para remover o atributo linha das folhas.'
    ],
    correct: 1,
    optionNotes: [
      'Python suporta qualquer quantidade de classes.',
      'Exato! Justificativa explícita dos slides da Aula 06.',
      'O léxico continua sendo a etapa 1.',
      'Não há proibição formal; é decisão de engenharia de software.',
      'NoFolha mantém explicitamente o atributo linha para mensagens de erro semântico!'
    ],
    explanation: 'Usar NoInterno com **kwargs e NoFolha com valor/linha simplifica enormemente a AST mantendo acesso flexível via .get(chave).'
  },
  {
    id: 'bq-prog-17',
    format: 'Diagnóstico de Código',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'No desafio da Linguagem de Robô (<code>ex_sintatico_arvore_desafio.py</code>), o método <code>rotina()</code> e <code>lista_acoes()</code> constroem uma lista encadeada na AST. Qual valor o campo <code>prox</code> recebe no último nó da rotina?',
    options: [
      'Uma string vazia "".',
      'None (retornado por lista_acoes() quando o tokenCorrente é TERMINAR, encerrando o encadeamento).',
      'Um nó NoFolha("EOF", "EOF", 0).',
      'Uma referência circular ao nó raiz rotina.',
      'O valor numérico 0.'
    ],
    correct: 1,
    optionNotes: [
      'Na saída esperada do desafio o fim da lista encadeada é prox=None.',
      'Correto! Assim como lista_atribuicao() em sintatico_arvore_completo.py, o caso ε retorna None.',
      'EOF é comparado em analisar(), não entra em prox.',
      'Árvores não devem conter ciclos.',
      'Usa None em Python.'
    ],
    explanation: 'Tanto em sintatico_arvore_completo.py quanto em ex_sintatico_arvore_desafio.py, o caso base ε da lista encadeada retorna None (prox=None).'
  },
  {
    id: 'bq-prog-18',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Qual afirmação distingue corretamente <strong>Semântica Estática</strong> de <strong>Semântica Dinâmica</strong> conforme a Aula 07?',
    options: [
      'Semântica Estática só existe em Python; Dinâmica só existe em C.',
      'Semântica Estática valida regras em tempo de compilação (ex.: C, Java); Semântica Dinâmica valida em tempo de execução (ex.: Python, Lisp, PHP).',
      'Semântica Estática verifica apenas espaços em branco e indentação.',
      'Semântica Dinâmica gera código Assembly diretamente na análise léxica.',
      'Ambas são padronizadas por um único autômato finito determinístico universal.'
    ],
    correct: 1,
    optionNotes: [
      'Exemplos estão invertidos.',
      'Exato! Definições e exemplos exatos da Aula 07.',
      'Espaços são tratados no léxico.',
      'Geração de código é backend.',
      'A Aula 07 ressalta o caráter artesanal da análise semântica, sem modelo único como AFD/GLC.'
    ],
    explanation: 'Linguagens estáticas (C, Java) checam tipos e declarações na compilação; dinâmicas (Python, PHP, Lisp) checam durante a execução.'
  },
  {
    id: 'bq-prog-19',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Qual das listas a seguir contém exclusivamente categorias de problemas tratados pela <strong>Análise Semântica</strong> (Aula 07)?',
    options: [
      'Parênteses desbalanceados, ponto e vírgula faltando e caractere "@" inválido.',
      'Declaração prévia de identificadores, compatibilidade de tipos, unicidade no escopo (redeclaração), variável não inicializada, break fora de laço e aridade de argumentos em função.',
      'Eliminação de recursão à esquerda e lookahead de "==".',
      'Associatividade de exponenciação e construção de trap state.',
      'Substituição de páginas LRU e rollover de millis().'
    ],
    correct: 1,
    optionNotes: [
      'Esses são erros sintáticos e léxicos ("@" inválido).',
      'Exato! Lista completa das 6 categorias ensinadas na Aula 07.',
      'São temas de sintático e léxico.',
      'São temas de AST/gramática e AFD.',
      'São temas de Computação/SO e Embarcados.'
    ],
    explanation: 'Escopo, declaração, unicidade, inicialização, coerência de tipos, break fora de laço e número/tipo de parâmetros são responsabilidades semânticas.'
  },
  {
    id: 'bq-prog-20',
    format: 'Diagnóstico de Código',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Na classe <code>AnalisadorSemantico</code> da dinâmica completa (<code>dinamica_semantico_completo.py</code>), o programa testa <code>x = w;</code> antes de <code>w</code> existir na tabela de símbolos. Qual exceção e mensagem são produzidas?',
    options: [
      'SyntaxError: token inválido w.',
      'SemanticException: O identificador "w" na linha ... não foi inicializado.',
      'KeyError silencioso ignorado pelo programa.',
      'SemanticException: O identificador "x" já foi declarado.',
      'ZeroDivisionError.'
    ],
    correct: 1,
    optionNotes: [
      'O erro é semântico, não sintático.',
      'Exato! Diferente de ex_semantico_desafio.py (que diz "não foi declarado"), na dinâmica sem bloco DECL a mensagem exata é "não foi inicializado".',
      'O código trata explicitamente verificando `if nome_dir not in self.tabela: raise SemanticException(...)`.',
      'O problema está em w (lado direito), não em redeclaração.',
      'Não há divisão.'
    ],
    explanation: 'Em dinamica_semantico_completo.py, variáveis nascem na atribuição; usar no lado direito sem existir antes gera SemanticException("... não foi inicializado").'
  },
  {
    id: 'bq-prog-21',
    format: 'Diagnóstico de Código',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'No desafio <code>ex_semantico_desafio.py</code> (bloco <code>DECL { var x; } INICIO { ... }</code>), qual será a saída ao processar <code>DECL { var x; var x; } INICIO { x = 10; }</code>?',
    options: [
      'Aceita normalmente sobrescrevendo x na tabela.',
      'Lança SemanticException: O identificador "x" na linha 3 já foi declarado.',
      'Lança erro sintático porque var só pode ser usada no bloco INICIO.',
      'Muda o tipo de x para bool.',
      'Ignora a segunda declaração em visitarListaDecl().'
    ],
    correct: 1,
    optionNotes: [
      'Unicidade no escopo proíbe redeclaração.',
      'Exato! Teste 2 exato de ex_semantico_desafio.py.',
      'var só pode ser usada em DECL.',
      'var não define bool.',
      'visitarListaDecl deve checar se o ID já existe em self.tabela e lançar SemanticException.'
    ],
    explanation: 'Durante visitarListaDecl(), encontrar um ID já presente em self.tabela dispara SemanticException acusando redeclaração.'
  },
  {
    id: 'bq-prog-22',
    format: 'Cálculo & Traçado',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Qual sequência de Código de 3 Endereços (sem otimização de reuso de temporários, conforme a Aula 08) representa a expressão <code>x = (2 * 3) % 4 * 5;</code>?',
    options: [
      '_TEMP1 = 2 * 3; _TEMP2 = _TEMP1 % 4; _TEMP3 = _TEMP2 * 5; x = _TEMP3',
      '_TEMP1 = 4 * 5; _TEMP2 = 2 * 3; _TEMP3 = _TEMP2 % _TEMP1; x = _TEMP3',
      '_TEMP1 = 3 % 4; _TEMP2 = 2 * _TEMP1; x = _TEMP2 * 5',
      'x = 2 * 3 % 4 * 5',
      '_TEMP1 = 2 * 3 % 4; x = _TEMP1 * 5'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Exemplo 2 da Aula 08 (com int(_TEMP1 % 4) no slide): parênteses garantem 2*3 primeiro, depois % 4 (associatividade à esquerda de OPMUL) e depois * 5.',
      'Invertendo a ordem violaria que % e * têm mesma precedência e associam à esquerda.',
      'Ignorou os parênteses em (2 * 3).',
      'Não é código de 3 endereços.',
      '3 endereços aceita no máximo 1 operador por linha.'
    ],
    explanation: '(2*3)%4*5 em associatividade à esquerda: primeiro 2*3 (_TEMP1), depois _TEMP1 % 4 (_TEMP2), depois _TEMP2 * 5 (_TEMP3) e atribui a x.'
  },
  {
    id: 'bq-prog-23',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Por que o Código de 3 Endereços (TAC) usa no máximo 3 operandos por linha (<code>X = Y op Z</code>) e é gerado percorrendo a AST em pós-ordem?',
    options: [
      'Porque Python não permite linhas com mais de 3 variáveis.',
      'Porque aproxima-se da estrutura simples de Assembly, facilita otimizações independentes da máquina e a visita em pós-ordem sobre a AST garante automaticamente a precedência sem precisar de parênteses.',
      'Porque TAC serve apenas para expressões booleanas sem números.',
      'Porque a AST guarda apenas nós em pré-ordem.',
      'Para obrigar o uso de ponteiros manuais em Python.'
    ],
    correct: 1,
    optionNotes: [
      'Python aceita expressões longas; o motivo é arquitetura de compiladores.',
      'Exato! Vantagens listadas na Aula 08.',
      'TAC suporta aritmética, relacional, lógica e controle.',
      'Pós-ordem avalia operandos antes do operador.',
      'Não usa ponteiros manuais.'
    ],
    explanation: 'Gerar TAC em pós-ordem na AST resolve subárvores filhas em temporários antes de aplicar o operador pai, eliminando parênteses e aproximando da máquina.'
  },
  {
    id: 'bq-prog-24',
    format: 'Diagnóstico de Código',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'No código de <code>transpilador_qjo_python.py</code>, como <code>visitarCondicional(no_cond)</code> gera a indentação correta dos blocos <code>q?</code> e <code>senao</code> em Python?',
    options: [
      'Usa chaves { } igual ao Q?JO!.',
      'Emite "if {cond_temp}:", incrementa self.nivel_indentacao += 1 ao visitar bloco_se e decrementa de volta; se bloco_senao existir, emite "else:" e repete o incremento/decremento.',
      'Coloca todos os comandos na mesma linha separados por ";".',
      'Usa tabulações aleatórias.',
      'Ignora o bloco senao porque Python não tem else.'
    ],
    correct: 1,
    optionNotes: [
      'Python usa indentação por espaços (4 espaços × nivel_indentacao).',
      'Exato! Lógica exata de visitarCondicional() e _emitir() em transpilador_qjo_python.py.',
      'Não suportaria blocos aninhados em Python.',
      '_emitir() usa exatamente `"    " * self.nivel_indentacao`.',
      'visitarCondicional trata explicitamente bloco_senao quando não é None.'
    ],
    explanation: 'GeradorCodigo controla blocos Python via self.nivel_indentacao (4 espaços por nível), incrementando antes de visitar bloco_se/bloco_senao e decrementando após.'
  },
  {
    id: 'bq-prog-25',
    format: 'Cálculo & Traçado',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: 'Qual a vantagem de usar <code>int(esq / dir)</code> em vez de <code>esq // dir</code> ao transpilar a divisão de inteiros negativos de Q?JO! (ex.: <code>-7 / 2</code>) para Python?',
    options: [
      'int(-7 / 2) resulta em -3 (truncamento em direção ao zero, padrão C/Java/JS), enquanto -7 // 2 em Python resulta em -4 (floor em direção a −∞).',
      'int(-7 / 2) resulta em -3.5 com ponto flutuante.',
      'Não há nenhuma diferença entre int(a/b) e a//b em Python.',
      'int(a/b) evita divisão por zero automaticamente.',
      'a//b sempre retorna string em Python.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Detalhe sutil explícito no transpilador_qjo_python.py da Aula 08.',
      'int() remove a parte fracionária deixando -3 inteiro.',
      'Para positivos são iguais; para negativos divergem (-3 vs -4)!',
      'Divisão por zero ainda ocorre se dir == 0.',
      '// retorna número, não string.'
    ],
    explanation: 'int(esq / dir) trunca em direção ao zero (matching C/JS), ao passo que // em Python arredonda para baixo (−∞).'
  }
];
