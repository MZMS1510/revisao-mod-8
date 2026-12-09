// Banco de Questoes Estilo ENADE (160 Objetivas A-E + 10 Discursivas: 5 Matematica + 5 Computacao)
import { BANCO_COMPUTACAO, BANCO_EMBARCADOS } from './banco/banco-computacao-embarcados.js';
import { BANCO_PROGRAMACAO } from './banco/banco-programacao.js';
import { BANCO_MATEMATICA } from './banco/banco-matematica.js';
import { BANCO_DESIGN, BANCO_NEGOCIOS, BANCO_LIDERANCA } from './banco/banco-humanas.js';

const ENADE_BASE_OBJECTIVES = [
  // =========================================================================
  // COMPUTAÇÃO (5 questões)
  // =========================================================================
  {
    id: 'en-comp-1',
    format: 'Asserção-Razão',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: `Um estudante está decidindo se grava as rotinas de terapia ocupacional no microcontrolador RP2040 em formato de bytecode interpretado ou compilado nativamente na flash, sabendo que cada passo da rotina humana dura cerca de 40 segundos (160 s no total) enquanto a CPU gasta 57,6 µs no modo interpretado e 5,76 µs no nativo.<br><br>
    <strong>I.</strong> Pela Lei de Amdahl, acelerar a execução da rotina na CPU em 10× produz um ganho global praticamente nulo no tempo total da atividade humana.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> A fração do tempo total ocupada pelo processamento da CPU é da ordem de 10⁻⁷, fazendo o teto assintótico de speedup global tender a ~1,0000003× mesmo que o processador ficasse infinitamente rápido.<br><br>
    A respeito dessas duas asserções, assinale a opção correta.`,
    options: [
      'As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.',
      'As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.',
      'A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.',
      'A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.',
      'As asserções I e II são proposições falsas.'
    ],
    correct: 0,
    optionNotes: [
      'Correto! Esse é exatamente o Exercício 1 de S02 ("O gargalo é a pessoa"): F = 57,6 µs / 160 s ≈ 3,6×10⁻⁷, logo a decisão nativo × bytecode não se justifica por velocidade.',
      'II explica matematicamente I pela Lei de Amdahl.',
      'II é totalmente verdadeira (teto 1/(1−F) ≈ 1,00000036).',
      'Ambas são verdadeiras.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'Pela Lei de Amdahl, Speedup = 1 / ((1 − F) + F/S). Como F ≈ 3,6×10⁻⁷, o ganho global é desprezível; a escolha entre bytecode e nativo deve basear-se em atualização, memória e segurança.'
  },
  {
    id: 'en-comp-2',
    format: 'Afirmações I-III',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: `Sobre hierarquia de memória, caches e segurança em microarquitetura, analise as afirmações a seguir:<br><br>
    <strong>I.</strong> Em uma memória cache com política <em>write-back</em> e protocolo MESI em processador multicore, se um núcleo altera uma variável em sua L1 (estado Modified), a L3 e a DRAM podem manter temporariamente o valor antigo sem comprometer a coerência para os demais núcleos.<br>
    <strong>II.</strong> Se o enunciado de um problema informa que o tempo de acerto na L1 é de 2 ciclos e que o tempo <em>total</em> gasto quando ocorre uma falta é de 52 ciclos, então o valor a ser multiplicado pela taxa de falta na fórmula do AMAT é 52 ciclos.<br>
    <strong>III.</strong> A execução especulativa desfaz alterações nos registradores e na memória arquitetural quando um desvio é previsto errado, mas efeitos residuais em cache e TLB podem vazar dados por canal lateral de tempo (Spectre).<br><br>
    É correto o que se afirma em:`,
    options: [
      'I, apenas.',
      'II, apenas.',
      'I e III, apenas.',
      'II e III, apenas.',
      'I, II e III.'
    ],
    correct: 2,
    optionNotes: [
      'III também é verdadeira.',
      'II é falsa: todo acesso já paga os 2 ciclos de acerto, portanto a penalidade adicional da falta é 52 − 2 = 50 ciclos.',
      'Perfeito! I (MESI/write-back) e III (Spectre/estado microarquitetural) são verdadeiras; II cai na armadilha clássica do AMAT.',
      'II é falsa.',
      'II é falsa.'
    ],
    explanation: 'Em MESI, linhas Modified na L1 suprem leituras de outros núcleos antes de irem à RAM. No AMAT, penalidade = t_total_falta − t_acerto (50, não 52).'
  },
  {
    id: 'en-comp-3',
    format: 'Estudo de Caso',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: `Em um pipeline clássico de 5 estágios (IF, ID, EX, MEM, WB) com adiantamento (<em>forwarding</em>) habilitado, o compilador gerou a sequência:<br>
    <code>1: lw t0, 0(a0) &nbsp;|&nbsp; 2: andi t1, t0, 255 &nbsp;|&nbsp; 3: addi a0, a0, 4 &nbsp;|&nbsp; 4: slli t1, t1, 2</code><br><br>
    Um engenheiro propõe mover a instrução 3 para cima a fim de eliminar bolhas. Qual análise técnica está CORRETA?`,
    options: [
      'A instrução 3 deve ser movida para ANTES da instrução 1, eliminando todas as dependências.',
      'A instrução 3 deve ser movida para ENTRE a 1 e a 2: elimina a bolha Load-Use entre 1 e 2 e não pode subir acima de 1 por causa de antidependência WAR em a0.',
      'Não há bolha entre 1 e 2 porque o adiantamento elimina 100% das bolhas Load-Use.',
      'Mover a instrução 3 para o final (depois da 4) reduz o total para 6 ciclos.',
      'Renomear t0 na instrução 2 resolve a dependência verdadeira RAW entre 1 e 2.'
    ],
    correct: 1,
    optionNotes: [
      'Mover 3 antes de 1 violaria a antidependência WAR em a0 (1 lê o endereço antigo de a0 antes de 3 somar 4!).',
      'Exato! Entre 1 e 2 há Load-Use (1 bolha com forwarding); 3 entre 1 e 2 preenche o slot e preserva a ordem de leitura/escrita de a0.',
      'Load-Use ainda tem 1 bolha com forwarding porque o dado só sai ao fim de MEM.',
      'Mover para o fim mantém a bolha entre 1 e 2.',
      'Renomeação de registradores não elimina dependências verdadeiras (RAW).'
    ],
    explanation: 'A instrução 1 lê a0 e a 3 escreve em a0 (WAR), impedindo 3 de subir antes de 1. Colocar 3 logo após 1 elimina a bolha Load-Use entre 1 e 2.'
  },
  {
    id: 'en-comp-4',
    format: 'Afirmações I-III',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: `Analise as proposições sobre sincronização, threads e deadlocks em Sistemas Operacionais:<br><br>
    <strong>I.</strong> A diferença essencial entre um mutex e um semáforo binário é a propriedade: apenas a thread que travou o mutex deve destravá-lo, enquanto um semáforo não tem dono e pode receber <code>UP</code> a partir de outra thread ou de uma interrupção (ISR).<br>
    <strong>II.</strong> Em um grafo de alocação de recursos, a existência de qualquer ciclo fechado garante matematicamente que o sistema já está em deadlock, independentemente da quantidade de instâncias de cada recurso.<br>
    <strong>III.</strong> No modelo de threads em modo usuário (N:1), se uma única thread realizar uma chamada bloqueante ao kernel, todas as demais threads do mesmo processo ficam impedidas de executar até o retorno da chamada.<br><br>
    Está correto o que se afirma em:`,
    options: [
      'I, apenas.',
      'II, apenas.',
      'I e III, apenas.',
      'II e III, apenas.',
      'I, II e III.'
    ],
    correct: 2,
    optionNotes: [
      'III também está correta.',
      'II é falsa: com múltiplas instâncias por recurso, um ciclo é condição necessária, mas NÃO suficiente para deadlock.',
      'Correto! I (posse do mutex vs. semáforo sem dono) e III (limitação do modelo N:1) são exatas.',
      'II é falsa.',
      'II é falsa.'
    ],
    explanation: 'Ciclo em grafo só garante deadlock se todo recurso do ciclo tiver instância única. Mutex tem dono; semáforo não tem. Em N:1 o kernel enxerga apenas um fluxo de execução.'
  },
  {
    id: 'en-comp-5',
    format: 'Estudo de Caso',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: `Um servidor embarcado com Linux possui working set ativo de 128 MiB e sofreu uma queda de desempenho de mais de 1.000× ao ser limitado a 64 MiB de RAM. Paralelamente, ao avaliar políticas de paginação com 3 frames na cadeia <code>2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2</code>, observou-se diferença entre FIFO e LRU. Qual alternativa descreve corretamente esses dois fenômenos?`,
    options: [
      'O colapso de 1.000× chama-se Anomalia de Belady; na cadeia dada, FIFO gera 7 faltas e LRU gera 9 faltas.',
      'O colapso chama-se Thrashing (excesso de page faults ao disco de ~37 µs por o working set não caber na RAM); na cadeia dada, FIFO gera 9 faltas e LRU gera 7 faltas.',
      'O colapso ocorre porque a TLB foi desabilitada; FIFO e LRU sempre geram o mesmo número de faltas.',
      'O colapso chama-se Starvation; resolver com Round-Robin de fatia 1 ms elimina o acesso a disco.',
      'Para resolver o problema de 64 MiB de RAM basta trocar páginas de 4 KiB por paginação em FIFO.'
    ],
    correct: 1,
    optionNotes: [
      'Confundiu Thrashing com Belady e inverteu as contagens (FIFO=9, LRU=7).',
      'Exato! Valores exatos da Aula S05: Thrashing (>1000× pior quando 64 MiB < 128 MiB working set) e FIFO 9 faltas vs. LRU 7 faltas.',
      'TLB reduz custo de tradução, mas não cria memória física.',
      'Escalonamento de CPU não cria frames de RAM.',
      'FIFO tende a piorar ainda mais (inclusive podendo sofrer Belady).'
    ],
    explanation: 'Quando o working set excede a RAM ocorre Thrashing. Na sequência clássica com 3 frames, LRU aproveita localidade temporal e obtém 7 faltas contra 9 da FIFO.'
  },

  // =========================================================================
  // PROGRAMAÇÃO - COMPILADORES (5 questões)
  // =========================================================================
  {
    id: 'en-prog-1',
    format: 'Afirmações I-III',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: `Considere a Hierarquia de Chomsky e o poder expressivo dos autômatos estudados na disciplina de Compiladores:<br><br>
    <strong>I.</strong> Todo Autômato Finito Não-Determinístico (AFN), mesmo utilizando transições vazias (ε), reconhece exatamente a mesma classe de linguagens que um Autômato Finito Determinístico (AFD).<br>
    <strong>II.</strong> Todo Autômato de Pilha Determinístico tem o mesmo poder computacional de um Autômato de Pilha Não-Determinístico, bastando remover as transições ε.<br>
    <strong>III.</strong> A linguagem <code>L = {aⁿbⁿcⁿ | n ≥ 1}</code> não é reconhecida por Autômatos de Pilha, análogo ao motivo pelo qual a Análise Sintática sozinha não garante verificações contextuais como declaração prévia de variáveis.<br><br>
    É correto o que se afirma em:`,
    options: [
      'I, apenas.',
      'II, apenas.',
      'I e III, apenas.',
      'II e III, apenas.',
      'I, II e III.'
    ],
    correct: 2,
    optionNotes: [
      'III também é verdadeira.',
      'II é falsa: APs determinísticos NÃO reconhecem todas as LLCs (ex.: {wwᴿ}).',
      'Correto! AFN ≡ AFD (Regulares), mas AP não-determinístico > AP determinístico; e {aⁿbⁿcⁿ} fica fora das LLCs.',
      'II é falsa.',
      'II é falsa.'
    ],
    explanation: 'AFNs e AFDs equivalem (Linguagens Regulares), porém AP não-determinístico é estritamente mais forte que o determinístico. {aⁿbⁿcⁿ} exige Análise Semântica / modelo mais poderoso.'
  },
  {
    id: 'en-prog-2',
    format: 'Asserção-Razão',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: `Considere o trecho de código <code>x = if</code> submetido a um compilador cuja palavra reservada é <code>if</code> (case-sensitive) e cuja atribuição usa <code>=</code>.<br><br>
    <strong>I.</strong> O Analisador Léxico aceita o trecho <code>x = if</code> sem lançar erro léxico, devolvendo os tokens <code>ID("x")</code>, <code>ATRIBUICAO("=")</code> e <code>IF("if")</code>.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> A Análise Léxica opera no nível das Linguagens Regulares validando apenas cada lexema isoladamente (<code>L₂ ⊆ L₁</code>), cabendo exclusivamente ao Analisador Sintático verificar se a ordem dos tokens obedece à gramática.<br><br>
    Assinale a alternativa correta.`,
    options: [
      'As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.',
      'As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.',
      'A asserção I é verdadeira, e a II é falsa.',
      'A asserção I é falsa, e a II é verdadeira.',
      'As asserções I e II são falsas.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Esse é o exemplo clássico da Aula 02 do Prof. Resina sobre o limite entre Análise Léxica e Sintática.',
      'II justifica diretamente por que o léxico não barra erros de ordem entre tokens válidos.',
      'II é verdadeira.',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'O léxico agrupa lexemas válidos em objetos Token(tipo, valor, linha); rejeitar construções gramaticalmente inválidas como "x = if" é papel do Sintático.'
  },
  {
    id: 'en-prog-3',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: `Na Aula 06 sobre construção de Árvores Sintáticas Abstratas (AST) por descida recursiva, para evitar recursão à esquerda e preservar a associatividade correta de expressões aritméticas, comparam-se duas estratégias:<br>
    - <code>expr() → term() → expr2(esq)</code> para <code>+</code> e <code>−</code><br>
    - <code>powTerm()</code> construindo <code>NoInterno('^', esq, dir)</code> após a chamada recursiva à direita<br><br>
    Se aplicarmos essas implementações às expressões <code>E₁ = 10 − 4 − 2</code> e <code>E₂ = 2 ^ 3 ^ 2</code>, os valores avaliados pelas ASTs resultantes serão, respectivamente:`,
    options: [
      '4 e 64',
      '8 e 512',
      '4 e 512',
      '8 e 64',
      '4 e 12'
    ],
    correct: 2,
    optionNotes: [
      '64 viria de (2^3)^2 (associatividade à esquerda), mas powTerm associa à direita.',
      '8 viria de 10−(4−2) (associatividade à direita), mas expr2(esq) associa à esquerda.',
      'Perfeito! expr2(esq) gera (10 − 4) − 2 = 4; powTerm() gera 2 ^ (3 ^ 2) = 2 ^ 9 = 512.',
      'Inverteu as duas associatividades.',
      '2^(3^2) = 2^9 = 512, não 12.'
    ],
    explanation: 'Passar o nó acumulado `esq` para expr2(esq) garante associatividade à esquerda: (10−4)−2 = 4. Criar o nó na volta da recursão de powTerm() garante associatividade à direita: 2^(3^2) = 512.'
  },
  {
    id: 'en-prog-4',
    format: 'Estudo de Caso',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: `Considere o Analisador Semântico da Aula 07 (<code>ex_semantico_desafio.py</code>) com a gramática <code>DECL { var ID ; ... } INICIO { ID = (ID | INT) ; ... }</code> e tabela de símbolos <code>self.tabela</code>. Para o programa:<br>
    <code>DECL { var x; var y; } INICIO { x = 10; z = x; }</code><br>
    Qual comportamento está alinhado ao analisador implementado no curso?`,
    options: [
      'O código é aceito porque a atribuição z = x cria z dinamicamente na tabela de símbolos.',
      'O código falha na Análise Léxica porque z não é válido.',
      'O analisador visita primeiro lista_decl registrando x e y na tabela; ao visitar lista_cmd, aceita x = 10 e lança SemanticException em z = x indicando que "z" não foi declarado.',
      'O analisador lança erro sintático por falta do token EOF após x = 10.',
      'O código só falha se z aparecer à direita da atribuição (ex.: x = z).'
    ],
    correct: 2,
    optionNotes: [
      'No desafio da Aula 07, declarações prévias são obrigatórias em DECL.',
      'z é um ID lexicamente válido.',
      'Exato! Teste 3 de ex_semantico_desafio.py verifica exatamente variável não declarada à esquerda (z = 5).',
      'Sintaticamente está válido.',
      'Tanto lado esquerdo (Teste 3) quanto lado direito (Teste 4) precisam estar declarados em self.tabela.'
    ],
    explanation: 'Em ex_semantico_desafio.py, visitarListaDecl popula self.tabela; em visitarAtribuicao exige-se que tanto o ID da esquerda quanto o eventual ID da direita constem na tabela.'
  },
  {
    id: 'en-prog-5',
    format: 'Análise Técnica',
    subjectId: 'programacao',
    subjectName: 'Programação',
    subjectColor: '#8b5cf6',
    prompt: `No transpilador Q?JO! → Python da Aula 08 (<code>transpilador_qjo_python.py</code>), dada a instrução Q?JO!:<br>
    <code>num r = (20 / 3) * (5 % 2); mostre(r == 6 && verdadeiro);</code><br>
    Assinale a alternativa que reproduz fielmente as regras da classe <code>GeradorCodigo</code> vistas em aula:`,
    options: [
      'Usa // para divisão inteira, mantém && em Python e preserva _TEMP acumulados entre comandos sem zerar.',
      'Zera self.contador_temp = 0 em cada comando, traduz "/" para int(esq / dir), traduz "&&" para "and", "verdadeiro" para "True" e em mostre() usa print("verdadeiro" if res else "falso") quando tipo_inferido == "logico".',
      'Traduz mostre() sempre como print(res), imprimindo "True" na tela do usuário.',
      'Avalia a AST em pré-ordem, gerando parênteses no código de 3 endereços.',
      'Substitui todas as variáveis por índices numéricos em pilha LIFO.'
    ],
    correct: 1,
    optionNotes: [
      'transpilador_qjo_python.py usa int(esq / dir) (não //), traduz && para and, e zera contador_temp a cada comando!',
      'Correto! Reproduz fielmente todas as regras exatas de transpilador_qjo_python.py.',
      'Para tipo_inferido == "logico", o gerador emite print("verdadeiro" if res else "falso").',
      'TAC é gerado em pós-ordem e não usa parênteses.',
      'TAC usa variáveis temporárias nomeadas (_TEMP1, _TEMP2...).'
    ],
    explanation: 'Na geração de código Q?JO! → Python, contador_temp reinicia por comando, "/" gera int(esq/dir), operadores lógicos viram and/or e mostre() converte booleanos para "verdadeiro"/"falso".'
  },

  // =========================================================================
  // MATEMÁTICA - CRIPTOGRAFIA (5 questões)
  // =========================================================================
  {
    id: 'en-mat-1',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: `Sobre a Cifra Afim <code>E(K, M) = (aM + b) mod 26</code> em ℤ₂₆ e o Algoritmo de Euclides, considere os pares de chaves abaixo. Quantas afirmações estão CORRETAS?<br><br>
    (1) A chave <code>K = (13, 5)</code> não gera função bijetora em ℤ₂₆, pois embora 13 seja primo, <code>mdc(13, 26) = 13 ≠ 1</code>.<br>
    (2) Para <code>K = (7, 3)</code>, cujo inverso é <code>7⁻¹ ≡ 15 (mod 26)</code>, decriptar <code>C = 17 ("R")</code> exige calcular <code>15·(17 − 3) mod 26</code> (subtrair <code>b</code> antes de multiplicar por <code>a⁻¹</code>).<br>
    (3) O espaço total de chaves válidas da Cifra Afim módulo 26 é 312.<br><br>
    Assinale a opção correta:`,
    options: [
      'Nenhuma das três.',
      'Apenas (1).',
      'Apenas (1) e (2).',
      'Apenas (2) e (3).',
      'Todas as três: (1), (2) e (3).'
    ],
    correct: 4,
    optionNotes: [
      'Todas as três são exatamente os pontos-chave da Semana 6.',
      '(2) e (3) também são verdadeiras.',
      '(3) também é verdadeira: 12 valores válidos para a × 26 valores para b = 312.',
      '(1) também é verdadeira.',
      'Perfeito! (1) mdc(13,26)=13 (pegadinha clássica); (2) inversa na ordem contrária f⁻¹∘g⁻¹ dá 15·14 = 210 ≡ 2 ("C"); (3) 12×26 = 312 chaves.'
    ],
    explanation: 'Em ℤ₂₆, apenas os 12 ímpares ≠ 13 são invertíveis. Logo há 12×26 = 312 chaves e a decriptação aplica primeiro −b e depois ×a⁻¹.'
  },
  {
    id: 'en-mat-2',
    format: 'Asserção-Razão',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: `Para garantir 128 bits de segurança contra ataques genéricos de colisão em um protocolo de integridade, um arquiteto especifica o algoritmo SHA-256 (resumos de 256 bits) em vez de um hash fictício de 128 bits.<br><br>
    <strong>I.</strong> Um resumo de 256 bits (64 dígitos hexadecimais) oferece segurança genérica de ~2¹²⁸ operações contra colisões, enquanto um resumo de 128 bits cairia para ~2⁶⁴ operações.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> Pelo Paradoxo do Aniversário, o número de pares possíveis cresce quadraticamente com a quantidade de mensagens testadas, reduzindo o custo genérico de encontrar uma colisão qualquer de 2ⁿ para aproximadamente 2ⁿ/².<br><br>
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
      'Correto! Para segurança de s bits contra colisão, exige-se n = 2s bits de resumo (256 bits → 2¹²⁸ operações; 64 dígitos hex).',
      'II justifica diretamente a necessidade de dobrar o número de bits.',
      'II é verdadeira (q(q−1)/2 pares).',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'Pelo Paradoxo do Aniversário, colisões custam ~2^(n/2) tentativas. Assim, 128 bits de segurança contra colisão exigem 256 bits de resumo (64 dígitos hex).'
  },
  {
    id: 'en-mat-3',
    format: 'Afirmações I-III',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: `Sobre construções de autenticação de mensagens baseadas em hash (MAC e HMAC), avalie as afirmações:<br><br>
    <strong>I.</strong> A construção ingênua <code>H(K || M)</code> sobre uma função de hash em cadeia Merkle-Damgård é vulnerável ao ataque de extensão de comprimento porque o resumo publicado revela o último estado interno <code>hₖ</code> da cadeia.<br>
    <strong>II.</strong> No <code>HMAC(K, M) = H(K₂ || H(K₁ || M))</code>, o hash externo esconde o estado final do hash interno, impedindo que Mallory estenda a mensagem sem conhecer <code>K</code>.<br>
    <strong>III.</strong> Por usar chave secreta compartilhada entre Alice e Bob, o HMAC garante tanto confidencialidade do texto quanto irretratabilidade jurídica perante um terceiro (juiz).<br><br>
    É correto o que se afirma em:`,
    options: [
      'I, apenas.',
      'III, apenas.',
      'I e II, apenas.',
      'II e III, apenas.',
      'I, II e III.'
    ],
    correct: 2,
    optionNotes: [
      'II também é verdadeira.',
      'III é falsa nos dois pontos: HMAC NÃO cifra (sem sigilo) e NÃO dá irretratabilidade perante juiz (Alice e Bob têm a mesma chave).',
      'Exato! I e II explicam a motivação do HMAC; III traz as duas limitações clássicas cobradas em prova.',
      'III é falsa.',
      'III é falsa.'
    ],
    explanation: 'HMAC bloqueia extensão de comprimento escondendo o estado interno com a segunda passada, mas não cifra a mensagem nem fornece não repúdio perante terceiros.'
  },
  {
    id: 'en-mat-4',
    format: 'Asserção-Razão',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: `Considere uma cifra de Feistel de 16 rodadas cuja função de rodada é definida como <code>F(R, K) = R AND K</code> (operação bitwise AND, sabidamente não injetora).<br><br>
    <strong>I.</strong> Apesar de a função <code>F</code> possuir diversas colisões e não admitir inversa, a cifra de Feistel continua perfeitamente reversível (bijetora) para qualquer chave.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> A metade direita <code>Rᵢ₋₁</code> é copiada intacta para <code>Lᵢ</code>, permitindo que o processo de decriptação recalcule <code>F</code> novamente no sentido direto usando <code>Lᵢ</code> e desfaça o mascaramento aplicando <code>(Lᵢ₋₁ ⊕ F) ⊕ F = Lᵢ₋₁</code>.<br><br>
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
      'Correto! Esse é o teorema central da Semana 9 do Prof. Mundim.',
      'II é a demonstração exata de I.',
      'II é verdadeira.',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'Na rede de Feistel nunca se inverte F: R passa intacto para o outro lado, permitindo recalcular F na volta e cancelar a máscara por XOR.'
  },
  {
    id: 'en-mat-5',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: `Comparando os padrões de criptografia simétrica DES (1977) e AES (2001) estudados na Semana 9, assinale a alternativa INTEIRAMENTE correta:`,
    options: [
      'DES usa bloco de 64 bits, chave efetiva de 56 bits (após PC-1 descartar 8 bits de paridade) e 16 rodadas Feistel; AES usa bloco de 128 bits, chaves de 128/192/256 bits e rede SPN, exigindo estágios inversos na decriptação.',
      'DES e AES são ambos cifras de Feistel e decriptam usando exatamente o mesmo circuito da encriptação com subchaves invertidas.',
      'AES usa matriz de estado 4×4 bytes com 16 rodadas fixas e chave efetiva de 56 bits.',
      'Uma cifra de bloco ideal para blocos de 64 bits exigiria apenas 64 bits de chave.',
      'No AES, todos os 4 estágios da rodada (substituir bytes, permutar bytes, misturar colunas e AddRoundKey) utilizam diretamente a subchave da rodada.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Reúne todas as diferenças exatas da tabela comparativa de S09.',
      'AES é SPN (não Feistel) e requer estágios inversos na ordem contrária.',
      'AES tem 10, 12 ou 14 rodadas conforme chaves de 128, 192 ou 256 bits.',
      'Cifra ideal para n=64 bits exigiria n·2ⁿ = 64·2⁶⁴ = 2⁷⁰ bits!',
      'Apenas AddRoundKey usa a subchave da rodada.'
    ],
    explanation: 'DES é Feistel (64b bloco, 56b chave efetiva, 16 rodadas, mesmo circuito na volta). AES é SPN (128b bloco, 128/192/256b, 10/12/14 rodadas, estágios inversos na volta).'
  },

  // =========================================================================
  // EMBARCADOS (3 questões)
  // =========================================================================
  {
    id: 'en-emb-1',
    format: 'Análise Técnica',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: `Ao migrar o firmware de um Arduino Nano de <code>bloqueante.ino</code> para <code>nao_bloqueante.ino</code> na Instrução 1, qual conjunto de práticas garante simultaneamente resposta imediata do botão em D2, segurança contra overflow do timer e proteção contra linhas seriais malformadas?`,
    options: [
      'Usar while(true) até chegar "\\n", usar delay(30) para debounce e comparar millis() >= ultimoPisca + intervalo.',
      'Ler Serial.available() sem travar com bufferSerial.reserve(32) e limite TAMANHO_MAX_LINHA=32 (ERR LINHA_LONGA), usar subtração unsigned long (agora - ultimo >= intervalo) e debounce de 30 ms emitindo EVT BTN DOWN/UP.',
      'Configurar pino D2 como OUTPUT e conectar diretamente em 5 V.',
      'Usar polling READ BTN a cada 10 ms sem debounce.',
      'Concatenar strings ilimitadas na RAM e chamar Serial.flush() no loop().'
    ],
    correct: 1,
    optionNotes: [
      'while(true) bloqueia, delay(30) trava e somar ultimoPisca + intervalo falha no rollover de 49,7 dias.',
      'Exato! Contém todos os pilares do nao_bloqueante.ino da Instrução 1.',
      'D2 usa INPUT_PULLUP conectado ao GND.',
      'Eventos espontâneos EVT eliminam polling constante e debounce evita repique.',
      'Strings ilimitadas fragmentam e estouram os 2 KB de SRAM do Nano.'
    ],
    explanation: 'Subtrair timestamps unsigned long previne bugs no rollover de millis(); debounce não bloqueante + EVT elimina polling; reserve(32) e limite de linha protegem a SRAM.'
  },
  {
    id: 'en-emb-2',
    format: 'Estudo de Caso',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: `Na aplicação web da Instrução 1 (<code>app.js</code>), o Arduino envia <code>Serial.println("OK PONG")</code>, mas o leitor da Web Serial API entrega dois pacotes separados: primeiro <code>"OK PO"</code> e depois <code>"NG\\r\\n"</code>. Como a classe <code>SeparadorDeLinhas</code> e a função <code>trataLinha</code> evitam quebrar o protocolo e impedem ataques XSS?`,
    options: [
      'Ignorando pacotes com menos de 8 bytes e injetando o texto com innerHTML.',
      'Acumulando pedaços em this.resto dentro de um TransformStream até dividir por "\\n", removendo "\\r" com replace(/\\r$/, "") e inserindo no DOM usando textContent.',
      'Reiniciando a conexão USB sempre que uma linha vier quebrada.',
      'Usando await lerContinuamente() dentro de conectar() para travar a página até chegar uma linha.',
      'Convertendo a serial para JSON binário no hardware do Arduino.'
    ],
    correct: 1,
    optionNotes: [
      'Descartar pedaços perderia dados e innerHTML abriria brecha XSS.',
      'Correto! TextDecoderStream → TransformStream(SeparadorDeLinhas) garante framing por "\\n" e textContent blinda contra XSS.',
      'Fragmentação é comportamento normal de streams seriais.',
      'await travaria conectar() e impediria envios.',
      'O protocolo é texto puro delimitado por \\n.'
    ],
    explanation: 'Framing serial via TransformStream remonta mensagens completas a partir de chunks arbitrários, e textContent impede execução de HTML vindo pela porta serial.'
  },
  {
    id: 'en-emb-3',
    format: 'Estudo de Caso',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: `Na Instrução 3 (<code>monitor-serial-v2.html</code> + <code>funcoes-qjo.js</code> + <code>exercicio.js</code>), o exercício executa: <code>INDICAR('meias'); sinalizado = await AGUARDAR_OBJETO(20000); PARAR_INDICACAO('meias');</code>. Se a paciente pressionar o botão do módulo 1 (meias) aos 4 segundos, o que ocorre internamente?`,
    options: [
      'O comando INDICAR("meias") fica travado por 4 segundos antes de chamar AGUARDAR_OBJETO.',
      'A linha "[Módulo 1] Botão PRESSIONADO" casa com o regex em verificarObjeto, que invoca entregarObjeto("meias"), cancela o setTimeout com clearTimeout(timer), zera entregarObjeto e resolve a Promise antes de enviar "1:p0".',
      'O módulo 1 envia a string "meias" diretamente pelo rádio RF24.',
      'A Promise resolve como null e o exercício continua para sapatos.',
      'O botão EXECUTAR EXERCÍCIO é reabilitado no meio da etapa 1.'
    ],
    correct: 1,
    optionNotes: [
      'INDICAR não bloqueia (envia "1:p10" e retorna imediatamente).',
      'Exato! Descreve todo o ciclo da corrida Promise × timeout e a limpeza obrigatória do timer.',
      'O Arduino envia "[Módulo 1] Botão PRESSIONADO"; quem traduz 1 → "meias" é OBJETOS em funcoes-qjo.js.',
      'null ocorre apenas no timeout.',
      'O botão só é reabilitado no finally após o término completo de executar_exercicio().'
    ],
    explanation: 'AGUARDAR_OBJETO implementa uma Promise em corrida entre timeout e verificarObjeto(); ao casar o módulo, cancela o timer, limpa o callback e resolve com o nome do objeto.'
  },

  // =========================================================================
  // DESIGN (3 questões)
  // =========================================================================
  {
    id: 'en-des-1',
    format: 'Afirmações I-III',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: `Sobre acessibilidade digital, WCAG 2.2 (POUR) e Ability-Based Design (Wobbrock et al., 2011), analise as afirmativas:<br><br>
    <strong>I.</strong> Na WCAG 2.2 Nível AA (padrão de conformidade legal no Brasil pela LBI/ABNT NBR 17225), exige-se contraste mínimo de texto de 4.5:1 e redimensionamento de até 200%, sendo que expor corretamente o estado de um botão ao leitor de tela pertence ao princípio <em>Robusto</em>.<br>
    <strong>II.</strong> No Ability-Based Design, os dois princípios obrigatórios de postura (<em>Stance</em>) são <em>Ability</em> (focar no que a pessoa pode fazer) e <em>Accountability</em> (mudar o sistema, não o usuário, quando o desempenho cai).<br>
    <strong>III.</strong> Criar uma segunda URL separada chamada "versão acessível do sistema" atende plenamente ao Princípio 1 (Uso Equitativo) do Desenho Universal.<br><br>
    Está correto o que se afirma em:`,
    options: [
      'I, apenas.',
      'I e II, apenas.',
      'II e III, apenas.',
      'I e III, apenas.',
      'I, II e III.'
    ],
    correct: 1,
    optionNotes: [
      'II também é verdadeira.',
      'Exato! I e II são fiéis à Aula 1 e ao artigo de Wobbrock; III viola o Princípio 1 (Uso Equitativo).',
      'III é falsa.',
      'III é falsa.',
      'III é falsa.'
    ],
    explanation: 'Uso Equitativo pede o mesmo meio de uso para todos sem segregação. WCAG AA exige 4.5:1 + 200%, estado para TA é Robusto, e ABD exige Ability + Accountability.'
  },
  {
    id: 'en-des-2',
    format: 'Asserção-Razão',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: `Na Aula 3 (Ergonomia) aplicada ao projeto de apoio a rotinas diárias da FOFITO/FMUSP, um grupo de estudantes decidiu medir a força máxima de aperto de pinça como principal barreira do dispositivo.<br><br>
    <strong>I.</strong> Essa priorização de projeto está desalinhada ao perfil do TAPI do projeto, no qual a barreira primária é sensorial e de sequência (clareza dos passos), e não de força ou alcance motor.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> Como ensina a devolutiva da disciplina ("a condição decide a barreira"), os usuários-alvo apresentam dificuldades cognitivas com capacidade motora preservada, além de que projetar para medidas antropométricas sem citar a população ou misturar unidades na Lei de Fitts gera conclusões falsas.<br><br>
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
      'Perfeito! Sintetiza a devolutiva da Aula 3 e os alertas de antropometria/Fitts.',
      'II fundamenta diretamente I.',
      'II é verdadeira.',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'No projeto FMUSP, a motricidade é preservada e a dificuldade é cognitiva — portanto a barreira central está na percepção sensorial e organização sequencial.'
  },
  {
    id: 'en-des-3',
    format: 'Estudo de Caso',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: `Um grupo planeja um teste de usabilidade moderado formativo com 4 terapeutas ocupacionais sobre a IDE de criação de rotinas. Assinale a conduta que segue INTEGRALMENTE o método da Aula 4:`,
    options: [
      'Usar os 4 terapeutas para publicar uma pontuação SUS estatisticamente representativa e ajudar o participante sempre que hesitar 3 segundos.',
      'Apresentar o cenário realista sem pistas ("Você atende uma paciente que troca a ordem de meia e sapato; configure o apoio para ela"), manter silêncio/técnicas Eco e Bumerangue, registrar apenas observações factuais durante a sessão e saber que 4 usuários acham problemas qualitativos (não métricas SUS).',
      'Pedir no enunciado: "Clique no menu Nova Rotina e arraste o bloco Verde".',
      'Substituir o teste de tarefas por um questionário perguntando "Você gostou do protótipo?".',
      'Anotar diretamente na ficha de observação: "Usuário não entendeu o sistema porque é lento".'
    ],
    correct: 1,
    optionNotes: [
      '3–5 usuários não sustentam SUS e ajudar sem critério contamina o teste.',
      'Correto! Cumpre os 3 critérios do enunciado, regras de moderação, separação observação/interpretação e limite amostral.',
      'Entrega os rótulos (viola "Sem pistas").',
      'Confunde opinião declarada com comportamento observado.',
      'Mistura interpretação prematura no registro da observação.'
    ],
    explanation: 'Testes formativos moderados com 3–5 participantes buscam problemas qualitativos com tarefas realistas sem pistas, moderação neutra (Eco/Bumerangue/Columbo) e registro factual.'
  },

  // =========================================================================
  // NEGÓCIOS (2 questões)
  // =========================================================================
  {
    id: 'en-neg-1',
    format: 'Afirmações I-III',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: `Sobre Terceiro Setor, Negócios Sociais (Yunus) e Economia da Tecnologia Assistiva, avalie as afirmações:<br><br>
    <strong>I.</strong> A Teoria da Falha Contratual (Hansmann, 1980) explica que, quando há assimetria de informação e o beneficiário não consegue auditar facilmente a qualidade do cuidado, organizações sem distribuição de lucros inspiram mais confiança.<br>
    <strong>II.</strong> Em um Negócio Social Tipo I (Yunus), o investidor é um credor filantrópico: recebe de volta apenas o capital nominal aportado e todo o lucro excedente é reinvestido na missão.<br>
    <strong>III.</strong> Um dispositivo de apoio cognitivo que envia notificações automáticas expondo cada falha do paciente ao cuidador sem possibilidade de recusa combate eficazmente o capacitismo de vigilância e paternalismo.<br><br>
    Está correto o que se afirma em:`,
    options: [
      'I, apenas.',
      'I e II, apenas.',
      'II e III, apenas.',
      'I e III, apenas.',
      'I, II e III.'
    ],
    correct: 1,
    optionNotes: [
      'II também é verdadeira.',
      'Exato! I e II são exatas; III faz justamente o oposto (gera vigilância e paternalismo capacitistas).',
      'III é falsa.',
      'III é falsa.',
      'III é falsa.'
    ],
    explanation: 'Hansmann explica confiança por não-distribuição de lucros; Yunus Tipo I devolve só valor nominal ao investidor; monitoramento obrigatório sem consentimento/controle do usuário é capacitismo de vigilância.'
  },
  {
    id: 'en-neg-2',
    format: 'Estudo de Caso',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: `Após um piloto bem-sucedido na FMUSP com o dispositivo programável de rotinas, a equipe deseja escalar a solução para clínicas particulares e redes de saúde em todo o Brasil, enfrentando taxa Selic de 13,75% a.a. À luz da Aula 3 (Economia da Inovação), qual diagnóstico está CORRETO?`,
    options: [
      'Como o piloto na FMUSP funcionou com adotantes iniciais (visionários), a maioria inicial pragmática comprará imediatamente o protótipo sem necessidade de suporte ou treinamento.',
      'Os visionários da FMUSP estão antes do Abismo de Moore; para atravessá-lo rumo à maioria inicial (34% na curva de Rogers), é preciso escolher um nicho e entregar o "produto inteiro" (suporte, treino, reposição, manual) melhorando o atributo mais fraco de Rogers.',
      'O artigo do Safe Guide provou que testar um ESP8266 apenas entre os autores já basta para torná-lo um produto comercial pronto.',
      'P&D no Brasil é anticíclico, logo juros altos (13,75%) aumentam automaticamente o investimento privado em pesquisa.',
      'Destruição criativa significa destruir o protótipo físico antes da entrega final.'
    ],
    correct: 1,
    optionNotes: [
      'Erro fatal descrito por Geoffrey Moore (1991): visionários não servem de referência para pragmáticos sem produto completo.',
      'Correto! Combina Curva de Rogers, Abismo de Moore e a lógica da Atividade 3.',
      'O slide usa Safe Guide como contraexemplo: "um bom protótipo não é um bom produto".',
      'P&D é PRÓ-cíclico: recessão e juros altos encarecem e cortam pesquisa.',
      'Destruição criativa (Schumpeter) refere-se a novas combinações deslocando tecnologias/modelos antigos no mercado.'
    ],
    explanation: 'Atravessar o Abismo de Moore exige focar um nicho específico e completar a solução ("whole product") para convencer os pragmáticos da Maioria Inicial.'
  },

  // =========================================================================
  // LIDERANÇA (2 questões)
  // =========================================================================
  {
    id: 'en-lid-1',
    format: 'Asserção-Razão',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: `Sobre o desastre do Ônibus Espacial Challenger (1986) e o caso contemporâneo da FinTech PaySafe discutidos na Aula 1 de Liderança:<br><br>
    <strong>I.</strong> A exclusão dos engenheiros da decisão final da Thiokol e a exigência gerencial de "provar que NÃO é seguro lançar" (ou corrigir um buffer overflow crítico só em produção depois do go-live) caracterizam a patologia da Inversão do Critério de Segurança.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> Tanto sob a microfísica do poder de Foucault quanto sob a violência simbólica de Bourdieu, pressões hierárquicas e financeiras podem deslegitimar o poder de competência técnica e transformar um risco físico/computacional real em silenciamento organizacional.<br><br>
    Assinale a alternativa correta.`,
    options: [
      'As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.',
      'As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.',
      'A asserção I é verdadeira, e a II é falsa.',
      'A asserção I é falsa, e a II é verdadeira.',
      'As asserções I e II são falsas.'
    ],
    correct: 0,
    optionNotes: [
      'Perfeito! Conecta o evento histórico, a transposição PaySafe e as duas lentes sociológicas exatamente como na Aula 1.',
      'II explica os mecanismos sociais que produzem I.',
      'II é verdadeira.',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'A inversão do ônus da prova na Challenger e em releases forçados de TI decorre de dinâmicas de poder (Foucault/Bourdieu) que sufocam o poder de competência sem segurança psicológica.'
  },
  {
    id: 'en-lid-2',
    format: 'Estudo de Caso',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: `Durante a sprint de integração do dispositivo, um time apresenta reuniões aparentemente pacíficas sem nenhum questionamento técnico, seguidas de atrasos frequentes onde ninguém cobra os colegas pelos prazos perdidos e o líder tenta resolver cobrando cada membro no privado. À luz dos modelos de Patrick Lencioni e Lindred Greer, qual diagnóstico e intervenção estão CORRETOS?`,
    options: [
      'O time sofre exclusivamente de excesso de confiança; o líder deve aumentar a distância de poder.',
      'Há Medo do Conflito (reuniões sem atrito real) enraizado em Ausência de Confiança, desembocando em Fuga da Responsabilidade; o líder deve modelar vulnerabilidade, usar "mineradores" para debates construtivos e estimular cobrança mútua entre pares (Pilar 4 de Greer: reduzir distância de poder).',
      'O time já domina as 5 disfunções e precisa apenas de mais métricas punitivas nas dailies.',
      'Basta transformar a equipe de uma pirâmide em uma escada estreita de competição.',
      'Hiperburocracia resolve o medo do conflito eliminando discussões.'
    ],
    correct: 1,
    optionNotes: [
      'Pelo contrário, falta confiança para discordar abertamente.',
      'Exato! Liga a cascata de Lencioni (Confiança → Conflito → Comprometimento → Responsabilidade) às intervenções corretas do líder.',
      'Vigilância panóptica punitiva piora o silenciamento.',
      'Greer defende "Pirâmide, não escada" para evitar sabotagem.',
      'Hiperburocracia sufoca comunicação e segurança psicológica.'
    ],
    explanation: 'Reuniões sem debate indicam Medo do Conflito (vindo da falta de confiança), que leva à falta de comprometimento e à fuga de responsabilidade. O líder precisa agir na base com vulnerabilidade, mineradores e cobrança entre pares.'
  }
];

export const ENADE_OBJECTIVES = [
  ...ENADE_BASE_OBJECTIVES,
  ...BANCO_COMPUTACAO,
  ...BANCO_PROGRAMACAO,
  ...BANCO_MATEMATICA,
  ...BANCO_EMBARCADOS,
  ...BANCO_DESIGN,
  ...BANCO_NEGOCIOS,
  ...BANCO_LIDERANCA
];

// ===========================================================================
// QUESTÕES DISCURSIVAS DE MATEMÁTICA (5 completas)
// ===========================================================================
export const ENADE_DISCURSIVE_MAT = [
  {
    id: 'en-disc-mat-1',
    subjectId: 'matematica',
    title: 'Discursiva de Matemática — Aritmética Modular, Euclides e Cifra Afim',
    topic: 'S06: Cifra Afim, Inverso Multiplicativo, Colisões e Ordem da Volta',
    prompt: `Um módulo de comunicação de texto claro em ℤ₂₆ (A=0, B=1, ..., Z=25) avalia duas propostas de Cifra Afim <code>E(K, M) = (aM + b) mod 26</code>:<br>
    • <strong>Proposta 1:</strong> <code>K₁ = (5, 8)</code><br>
    • <strong>Proposta 2:</strong> <code>K₂ = (4, 8)</code><br><br>
    Responda justificadamente:<br>
    <strong>(a)</strong> Mostre por que a Proposta 1 é bijetora e exiba a execução passo a passo do Algoritmo de Euclides para <code>mdc(26, 5)</code>. Em seguida, calcule <code>5⁻¹ mod 26</code> e decripte a letra cifrada <code>R (17)</code> usando a fórmula correta.<br>
    <strong>(b)</strong> Demonstre que a Proposta 2 <strong>não</strong> serve como cifra fornecendo um contraexemplo explícito de duas letras distintas que colidem para o mesmo valor cifrado.<br>
    <strong>(c)</strong> Se um programador errar a ordem da decriptação na Proposta 1 aplicando <code>(5⁻¹·C − 8) mod 26</code> em vez de <code>5⁻¹·(C − 8) mod 26</code>, qual letra incorreta sairá para <code>C = 17</code>?`,
    modelAnswer: `(a) Pelo critério da Cifra Afim, E é bijetora se e somente se mdc(a, 26) = 1.
Algoritmo de Euclides para mdc(26, 5):
  26 = 5 · 5 + 1
  5  = 5 · 1 + 0  ⇒ mdc(26, 5) = 1 (logo é bijetora!).
Inverso de 5 mod 26: buscamos 5·x ≡ 1 (mod 26). Como 5 · 21 = 105 = 4 · 26 + 1, temos 5⁻¹ ≡ 21 (mod 26).
Decriptação de C = 17 ("R"):
  M = 21 · (17 − 8) mod 26 = (21 · 9) mod 26 = 189 mod 26.
  Como 189 = 7 · 26 + 7, obtemos M = 7 ("H"). (Prova: (5·7 + 8) mod 26 = 43 mod 26 = 17.)

(b) Na Proposta 2 (a = 4), mdc(4, 26) = 2 ≠ 1, logo não existe inverso multiplicativo e a função não é injetora.
Contraexemplo de colisão:
  M₁ = 0 ("A")  → E(0)  = (4·0 + 8) mod 26 = 8 ("I")
  M₂ = 13 ("N") → E(13) = (4·13 + 8) mod 26 = 60 mod 26 = 8 ("I")!
Duas letras distintas ("A" e "N") viram "I", impossibilitando a decriptação única.

(c) Aplicando na ordem errada para C = 17:
  (21 · 17 − 8) mod 26 = (357 − 8) mod 26 = 349 mod 26.
  Como 349 = 13 · 26 + 11, sairia 11 ("L") em vez de 7 ("H").`,
    rubric: [
      { label: 'Executou o Algoritmo de Euclides para mdc(26, 5) = 1 e explicou o critério de bijeção.', pts: 2.5 },
      { label: 'Determinou 5⁻¹ = 21 mod 26 e decriptou C = 17 corretamente obtendo 7 ("H").', pts: 3 },
      { label: 'Provou que K₂ = (4, 8) falha exibindo duas entradas distintas (ex.: 0 e 13) com mesma saída (8).', pts: 2.5 },
      { label: 'Calculou o resultado da ordem errada em (c) obtendo 11 ("L") e explicou a inversão f⁻¹∘g⁻¹.', pts: 2 }
    ]
  },
  {
    id: 'en-disc-mat-2',
    subjectId: 'matematica',
    title: 'Discursiva de Matemática — Funções de Hash, Aniversário, Extensão e HMAC',
    topic: 'S07: Colisões, Paradoxo do Aniversário, Merkle-Damgård e Limites do HMAC',
    prompt: `Para autenticar rotinas enviadas pela rede ao módulo de controle, avalia-se uma função de hash de brinquedo em cadeia Merkle-Damgård com função de compactação <code>f(h, m) = (3h + m) mod 10</code> e <code>IV = 0</code> (cada dígito é um bloco), com chave secreta <code>K = 4</code>.<br><br>
    <strong>(a)</strong> Para a mensagem <code>M = 25</code>, calcule a etiqueta ingênua <code>T = H(K || M) = H(425)</code>. Em seguida, mostre como Mallory (sem conhecer <code>K = 4</code>!) consegue forjar uma etiqueta válida para a mensagem estendida <code>M' = 257</code>.<br>
    <strong>(b)</strong> Explique por que substituir por <code>HMAC(K, M) = H(K₂ || H(K₁ || M))</code> bloqueia esse ataque de extensão, e cite <strong>duas propriedades de segurança</strong> que o HMAC continua <strong>não</strong> garantindo.<br>
    <strong>(c)</strong> Num algoritmo real com resumo de <code>n = 64</code> bits, compare o custo médio esperado de achar uma <strong>pré-imagem</strong> versus uma <strong>colisão</strong> genérica e explique por que todo hash <code>H:{0,1}*→{0,1}ⁿ</code> possui colisões.`,
    modelAnswer: `(a) Cálculo de H(425) com IV = 0 e f(h,m) = (3h + m) mod 10:
  h₁ = (3·0 + 4) mod 10 = 4
  h₂ = (3·4 + 2) mod 10 = 14 mod 10 = 4
  h₃ = (3·4 + 5) mod 10 = 17 mod 10 = 7  ⇒ Tag publicada T = 7.
Ataque de Extensão de Comprimento (Mallory sem saber K):
Como T = 7 é o último estado interno h₃ da cadeia, basta aplicar f(7, 7) = (3·7 + 7) mod 10 = 28 mod 10 = 8.
De fato, H(4 || 257) continuaria exatamente do estado 7 e produziria 8 — Mallory forjou tag válida sem conhecer K!

(b) No HMAC = H(K₂ || H(K₁ || M)), o hash externo aplica a chave K₂ sobre o resumo interno, escondendo o último estado da cadeia interna. Assim, Mallory não conhece h_interno para continuar aplicando f.
Dois limites do HMAC:
  1) Não fornece confidencialidade/sigilo (a mensagem M trafega em claro, legível por Eve);
  2) Não fornece irretratabilidade (não repúdio) perante um terceiro/juiz, pois Alice e Bob têm a mesma chave K e qualquer um dos dois poderia gerar qualquer tag válida.

(c) Para n = 64 bits:
  - Busca genérica por pré-imagem: média de 2ⁿ⁻¹ = 2⁶³ testes (pior caso 2⁶⁴).
  - Busca genérica por colisão (Paradoxo do Aniversário): ≈ 2ⁿ/² = 2³² mensagens (muito mais barata).
Toda função de hash tem colisões pelo Princípio da Casa dos Pombos: o domínio {0,1}* é infinito enquanto o contradomínio {0,1}ⁿ possui apenas 2ⁿ valores possíveis.`,
    rubric: [
      { label: 'Calculou H(425) = 7 corretamente passo a passo e obteve a extensão forjada f(7,7) = 8.', pts: 3.5 },
      { label: 'Explicou que o hash externo do HMAC esconde o estado interno e listou os 2 limites (sem sigilo e sem irretratabilidade).', pts: 3 },
      { label: 'Informou corretamente os custos 2⁶³ (pré-imagem média) e 2³² (colisão por Aniversário).', pts: 2 },
      { label: 'Justificou a inevitabilidade de colisões pelo Princípio da Casa dos Pombos (domínio infinito → 2ⁿ saídas).', pts: 1.5 }
    ]
  },
  {
    id: 'en-disc-mat-3',
    subjectId: 'matematica',
    title: 'Discursiva de Matemática — Rede de Feistel, DES e AES',
    topic: 'S09: Bijeção em Feistel, Decriptação e Diferenças Estruturais DES vs. AES',
    prompt: `Considere uma cifra de Feistel de 2 rodadas operando sobre blocos de 8 bits divididos em 4+4 bits, com <code>F(R, K) = R AND K</code> (AND bit a bit), subchaves <code>K₁ = 1110</code> e <code>K₂ = 0111</code>, e entrada <code>M = L₀ | R₀ = 0110 | 1011</code>.<br><br>
    <strong>(a)</strong> Execute manualmente as duas rodadas de encriptação determinando o bloco cifrado <code>C = L₂ | R₂</code>.<br>
    <strong>(b)</strong> Prove na prática executando a decriptação sobre <code>C</code> (trocando as metades na entrada e na saída para usar o mesmo circuito com as subchaves invertidas) que <code>M</code> é recuperado integralmente, explicando por que as colisões da função <code>AND</code> não impedem a inversão.<br>
    <strong>(c)</strong> Explique por que o AES (2001) substituiu o DES (1977) destacando tamanho de chave efetivo, estrutura interna (Feistel vs. SPN) e o mecanismo de decriptação.`,
    modelAnswer: `(a) Encriptação (L₀ = 0110, R₀ = 1011):
  Rodada 1 (K₁ = 1110):
    F(1011, 1110) = 1011 AND 1110 = 1010
    L₁ = R₀ = 1011
    R₁ = L₀ ⊕ F = 0110 ⊕ 1010 = 1100
  Rodada 2 (K₂ = 0111):
    F(1100, 0111) = 1100 AND 0111 = 0100
    L₂ = R₁ = 1100
    R₂ = L₁ ⊕ F = 1011 ⊕ 0100 = 1111
  Bloco cifrado: C = 1100 | 1111.

(b) Decriptação usando o mesmo circuito (troca inicial: dL₀ = 1111, dR₀ = 1100; ordem K₂ depois K₁):
  Rodada 1 (K₂ = 0111):
    F(1100, 0111) = 0100
    dL₁ = 1100
    dR₁ = 1111 ⊕ 0100 = 1011
  Rodada 2 (K₁ = 1110):
    F(1011, 1110) = 1010
    dL₂ = 1011
    dR₂ = 1100 ⊕ 1010 = 0110
  Troca final das metades: (dR₂ | dL₂) = 0110 | 1011 = M!
Motivo: na decriptação nunca invertemos F; como a metade R é preservada sem alteração na saída da rodada, recalculamos F para a frente e removemos o mascaramento pela propriedade (L ⊕ F) ⊕ F = L.

(c) O DES usa bloco de 64 bits e apenas 56 bits efetivos de chave (8 bits de paridade descartados pela tabela PC-1), tendo sido quebrado por força bruta pela EFF em 56 horas em 1998. O AES usa blocos de 128 bits (matriz 4×4 bytes) e chaves de 128, 192 ou 256 bits (10, 12 ou 14 rodadas). Além disso, o AES não é uma cifra de Feistel: é uma Rede de Substituição-Permutação (SPN), de modo que sua decriptação exige aplicar os estágios inversos na ordem contrária (e não o mesmo algoritmo direto do DES).`,
    rubric: [
      { label: 'Calculou corretamente as duas rodadas de encriptação obtendo C = 1100 | 1111.', pts: 3 },
      { label: 'Executou a decriptação passo a passo com subchaves K₂ → K₁ recuperando 0110 | 1011.', pts: 3 },
      { label: 'Explicou corretamente que F nunca é invertida (recalcula-se F e cancela via XOR).', pts: 2 },
      { label: 'Contrastou DES (56b efetivos, Feistel) e AES (128/192/256b, SPN, estágios inversos na volta).', pts: 2 }
    ]
  },
  {
    id: 'en-disc-mat-4',
    subjectId: 'matematica',
    title: 'Discursiva de Matemática — Hash de Brinquedo, Probabilidade Não Uniforme & Forja XOR',
    topic: 'S07 & Treino 02: Distribuição de Restos em 26 Letras, Hash XOR e Sal em Senhas',
    prompt: `Considere o hash de brinquedo <code>H(w) = (soma das letras A=0..Z=25) mod 10</code> e um hash simples de 4 bits baseado em XOR entre 3 blocos.<br><br>
    <strong>(a)</strong> Sorteando uma única letra uniformemente entre as 26 letras do alfabeto, mostre por que os 10 restos possíveis <strong>não</strong> são equiprováveis, calculando a probabilidade exata de <code>H(letra) ∈ {0, 1, 2}</code> versus <code>H(letra) ∈ {7, 8, 9}</code>.<br>
    <strong>(b)</strong> Em uma transmissão de 3 blocos XOR onde Alice envia <code>b₀ = 1011</code>, <code>b₁ = 0110</code> e <code>b₂ = 1100</code>, calcule o resumo original e mostre como Mallory (mantendo <code>b₀ = 1011</code> e trocando <code>b₁</code> por <code>1001</code>) fabrica um novo bloco <code>x</code> gerando o mesmo resumo.<br>
    <strong>(c)</strong> Explique por que armazenar senhas com <em>sal único por usuário</em> aumenta o custo de ataque em <code>U</code> registros de <code>D</code> para <code>U·D</code> mesmo sendo o sal público.`,
    modelAnswer: `(a) Como 26 não é múltiplo de 10 (26 = 2·10 + 6), os restos 0, 1, 2, 3, 4 e 5 ocorrem 3 vezes cada em {0..25} (ex.: resto 0 em 0, 10, 20), enquanto os restos 6, 7, 8 e 9 ocorrem apenas 2 vezes cada (ex.: resto 7 em 7, 17).
  • P(H ∈ {0, 1, 2}) = (3 + 3 + 3) / 26 = 9/26 (≈ 34,6%).
  • P(H ∈ {7, 8, 9}) = (2 + 2 + 2) / 26 = 6/26 = 3/13 (≈ 23,1%).

(b) Resumo original de Alice:
  h = 1011 ⊕ 0110 ⊕ 1100 = 1101 ⊕ 1100 = 0001.
Mallory mantém b₀ = 1011 e troca b₁ por 1001 (parcial: 1011 ⊕ 1001 = 0010).
Para obter h = 0001, basta escolher x = 0010 ⊕ 0001 = 0011 (conferência: 1011 ⊕ 1001 ⊕ 0011 = 0010 ⊕ 0011 = 0001).

(c) Sem sal, um atacante calcula o hash de cada uma das D senhas candidatas uma única vez e compara com todos os U registros (custo D). Com um sal diferente para cada usuário, mesmo sendo público, H(sal_i || senha) muda a cada registro, obrigando o atacante a recalcular as D tentativas separadamente para cada um dos U usuários (custo U · D).`,
    rubric: [
      { label: 'Explicou a distribuição desigual em {0..25} e calculou corretamente 9/26 e 6/26 (3/13).', pts: 3.5 },
      { label: 'Calculou o hash XOR original (0001) e forjou o bloco x = 0011 corretamente.', pts: 3.5 },
      { label: 'Explicou por que o sal multiplica o custo de ataque de D para U·D mesmo sendo público.', pts: 3 }
    ]
  },
  {
    id: 'en-disc-mat-5',
    subjectId: 'matematica',
    title: 'Discursiva de Matemática — Análise de Frequência, Monoalfabética e One-Time Pad',
    topic: 'S06: Força Bruta vs. Estatística e Segurança Incondicional vs. Computacional',
    prompt: `Uma equipe compara três cifras para mensagens em língua portuguesa sobre ℤ₂₆: <strong>Cifra de César</strong>, <strong>Substituição Monoalfabética</strong> e <strong>One-Time Pad</strong>.<br><br>
    <strong>(a)</strong> Em um texto interceptado da Cifra de César em português, a letra mais frequente é <code>O (14)</code>. Assumindo que ela corresponde à letra mais comum do português <code>A (0)</code>, qual é a chave provável <code>K</code> e qual texto claro origina a palavra cifrada <code>FDVD</code> caso a chave encontrada seja <code>K = 3</code>?<br>
    <strong>(b)</strong> Explique por que a Substituição Monoalfabética tem espaço de chaves maior que o número estimado de estrelas (<code>26! ≈ 4·10²⁶</code>) e ainda assim é quebrada facilmente por criptoanálise, e explique como a <strong>Cifra de Hill</strong> mitiga essa vulnerabilidade específica.<br>
    <strong>(c)</strong> Diferencie <em>segurança incondicional</em> de <em>segurança computacional</em> citando as três exigências do One-Time Pad.`,
    modelAnswer: `(a) Se A(0) foi levado em O(14), então (0 + K) mod 26 = 14 ⇒ K = 14.
Para FDVD com K = 3: F(5)−3=2(C), D(3)−3=0(A), V(21)−3=18(S), D(3)−3=0(A) ⇒ "CASA".

(b) Apesar de 26! ≈ 4·10²⁶ chaves inviabilizarem força bruta, cada letra do claro mapeia sempre para a mesma letra no cifrado, preservando as frequências estatísticas do idioma (em português, A, E, O dominam — ataque de Al-Kindi). A Cifra de Hill multiplica blocos de letras por uma matriz invertível K mod 26 (mdc(det K, 26) = 1), fazendo a mesma letra resultar em cifrados diferentes conforme o bloco (ex.: os dois "A" de CASA saem como letras distintas).

(c) Segurança incondicional significa que nem um adversário com poder computacional infinito consegue recuperar M (no One-Time Pad, todo texto claro de mesmo tamanho produz qualquer cifrado com igual probabilidade). Exige chave: (1) verdadeiramente aleatória, (2) de comprimento pelo menos igual ao da mensagem e (3) usada uma única vez. Segurança computacional significa que o ataque é teoricamente possível, mas o custo/tempo para quebrar supera os recursos viáveis.`,
    rubric: [
      { label: 'Encontrou K = 14 pela frequência e decifrou FDVD com K=3 obtendo CASA.', pts: 3 },
      { label: 'Explicou a fraqueza da monoalfabética (preserva frequências) e como Hill oculta frequência individual por blocos.', pts: 3.5 },
      { label: 'Distinguiu segurança incondicional de computacional listando as 3 condições do One-Time Pad.', pts: 3.5 }
    ]
  }
];

// ===========================================================================
// QUESTÕES DISCURSIVAS DE COMPUTAÇÃO (5 completas)
// ===========================================================================
export const ENADE_DISCURSIVE_COMP = [
  {
    id: 'en-disc-comp-1',
    subjectId: 'computacao',
    title: 'Discursiva de Computação — Cache XIP, AMAT e Decisão Arquitetural',
    topic: 'S02: AMAT, Localidade Temporal, Interrupções em SRAM e Decisão em 4 Pontos',
    prompt: `O módulo de controle da rotina de vestir da FOFITO utiliza um microcontrolador RP2040 executando código diretamente da flash externa (XIP) por meio de uma cache XIP de 16 KB (tempo de acerto = 1 ciclo; tempo total de acesso em caso de falta = 51 ciclos).<br><br>
    <strong>(a)</strong> Calcule o AMAT (em ciclos) quando a rotina inteira gera taxa de falta <code>m = 4%</code> e compare com o AMAT de um laço crítico de 6 KB que cabe dentro da cache XIP (<code>m = 0,2%</code>), identificando qual princípio de localidade explica a redução.<br>
    <strong>(b)</strong> Por que a rotina de tratamento da interrupção do botão físico do paciente deve ser marcada para residir na SRAM interna (<code>__not_in_flash_func</code> no RP2040 / <code>IRAM_ATTR</code> no ESP32) em vez da flash XIP?<br>
    <strong>(c)</strong> Redija uma <strong>decisão arquitetural no formato de 4 pontos</strong> da disciplina escolhendo entre armazenar as rotinas da terapeuta como <em>bytecode interpretado</em> ou <em>código nativo</em> na flash.`,
    modelAnswer: `(a) Primeiro atenção ao enunciado: o tempo TOTAL da falta é 51 ciclos (incluindo o 1 ciclo de tentativa na cache), logo a penalidade adicional é 51 − 1 = 50 ciclos.
  • Caso m = 4% (0,04): AMAT = 1 + 0,04 × 50 = 1 + 2,0 = 3,0 ciclos.
  • Caso laço de 6 KB (m = 0,2% = 0,002): AMAT = 1 + 0,002 × 50 = 1 + 0,1 = 1,1 ciclos.
O princípio envolvido é a localidade temporal: as mesmas instruções do laço são reutilizadas repetidamente e permanecem na cache de 16 KB após as faltas compulsórias iniciais.

(b) Manter a ISR do botão na SRAM elimina a dependência da cache XIP e da flash externa: garante latência de pior caso previsível (sem risco de pagar 51 ciclos num miss) e assegura que o botão continue respondendo mesmo durante operações de escrita/gravação na flash.

(c) Decisão arquitetural nos 4 pontos:
  1. Decisão: Adotar bytecode interpretado armazenado como dado para as rotinas da terapeuta.
  2. Do que se abre mão e quem sente: Abre-se mão de ~10× de velocidade na CPU e de parte da SRAM para o interpretador; quem sente é a equipe de firmware ao manter o interpretador (o paciente não percebe 57 µs frente a 160 s da rotina humana).
  3. Número medido/calculado: Na arquitetura RISC de rotina (~148 B), cabem 6 rotinas na EEPROM de 1 KB do Nano (ou dezenas na flash livre); na CPU a 125 MHz, F = 57,6 µs / 160 s ≈ 3,6×10⁻⁷ torna o speedup nativo irrelevante (Amdahl ≈ 1,0000003×).
  4. O que faria mudar de ideia: Se a rotina precisasse de processamento pesado de áudio/imagem em tempo real estrito acima da capacidade do interpretador na RAM disponível.`,
    rubric: [
      { label: 'Subtraiu t_acerto corretamente (penalidade = 50) e calculou AMAT = 3,0 e 1,1 ciclos + localidade temporal.', pts: 3 },
      { label: 'Explicou previsão de pior caso e funcionamento durante escrita na flash para ISR na SRAM.', pts: 2.5 },
      { label: 'Seguiu os 4 pontos da decisão arquitetural sem "depende", explicitando trade-off e número de Amdahl/memória.', pts: 3 },
      { label: 'Indicou critério objetivo que faria mudar de ideia (ponto 4).', pts: 1.5 }
    ]
  },
  {
    id: 'en-disc-comp-2',
    subjectId: 'computacao',
    title: 'Discursiva de Computação — Concorrência, Semáforos e Banqueiro',
    topic: 'S03 & S04: Região Crítica, Semáforo de Evento com ISR e Algoritmo do Banqueiro',
    prompt: `Em um protótipo embarcado com RTOS para auxílio a pacientes, observou-se que após duas rotinas concorrentes incrementarem um contador compartilhado <code>atrasos = atrasos + 1</code>, o total registrado foi menor que a quantidade real de atrasos. Além disso, o sistema possui <strong>12 canais/conexões</strong> gerenciados entre 3 tarefas com demandas declaradas: <code>P1(máx=10, aloc=5)</code>, <code>P2(máx=4, aloc=2)</code> e <code>P3(máx=9, aloc=2)</code>.<br><br>
    <strong>(a)</strong> Explique por que a instrução <code>atrasos = atrasos + 1</code> gera condição de corrida e por que "passar 1.000 vezes no teste de bancada" não prova ausência do defeito.<br>
    <strong>(b)</strong> Para acordar a tarefa interpretadora quando a ISR do botão físico disparar (com prazo de 60 s), justifique por que se deve usar um <strong>semáforo iniciado em 0</strong> (com timeout) em vez de um <strong>mutex</strong> ou de um laço <em>busy-wait</em>.<br>
    <strong>(c)</strong> Aplique o Algoritmo do Banqueiro para avaliar se o sistema está em estado seguro inicialmente e o que ocorre se <code>P3</code> solicitar <code>+1</code> conexão adicional agora.`,
    modelAnswer: `(a) Em nível de máquina, "atrasos = atrasos + 1" quebra-se em três instruções não atômicas: LOAD, ADD e STORE. Se houver preempção entre o LOAD e o STORE da Tarefa A, a Tarefa B lê o mesmo valor antigo, ambas somam +1 e gravam o mesmo resultado, perdendo um incremento (região crítica desprotegida). Testes repetidos com uma única rotina ou baixa carga não garantem intercalação crítica (como ocorreu historicamente no Therac-25).

(b) Deve-se usar semáforo iniciado em 0 porque: (1) ao contrário do mutex — que tem dono e exige que quem travou destrave — o semáforo não tem dono, permitindo que a ISR chame UP(botao) enquanto a tarefa fez DOWN(botao); (2) ao contrário do busy-wait (que desperdiça 100% de CPU e energia), o semáforo coloca a tarefa no estado Espera consumindo ~0 s de CPU até o botão ou o timeout de 60 s.

(c) Estado inicial: total alocado = 5 + 2 + 2 = 9 → livres = 12 − 9 = 3.
Faltam: P1=5, P2=2, P3=7.
  • P2 precisa 2 ≤ 3 → executa e devolve 2 → livres = 5.
  • P1 precisa 5 ≤ 5 → executa e devolve 5 → livres = 10.
  • P3 precisa 7 ≤ 10 → executa e devolve 2 → livres = 12.
Sequência segura <P2, P1, P3> ⇒ ESTADO SEGURO.
Se P3 pedir +1: livres caem para 2 (P3 passa a ter 3 e faltar 6). P2 (falta 2 ≤ 2) termina e libera 2 → livres = 4. Porém P1 precisa 5 e P3 precisa 6! Nenhum dos dois pode concluir ⇒ ESTADO INSEGURO. O Banqueiro nega/adia o pedido de P3 (embora estado inseguro não seja deadlock imediato, perde-se a garantia de conclusão).`,
    rubric: [
      { label: 'Explicou corrida com LOAD/ADD/STORE e por que testes em bancada não provam ausência de race condition.', pts: 2.5 },
      { label: 'Justificou semáforo = 0 (sem dono para ISR vs. mutex com dono; 0% CPU vs. busy-wait).', pts: 3 },
      { label: 'Demonstrou estado inicial seguro no Banqueiro com sequência <P2, P1, P3>.', pts: 2.5 },
      { label: 'Identificou estado inseguro caso P3 peça +1 (livres chegam a 4 < 5 e 6) e distinguiu inseguro de deadlock.', pts: 2 }
    ]
  },
  {
    id: 'en-disc-comp-3',
    subjectId: 'computacao',
    title: 'Discursiva de Computação — Escalonamento, Tempo Real e DMA',
    topic: 'S05: Round-Robin vs. SCHED_FIFO e Transferência DMA de Áudio',
    prompt: `O módulo assistivo de áudio precisa tocar um aviso de <strong>64 KiB</strong> de som assim que um paciente aperta o botão ou estoura o prazo da etapa.<br><br>
    <strong>(a)</strong> Compare os dois modos de transferência da CPU para o controlador de som: (1) E/S programada copiando 4 bytes a cada 0,2 µs; e (2) DMA em blocos de 4 KiB pagando 10 µs por interrupção. Mostre os cálculos.<br>
    <strong>(b)</strong> Nas medições reais de Linux (S05), o escalonamento Normal (EEVDF) teve mediana de 0,02 ms e p99 &gt; 3,4 ms, enquanto <code>SCHED_FIFO</code> teve mediana de 0,02 ms e p99 &gt; 0,2 ms. O que essa comparação ensina sobre a função do escalonamento de Tempo Real?<br>
    <strong>(c)</strong> Por que aumentar demais o quantum de um escalonador Round-Robin reduz trocas de contexto, mas prejudica aplicações interativas (como alertas), e o que ocorre no caso extremo?`,
    modelAnswer: `(a) 64 KiB = 64 × 1024 = 65.536 bytes.
  • E/S Programada: 65.536 / 4 = 16.384 cópias × 0,2 µs = 3.276,8 µs (≈ 3,28 ms) prendendo a CPU.
  • DMA (blocos de 4 KiB = 4.096 B): 65.536 / 4.096 = 16 blocos (16 interrupções) × 10 µs = 160 µs de atenção da CPU (≈ 20× menos overhead de CPU, deixando o processador livre enquanto o DMA copia).

(b) O escalonamento de Tempo Real (SCHED_FIFO) não melhora a latência média/mediana (ambas ficaram em 0,02 ms), mas reduz drasticamente a cauda de pior caso (p99 caiu de >3,4 ms para >0,2 ms), garantindo previsibilidade para cumprir prazos (deadlines).

(c) Quantum muito grande obriga tarefas curtas/interativas (como um alerta de 2 unidades) a esperar que tarefas longas (como backup de 6 unidades) esgotem toda a fatia antes de rodar, aumentando o tempo de resposta. No limite em que o quantum é maior ou igual ao maior burst, o Round-Robin degenera em FIFO.`,
    rubric: [
      { label: 'Calculou corretamente 3.276,8 µs na E/S programada vs. 160 µs no DMA (16 IRQs).', pts: 4 },
      { label: 'Explicou que Tempo Real reduz o pior caso (p99 / deadline), não a média.', pts: 3 },
      { label: 'Explicou impacto do quantum grande no tempo de resposta e degeneração para FIFO.', pts: 3 }
    ]
  },
  {
    id: 'en-disc-comp-4',
    subjectId: 'computacao',
    title: 'Discursiva de Computação — Pipeline, Dependências, Previsor e Colab',
    topic: 'S02 Pipelines: CPI com Previsor, Renomeação WAR/WAW e Resultados Experimentais',
    prompt: `Um processador superescalar de 2 vias com pipeline de 5 estágios executa dois blocos independentes de escrita em memória usando inicialmente o mesmo registrador temporário <code>t0</code>:<br>
    Bloco 1: <code>1: lw t0, 0(a0) | 2: addi t0, t0, 1 | 3: sw t0, 0(a0)</code><br>
    Bloco 2: <code>4: lw t0, 4(a0) | 5: addi t0, t0, 1 | 6: sw t0, 4(a0)</code><br><br>
    <strong>(a)</strong> Identifique as dependências verdadeiras (RAW) dentro dos blocos e as dependências de nome (WAR e WAW) entre os blocos devido ao reuso de <code>t0</code>. Explique como a renomeação para <code>t1</code> no Bloco 2 permite executar as 6 instruções em apenas <strong>3 ciclos (IPC = 2)</strong>.<br>
    <strong>(b)</strong> Suponha 25% de instruções de desvio com penalidade de 2 ciclos quando o previsor erra. Calcule o CPI sem previsor versus com previsor de 95% de acerto.<br>
    <strong>(c)</strong> Explique por que, no experimento <code>acum.c</code> do Colab, aumentar o número de acumuladores de <code>K=1</code> para <code>K=10</code> derrubou o tempo por soma de 1,005 ns para 0,160 ns mesmo com vetorização desabilitada.`,
    modelAnswer: `(a) Dependências verdadeiras (RAW): 1→2→3 (em t0) e 4→5→6 (em t0).
Dependências de nome por reuso de t0: WAR entre 3 (lê t0) e 4 (escreve t0); WAW entre 1/2 (escrevem t0) e 4 (escreve t0). (Na memória 0(a0) vs. 4(a0) não há conflito.)
Renomeando o Bloco 2 para t1, somem WAR e WAW: em superescalar 2 vias, Ciclo 1 roda (lw t0, lw t1); Ciclo 2 roda (addi t0, addi t1); Ciclo 3 roda (sw t0, sw t1) ⇒ 6 instruções em 3 ciclos ⇒ IPC = 6/3 = 2.

(b) Fórmula: CPI = 1 + f_desvio × taxa_erro × penalidade.
  • Sem previsor (taxa_erro = 100% = 1,0): CPI = 1 + 0,25 × 1,0 × 2 = 1,50.
  • Com 95% de acerto (taxa_erro = 5% = 0,05): CPI = 1 + 0,25 × 0,05 × 2 = 1,025.

(c) Com K=1 acumulador, cada soma depende do resultado da anterior (cadeia RAW de latência ~2,26 ciclos ≈ 1,005 ns), deixando as unidades de soma subutilizadas. Com K=10 acumuladores independentes, não há dependência RAW entre iterações seguidas, expondo paralelismo em nível de instrução (ILP) suficiente para preencher o pipeline até saturar a vazão das unidades aritméticas.`,
    rubric: [
      { label: 'Classificou corretamente RAW internas e WAR/WAW entre blocos + mostrou execução em 3 ciclos (IPC = 2) após renomear.', pts: 4 },
      { label: 'Calculou corretamente CPI = 1,50 (sem previsor) e CPI = 1,025 (95% acerto).', pts: 3 },
      { label: 'Explicou a quebra da cadeia RAW e exposição de ILP no experimento acum.c do Colab.', pts: 3 }
    ]
  },
  {
    id: 'en-disc-comp-5',
    subjectId: 'computacao',
    title: 'Discursiva de Computação — Paginação (FIFO vs. LRU), Thrashing e Isolamento',
    topic: 'S03 & S05: Traçado de Page Faults, Belady e Arquitetura de Segurança do Piloto',
    prompt: `Responda às questões integrando gerência de memória e fronteira de processos:<br><br>
    <strong>(a)</strong> Para <strong>3 frames físicos</strong> inicialmente vazios e a sequência de referências <code>2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2</code>, construa o traçado de faltas para <strong>FIFO</strong> e <strong>LRU</strong>, informando o total de faltas de cada política e em quais posições exatas LRU acertou onde FIFO errou.<br>
    <strong>(b)</strong> O que é a <em>Anomalia de Belady</em> e em qual das duas políticas do item (a) ela pode ocorrer?<br>
    <strong>(c)</strong> No Caso 3 do piloto da Casa do Seu Antônio (S03), um invasor enviou uma rotina falsa via TCP sem autenticação e vazou <code>registro.txt</code> porque todas as tarefas rodavam em threads do mesmo processo como <code>root</code>. Que duas medidas corrigem estruturalmente essa falha?`,
    modelAnswer: `(a) Traçado com 3 frames:
  • FIFO: 2(F), 3(F), 2(H), 1(F), 5(F, sai 2), 2(F, sai 3), 4(F, sai 1), 5(H), 3(F, sai 5), 2(H), 5(F, sai 2), 2(F, sai 4) ⇒ 9 faltas (acertos apenas em #3, #8, #10).
  • LRU: 2(F), 3(F), 2(H), 1(F), 5(F, sai 3), 2(H), 4(F, sai 1), 5(H), 3(F, sai 2), 2(F, sai 4), 5(H), 2(H) ⇒ 7 faltas (acertos em #3, #6, #8, #11, #12).
  • Posições em que FIFO errou e LRU acertou: #6 (pág. 2), #11 (pág. 5) e #12 (pág. 2).

(b) A Anomalia de Belady é o fenômeno contraintuitivo em que aumentar o número de frames físicos disponíveis provoca AUMENTO no número de page faults. Ocorre em políticas como FIFO (nunca ocorre em LRU).

(c) Medidas estruturais: (1) Exigir autenticação criptográfica/assinatura da rotina vinda da IDE da terapeuta (endereço IP não autentica); e (2) Isolar o interpretador em um processo separado sem privilégios de root (sandbox, sem acesso a registro.txt ou rede), usando o processo como fronteira de segurança.`,
    rubric: [
      { label: 'Traçou corretamente FIFO = 9 faltas e LRU = 7 faltas.', pts: 3.5 },
      { label: 'Apontou corretamente as referências #6, #11 e #12 onde LRU acertou e FIFO falhou.', pts: 2 },
      { label: 'Definiu Anomalia de Belady associando-a corretamente à política FIFO.', pts: 2 },
      { label: 'Apresentou assinatura criptográfica + isolamento em processo separado sem root (sandbox).', pts: 2.5 }
    ]
  }
];

const ENADE_QUOTAS = {
  computacao: 4,
  programacao: 4,
  matematica: 4,
  embarcados: 2,
  design: 2,
  negocios: 2,
  lideranca: 2
};

function seededShuffle(arr, seed) {
  const copy = [...arr];
  let s = seed >>> 0;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Gera um simulado completo e balanceado no estilo ENADE:
 * - Exatamente 20 questoes objetivas (5 alternativas A-E) distribuidas nas 7 materias (4/4/4/2/2/2/2)
 * - 5 cadernos fixos totalmente disjuntos (prova1..prova5)
 * - Modo 'random' prioriza questoes ainda nao respondidas pelo aluno
 * - Sempre 1 discursiva de Matematica + 1 discursiva de Computacao
 */
export function generateEnadeExam(preset = 'random', answeredIds = new Set()) {
  const bySubj = {};
  for (const subjId of Object.keys(ENADE_QUOTAS)) {
    bySubj[subjId] = ENADE_OBJECTIVES.filter(q => q.subjectId === subjId);
  }

  const presetIndexMap = { prova1: 0, prova2: 1, prova3: 2, prova4: 3, prova5: 4 };
  let objectives = [];
  let matDisc;
  let compDisc;

  if (preset in presetIndexMap) {
    const k = presetIndexMap[preset];
    for (const [subjId, quota] of Object.entries(ENADE_QUOTAS)) {
      const slice = bySubj[subjId].slice(k * quota, (k + 1) * quota);
      objectives.push(...slice);
    }
    objectives = seededShuffle(objectives, 1000 + k * 7919);
    matDisc = ENADE_DISCURSIVE_MAT[k % ENADE_DISCURSIVE_MAT.length];
    compDisc = ENADE_DISCURSIVE_COMP[k % ENADE_DISCURSIVE_COMP.length];
  } else {
    const seed = Math.floor(Math.random() * 1e9);
    for (const [subjId, quota] of Object.entries(ENADE_QUOTAS)) {
      const pool = bySubj[subjId];
      const unseen = seededShuffle(pool.filter(q => !answeredIds.has(q.id)), seed + subjId.length);
      const seen = seededShuffle(pool.filter(q => answeredIds.has(q.id)), seed + 97);
      objectives.push(...[...unseen, ...seen].slice(0, quota));
    }
    objectives = seededShuffle(objectives, seed + 313);
    matDisc = ENADE_DISCURSIVE_MAT[seed % ENADE_DISCURSIVE_MAT.length];
    compDisc = ENADE_DISCURSIVE_COMP[(seed >> 3) % ENADE_DISCURSIVE_COMP.length];
  }

  return {
    preset,
    objectives,
    discursiveMat: matDisc,
    discursiveComp: compDisc
  };
}
