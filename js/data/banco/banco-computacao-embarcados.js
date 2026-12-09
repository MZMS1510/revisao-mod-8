// Banco expandido de questoes ENADE (5 alternativas A-E): Computacao (25) + Embarcados (15)

export const BANCO_COMPUTACAO = [
  {
    id: 'bq-comp-01',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Sobre portas lógicas universais e a arquitetura de um SoC real como o OpenTitan Earl Grey (citado na Semana 2), qual afirmação está correta?',
    options: [
      'Apenas o conjunto {AND, OR, NOT} é considerado universal mínimo, pois NAND não consegue sintetizar inversão.',
      'NAND e NOR são portas universais (NOT A = NAND(A,A)); no OpenTitan Earl Grey, além de ROM/SRAM/RRAM/OTP ligadas pelo barramento crossbar TL-UL ao núcleo Ibex, há dois núcleos em lockstep para detectar falhas físicas.',
      'O núcleo Ibex do OpenTitan implementa a ISA x86-64 com codificação variável.',
      'Memória OTP (One-Time Programmable) pode ser reescrita milhões de vezes como a SRAM.',
      'Barramentos crossbar só funcionam em arquiteturas Von Neumann puras sem periféricos.'
    ],
    correct: 1,
    optionNotes: [
      '{AND, OR, NOT} é suficiente, mas não mínimo; NAND sozinha constrói todas.',
      'Exato! Cobre exatamente o slide de portas universais e a anatomia do OpenTitan Earl Grey.',
      'Ibex é um núcleo RISC-V.',
      'OTP é gravada apenas uma vez.',
      'Crossbar TL-UL conecta processador, memórias e periféricos (GPIO, UART, I2C, SPI, USB).'
    ],
    explanation: 'NAND e NOR são portas universais. O SoC OpenTitan Earl Grey usa núcleo RISC-V Ibex, crossbar TL-UL, memórias ROM/SRAM/RRAM/OTP e dois núcleos em lockstep.'
  },
  {
    id: 'bq-comp-02',
    format: 'Asserção-Razão',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: `Analise as asserções sobre arquiteturas Von Neumann e Harvard:<br><br>
    <strong>I.</strong> Processadores modernos de alto desempenho (como o Intel Xeon medido em aula) adotam uma arquitetura Harvard Modificada, mantendo L1 de instruções (32 KB) e L1 de dados (48 KB) separadas enquanto L2, L3 e DRAM são unificadas.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> Separar a busca de instruções e o acesso a dados na ponta (L1) elimina o hazard estrutural entre IF e MEM, mas preservar L2/L3/RAM unificadas mantém a flexibilidade do modelo de programa armazenado (e proteção adicional exige o bit NX).<br><br>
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
      'Correto! Descreve exatamente a razão de existir da Harvard Modificada nos chips atuais.',
      'II justifica diretamente o compromisso de projeto descrito em I.',
      'II é verdadeira.',
      'I traz os tamanhos reais medidos no Xeon da aula.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'Harvard Modificada une velocidade (L1i e L1d separadas para busca e dados simultâneos) com flexibilidade (níveis inferiores unificados protegidos pelo bit NX).'
  },
  {
    id: 'bq-comp-03',
    format: 'Cálculo & Traçado',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'A mesma função C <code>proximo(int passo, int total)</code> foi compilada com <code>clang 18 -O2</code> para quatro ISAs na Semana 2. Assinale a relação correta entre largura de instrução, registradores e tamanho de código observado:',
    options: [
      'RISC-V (RV32IM) gerou instruções de tamanho variável entre 1 e 5 bytes.',
      'ARM Thumb (Cortex-M0+) ocupou 12 bytes com 6 instruções fixas de 2 bytes; x86-64 ocupou 14 bytes com 5 instruções variáveis; RISC-V RV32IM ocupou 20 bytes com 5 instruções de 4 bytes; AVR (8 bits) usou pares de registradores r24:r25 para int.',
      'x86-64 precisou de mais bytes que RISC-V porque não possui modo de endereçamento por deslocamento.',
      'No AVR (Arduino Uno), cada int de 16 bits cabe em metade de um registrador de 32 bits.',
      'Comparar CPUs pelo número de instruções (IC) garante sempre qual chip termina primeiro.'
    ],
    correct: 1,
    optionNotes: [
      'RISC-V RV32IM tem instruções fixas de 4 bytes (32 bits); quem varia de 1 a 5+ bytes é x86-64.',
      'Exato! Reproduz os valores exatos da comparação de ISAs de S02.',
      'x86-64 ocupou 14 B < 20 B do RISC-V.',
      'AVR é 8 bits; por isso um int de 16 bits ocupa 2 registradores (r24:r25).',
      'Tempo = IC × CPI × T_clock; IC isolado não define o vencedor.'
    ],
    explanation: 'Em S02, ARM Thumb gerou 12 B (2 B fixos), x86-64 gerou 14 B (variável), AVR gerou 14 B (8 bits usando pares r24:r25) e RISC-V 20 B (4 B fixos).'
  },
  {
    id: 'bq-comp-04',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Qual evento físico da história dos microprocessadores ocorreu por volta de 2005 e forçou a indústria a investir em múltiplos núcleos em vez de continuar subindo a frequência do clock?',
    options: [
      'O fim da Lei de Amdahl.',
      'O fim do escalonamento de Dennard (a tensão V parou de cair na mesma proporção, fazendo a potência dinâmica ∝ V²·f disparar).',
      'A substituição da SRAM por DRAM dentro das caches L1.',
      'O surgimento do algoritmo de Tomasulo.',
      'A adoção obrigatória do protocolo MESI em microcontroladores de 1 núcleo.'
    ],
    correct: 1,
    optionNotes: [
      'Lei de Amdahl é uma lei matemática de paralelismo, não um limite físico de silício.',
      'Correto! Com V travado próximo a ~1 V, subir f derretia o chip pela potência dinâmica ∝ V²·f.',
      'Caches L1 continuam usando SRAM.',
      'Tomasulo é de 1967.',
      'MESI serve para múltiplos núcleos com caches independentes.'
    ],
    explanation: 'Por volta de 2005 acabou o escalonamento de Dennard: como a tensão não podia mais baixar sem fuga de corrente, aumentar o clock ficou termicamente inviável.'
  },
  {
    id: 'bq-comp-05',
    format: 'Cálculo & Traçado',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Em uma hierarquia de 2 níveis, L1 tem <code>t₁ = 1 ciclo</code> e taxa de falta <code>m₁ = 10%</code>. L2 tem <code>t₂ = 10 ciclos</code> e taxa de falta local <code>m₂ = 20%</code>, com penalidade da DRAM de <code>100 ciclos</code>. Qual é o AMAT total desse sistema?',
    options: [
      '3,0 ciclos',
      '4,0 ciclos',
      '11,0 ciclos',
      '21,0 ciclos',
      '30,0 ciclos'
    ],
    correct: 1,
    optionNotes: [
      '3,0 seria 1 + 0,10×20, esquecendo t₂ ou a DRAM.',
      'Exato! AMAT_L2 = 10 + 0,20×100 = 30 ciclos. AMAT_total = 1 + 0,10×30 = 4,0 ciclos.',
      '11,0 seria sem considerar a DRAM na L2 (1 + 0,10×100).',
      'Faltou multiplicar a penalidade da DRAM por m₁.',
      '30 ciclos é apenas o AMAT visto da L2 para baixo.'
    ],
    explanation: 'AMAT = t₁ + m₁·(t₂ + m₂·penalidade_L2) = 1 + 0,10·(10 + 0,20·100) = 1 + 0,10·30 = 4,0 ciclos.'
  },
  {
    id: 'bq-comp-06',
    format: 'Afirmações I-III',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: `Sobre as 3 causas de faltas de cache (3Cs) e tecnologias de memória, analise:<br><br>
    <strong>I.</strong> Faltas <em>Compulsórias</em> ocorrem no primeiro acesso a um bloco que nunca esteve na cache (cold miss).<br>
    <strong>II.</strong> Faltas de <em>Conflito</em> acontecem quando dois blocos disputam o mesmo conjunto em uma cache de mapeamento direto ou associativa por conjunto, mesmo havendo espaço livre em outros conjuntos.<br>
    <strong>III.</strong> Memórias DRAM armazenam 1 bit com 1 transistor + 1 capacitor (exigindo refresh periódico), enquanto SRAM usa 6 transistores sem necessidade de refresh.<br><br>
    Está correto o que se afirma em:`,
    options: [
      'I, apenas.',
      'II, apenas.',
      'I e III, apenas.',
      'II e III, apenas.',
      'I, II e III.'
    ],
    correct: 4,
    optionNotes: [
      'II e III também estão corretas.',
      'I e III também estão corretas.',
      'II também está correta.',
      'I também está correta.',
      'Correto! Todas as três afirmações correspondem exatamente à S02.'
    ],
    explanation: 'Os 3Cs são Compulsórias (1º acesso), Capacidade (cache menor que o conjunto de trabalho) e Conflito (colisão no índice). SRAM=6T sem refresh; DRAM=1T+1C com refresh.'
  },
  {
    id: 'bq-comp-07',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Qual vulnerabilidade de hardware demonstrada por Kim et al. (2014) e explorada pelo Project Zero (2015) permite inverter bits em posições adjacentes da memória apenas fazendo leituras repetidas na mesma linha?',
    options: [
      'Buffer Overflow.',
      'Rowhammer na DRAM.',
      'Flush+Reload na cache L3.',
      'Dangling Else.',
      'Anomalia de Belady.'
    ],
    correct: 1,
    optionNotes: [
      'Buffer overflow é falha de escrita fora dos limites em software.',
      'Exato! Rowhammer explora interferência elétrica entre linhas vizinhas da DRAM (afetando 110 de 129 módulos testados) para escalar privilégios.',
      'Flush+Reload mede tempo de acesso à cache.',
      'Dangling Else é ambiguidade gramatical.',
      'Belady é fenômeno de paginação FIFO.'
    ],
    explanation: 'Rowhammer induz bit flips em linhas vizinhas da DRAM através de ativações rápidas repetidas em uma linha agressora.'
  },
  {
    id: 'bq-comp-08',
    format: 'Estudo de Caso',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'No artigo clássico <em>Reflections on Trusting Trust</em> (1984), Ken Thompson demonstrou um problema na cadeia de tradução (Compilador → Montador → Linker → Loader). Qual foi o alerta principal desse trabalho?',
    options: [
      'Que montadores são sempre mais lentos que interpretadores Python.',
      'Que um binário de compilador comprometido pode injetar um backdoor no sistema operacional e se autoperpetuar ao recompilar novos compiladores, sem deixar nenhum rastro no código-fonte.',
      'Que a arquitetura Harvard impede totalmente qualquer injeção de código.',
      'Que o linker não consegue resolver símbolos entre arquivos objeto.',
      'Que a porta NAND não é suficiente para construir um processador.'
    ],
    correct: 1,
    optionNotes: [
      'Não tem relação com velocidade de interpretadores.',
      'Exato! Por isso não basta auditar apenas o código-fonte se a toolchain de compilação não for confiável.',
      'Francillon & Castelluccia (2008) mostraram ataques mesmo em AVR Harvard.',
      'Linkers resolvem referências normalmente.',
      'NAND é universal.'
    ],
    explanation: 'Thompson mostrou que confiar no código-fonte não garante segurança se o binário do compilador usado para construí-lo estiver comprometido.'
  },
  {
    id: 'bq-comp-09',
    format: 'Cálculo & Traçado',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Um pipeline ideal de 6 estágios executa uma sequência longa de instruções independentes. Comparando a execução com e sem pipeline quando o número de instruções N tende ao infinito, o que acontece com a latência de 1 instrução e com o speedup de vazão?',
    options: [
      'A latência individual cai para 1/6 e o speedup tende a 1.',
      'A latência individual não cai (permanece ≥ 6 ciclos), enquanto o speedup de vazão tende a 6×.',
      'Ambos os valores tendem a 6×.',
      'A latência cai pela metade e o speedup tende a 12×.',
      'Não há ganho de vazão sem execução fora de ordem.'
    ],
    correct: 1,
    optionNotes: [
      'Inverteu latência com vazão!',
      'Exato! Latência é 6 ciclos (tempo de atravessar IF..WB); vazão sobe até 1 instrução/ciclo → speedup → k = 6.',
      'Pipeline nunca reduz latência individual.',
      'Falso.',
      'Pipeline em ordem já alcança até 1 IPC ideal.'
    ],
    explanation: 'Pipeline aumenta vazão (throughput) sobrepondo instruções; para N→∞, (N·k)/(k+N−1) → k = 6, mantendo a latência individual em k ciclos.'
  },
  {
    id: 'bq-comp-10',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Qual foi o resultado chave do experimento <code>desvio.c</code> no Colab da Aula S02 (vetor de 10⁶ inteiros entre 0 e 255 no AMD EPYC 7B12 @ 2,25 GHz)?',
    options: [
      'O vetor ordenado foi 10× mais lento que o embaralhado devido à falta de localidade espacial.',
      'No limiar 128 (50% de desvios tomados aleatoriamente), o vetor embaralhado sofreu ~500 mil erros de previsão (~17,6 ciclos por erro, levando 4,387 ms) enquanto o ordenado teve apenas 1 transição e levou 0,483 ms.',
      'O previsor TAGE acertou 100% do vetor embaralhado porque 128 é potência de 2.',
      'Ambos levaram exatamente o mesmo tempo pois -O1 remove todos os desvios.',
      'O limiar 256 causou o maior número de erros de previsão.'
    ],
    correct: 1,
    optionNotes: [
      'Foi o contrário: o ordenado foi ~9× mais rápido!',
      'Exato! Dados reais medidos no notebook aula02_cc08_colab_atividade.ipynb.',
      'Dados aleatórios uniformes têm entropia máxima de 50% no limiar 128 — imprevisíveis por qualquer previsor!',
      'Foi compilado com -fno-if-conversion justamente para manter o desvio.',
      'No limiar 256 o desvio nunca é tomado (0% erros).'
    ],
    explanation: 'No limiar 128, dados aleatórios geram ~50% de erros de previsão (~500 mil flushes de ~17,6 ciclos), enquanto dados ordenados erram apenas uma vez na transição.'
  },
  {
    id: 'bq-comp-11',
    format: 'Afirmações I-III',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: `Sobre paralelismo, Taxonomia de Flynn e SMT (Simultaneous Multithreading), avalie:<br><br>
    <strong>I.</strong> A soma vetorial com instruções AVX (uma instrução operando sobre vários dados ao mesmo tempo) exemplifica SIMD na taxonomia de Flynn e DLP (Data-Level Parallelism).<br>
    <strong>II.</strong> O uso de múltiplos acumuladores independentes (K=1 → K=10) no experimento <code>acum.c</code> quebrou cadeias de dependência RAW e explorou ILP (Instruction-Level Parallelism).<br>
    <strong>III.</strong> O SMT (como Hyper-Threading) é imune a ataques de canal lateral porque threads distintas no mesmo núcleo possuem portas de execução fisicamente isoladas.<br><br>
    É correto o que se afirma em:`,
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
      'Correto! I e II estão certas; III é falsa porque threads SMT dividem portas e caches (ataque PortSmash, 2018).',
      'III é falsa.',
      'III é falsa.',
      'III é falsa.'
    ],
    explanation: 'Threads em SMT compartilham recursos do mesmo núcleo (portas de execução, cache L1), o que permitiu ataques como o PortSmash (2018).'
  },
  {
    id: 'bq-comp-12',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'O compilador do módulo de controle monta o grafo de dependências da rotina de vestir (meia → sapato, calça → sapato, camisa → blusa). Qual verificação estrutural é obrigatória antes de gerar o código da rotina, e qual alerta legal acompanha os registros de demora do paciente?',
    options: [
      'Permitir apenas 1 ordem fixa das 120 permutações e publicar os tempos em HTTP aberto.',
      'Detectar e recusar ciclos no grafo de dependências (para evitar deadlock na rotina) e tratar horários/demoras das peças como dados pessoais sensíveis de saúde pela LGPD (art. 5º, II).',
      'Usar escalonamento FIFO no grafo sem verificar ciclos.',
      'Remover dependências entre meia e sapato via renomeação de registradores.',
      'Armazenar os tempos sem proteção porque dados motores não entram na LGPD.'
    ],
    correct: 1,
    optionNotes: [
      'Existem 20 ordens válidas e os dados são sensíveis.',
      'Exato! Conteúdo explícito da aplicação de S02 Pipelines ao projeto.',
      'Um ciclo (ex.: A antes de B e B antes de A) travaria a rotina para sempre.',
      'Dependências entre objetos físicos não desaparecem por renomeação.',
      'LGPD art. 5º, II enquadra dados referentes à saúde como sensíveis.'
    ],
    explanation: 'Um grafo de dependências com ciclo gera deadlock na rotina; e métricas de execução de pacientes configuram dados sensíveis de saúde sob a LGPD.'
  },
  {
    id: 'bq-comp-13',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'No Linux (<code>struct task_struct</code>), ao monitorar dois processos por 5 segundos no Xeon da Semana 3, o Processo X teve 2.310 trocas voluntárias (<code>nvcsw</code>) e 0 involuntárias, enquanto o Processo Y teve 1 voluntária e 1.360 involuntárias (<code>nivcsw</code>). Como você classifica X e Y?',
    options: [
      'X é CPU-bound e Y é I/O-bound.',
      'X é I/O-bound (sai voluntariamente ao esperar E/S/sleep) e Y é CPU-bound (expulso involuntariamente ao estourar a fatia de tempo).',
      'Ambos estão em deadlock.',
      'X está rodando no modelo N:1 e Y causou thrashing.',
      'Y nunca passou pelo estado Pronto.'
    ],
    correct: 1,
    optionNotes: [
      'Classificações invertidas.',
      'Correto! Dados reais da S03: I/O-bound cede CPU voluntariamente (Exec→Espera = nvcsw); CPU-bound sofre preempção do escalonador (Exec→Pronto = nivcsw).',
      'Em deadlock ficariam bloqueados sem trocar contexto 1.360 vezes.',
      'Não há relação com thrashing aqui.',
      'Toda preempção involuntária devolve Y para Pronto.'
    ],
    explanation: 'nvcsw conta transições Execução→Espera (I/O-bound); nivcsw conta preempções Execução→Pronto no fim do quantum (CPU-bound).'
  },
  {
    id: 'bq-comp-14',
    format: 'Diagnóstico de Código',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Em sistemas Unix, um processo pai executa <code>fork()</code> e logo depois o processo filho chama <code>execlp(...)</code>, enquanto um operador tenta encerrar um processo travado usando <code>SIGTERM</code> e depois <code>SIGKILL</code>. Qual afirmação está correta?',
    options: [
      'fork() retorna 0 no processo pai e o PID do pai no filho.',
      'fork() cria uma cópia com novo PID e espaço de endereçamento (retornando 0 no filho); exec() troca o programa mantendo o mesmo PID; SIGTERM pode ser capturado pelo processo, mas SIGKILL (kill -9) não pode ser tratado nem ignorado.',
      'exec() cria sempre uma thread no mesmo espaço de endereçamento do pai.',
      'SIGKILL permite ao processo executar um callback de salvamento antes de fechar.',
      'Sinais não funcionam para processos em estado Pronto.'
    ],
    correct: 1,
    optionNotes: [
      'Retorna 0 no filho e PID do filho no pai.',
      'Exato! Resume exatamente a seção 5.11 da aula S03.',
      'exec() substitui a imagem do processo atual mantendo seu PID.',
      'Quem permite tratamento/cleanup é SIGTERM ou SIGINT; SIGKILL mata no kernel imediatamente.',
      'Sinais pendentes são entregues pelo kernel independentemente.'
    ],
    explanation: 'fork() clona o processo (retorno 0 no filho), exec() carrega novo binário no mesmo PID, SIGTERM é tratável e SIGKILL é irrevogável.'
  },
  {
    id: 'bq-comp-15',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Qual argumento de segurança levou o navegador Google Chrome a implementar o <em>Site Isolation</em> (2018), alocando abas de origens distintas em processos separados em vez de threads do mesmo processo?',
    options: [
      'Reduzir o uso de memória RAM em 90%.',
      'Criar fronteira de isolamento entre espaços de endereçamento para impedir que código malicioso na mesma memória explore falhas como Spectre para ler segredos de outros sites.',
      'Aumentar o clock da CPU do usuário.',
      'Evitar usar chamadas de sistema fork/spawn.',
      'Permitir que uma aba altere diretamente os registradores de outra.'
    ],
    correct: 1,
    optionNotes: [
      'Pelo contrário: processos isolados consomem MAIS RAM e mais trocas.',
      'Exato! Threads compartilham espaço de endereçamento; só processos separam memória contra leitura especulativa cross-site.',
      'Navegador não altera clock físico.',
      'Usa mais criação de processos, não menos.',
      'O objetivo é justamente isolar.'
    ],
    explanation: 'Como threads dividem o mesmo espaço de memória, o Chrome isola sites em processos separados (sandbox + Site Isolation) mesmo pagando mais RAM.'
  },
  {
    id: 'bq-comp-16',
    format: 'Asserção-Razão',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: `Sobre o Algoritmo de Peterson para exclusão mútua entre duas threads:<br><br>
    <strong>I.</strong> Quando executado sem barreiras de memória no Intel Xeon com 2 núcleos durante o benchmark da Aula S04, o algoritmo de Peterson perdeu entre 0,5% e 0,8% dos incrementos.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> O algoritmo clássico assume ordenação sequencial estrita de memória, mas processadores e compiladores modernos reordenam leituras e escritas independentes, permitindo que ambas as threads entrem juntas na região crítica se não houver barreira de memória.<br><br>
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
      'Perfeito! Resultado real demonstrado nos slides de S04.',
      'II explica exatamente por que Peterson falhou em hardware multicore moderno.',
      'II é verdadeira.',
      'I relata exatamente a medição do curso (0% perda só após colocar barreira).',
      'Ambas são verdadeiras.'
    ],
    explanation: 'Sem barreira de memória (memory fence), buffers de escrita e reordenação de instruções violam a premissa sequencial de Peterson, deixando duas threads entrarem na RC.'
  },
  {
    id: 'bq-comp-17',
    format: 'Cálculo & Traçado',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Um semáforo contador inicia em <code>canais = 2</code>. Ocorre a sequência: <code>A:DOWN, B:DOWN, A:UP, C:DOWN, D:DOWN, E:DOWN, B:UP, C:UP</code>. Ao final dessa sequência, quais processos estão com acesso aos canais (ativos) e qual o valor de <code>canais</code>?',
    options: [
      'A e B ativos | canais = 2.',
      'D e E ativos | canais = 0 (nos UPs de B e C, os acordados consumiram as vagas sem aumentar o contador).',
      'A, D e E ativos | canais = 1.',
      'Todos em deadlock | canais = −2.',
      'C e D ativos | canais = 2.'
    ],
    correct: 1,
    optionNotes: [
      'A e B já deram UP e liberaram.',
      'Exato! Traçado passo a passo do Ex. 1 de S04: A↓(1), B↓(0), A↑(1), C↓(0), D↓(fila [D]), E↓(fila [D,E]), B↑(acorda D, count=0), C↑(acorda E, count=0).',
      'Semáforo nunca permite 3 ao mesmo tempo se iniciou em 2.',
      'Semáforos nunca ficam negativos nessa implementação (e não há deadlock).',
      'C já deu UP no último passo.'
    ],
    explanation: 'Nos UPs de B e C havia threads na fila de espera (D e E), que receberam a vaga imediatamente mantendo count = 0 (como __up no kernel Linux).'
  },
  {
    id: 'bq-comp-18',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Quais são as 4 condições necessárias e simultâneas de Coffman et al. (1971) para ocorrer deadlock, e qual estratégia o PostgreSQL 16 adotou na demonstração da aula S04?',
    options: [
      'Preempção, Espera ocupada, Cache L1, Starvation | PostgreSQL usa Banqueiro preventivo.',
      'Exclusão mútua, Espera por recurso (hold and wait), Não preempção e Espera circular | PostgreSQL detecta ciclos após deadlock_timeout (1 s) e corrige dando ROLLBACK em uma das transações.',
      'Exclusão mútua, Paginação, Thrashing e DMA | PostgreSQL mata o servidor inteiro.',
      'Apenas Espera circular basta | PostgreSQL proíbe travas.',
      'FIFO, SJF, RR e Aging | PostgreSQL usa semáforos contadores de 4 lugares.'
    ],
    correct: 1,
    optionNotes: [
      'Condições incorretas.',
      'Exato! Condições exatas de Coffman + caso real do PostgreSQL 16 (ERROR 40P01: deadlock detected → ROLLBACK em T1).',
      'Mistura termos de memória/E/S.',
      'São necessárias todas as 4 condições simultâneas.',
      'São políticas de escalonamento, não de deadlock.'
    ],
    explanation: 'Deadlock requer Exclusão mútua, Hold and wait, Não preempção e Espera circular. O PostgreSQL usa detecção + correção por rollback após timeout.'
  },
  {
    id: 'bq-comp-19',
    format: 'Cálculo & Traçado',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Em um sistema com 10 instâncias de um recurso e três processos — <code>P1(máx=8, aloc=3)</code>, <code>P2(máx=4, aloc=2)</code> e <code>P3(máx=6, aloc=3)</code> — qual é o estado inicial segundo o Algoritmo do Banqueiro?',
    options: [
      'Estado inseguro porque P1 precisa de 5 e só há 2 livres.',
      'Estado seguro com sequência possível <P2, P1, P3> ou <P2, P3, P1> (livres iniciais = 2 → P2 devolve 2 = 4 → P3 precisa 3 ≤ 4 → devolve 3 = 7 → P1 precisa 5 ≤ 7).',
      'Deadlock imediato entre P1 e P3.',
      'Estado seguro apenas se P3 terminar primeiro com 2 livres.',
      'Estado inseguro porque a soma dos máximos (18) é maior que 10.'
    ],
    correct: 1,
    optionNotes: [
      'P2 precisa só de 2 ≤ 2 livres e ao terminar sobe os livres para 4, destravando P3 (falta 3 ≤ 4)!',
      'Perfeito! <P2, P3, P1> funciona (nota: <P2, P1, P3> falharia no passo 2 pois P1 precisa 5 > 4, mas existe a sequência segura <P2, P3, P1>!).',
      'Há sequência segura (<P2, P3, P1>), logo não há deadlock.',
      'P3 precisa de 3 e só há 2 livres inicialmente.',
      'A soma dos máximos superar o total é normal no Banqueiro.'
    ],
    explanation: 'Livres = 10 − (3+2+3) = 2. P2 (falta 2) conclui → livres = 4. P3 (falta 3) conclui → livres = 7. P1 (falta 5) conclui. Sequência segura <P2, P3, P1>.'
  },
  {
    id: 'bq-comp-20',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Qual a diferença entre hardware atômico no ARM Cortex-M0+ (RP2040), ARM Cortex-M4, AVR (Arduino Uno) e x86-64 ao compilar <code>atomic_fetch_add(&saldo, 1)</code>?',
    options: [
      'Todas as quatro arquiteturas usam exatamente a instrução lock incl.',
      'x86-64 usa lock incl; Cortex-M4 usa ldrex/strex (LL/SC); AVR desabilita interrupções (ATOMIC_BLOCK cli); e Cortex-M0+ não possui instrução atômica na CPU (usa chamada auxiliar ou os 32 spinlocks em hardware do RP2040).',
      'Cortex-M0+ tem mais instruções atômicas vetoriais que x86-64.',
      'AVR usa protocolo MESI de 4 estados.',
      'Cortex-M4 proíbe uso de semáforos.'
    ],
    correct: 1,
    optionNotes: [
      'lock incl é específica do x86.',
      'Exato! Corresponde diretamente ao comparativo de compilação de S04.',
      'M0+ é minimalista (ARMv6-M) sem instruções atômicas nativas de leitura-modificação-escrita.',
      'AVR é monocore sem cache coerente.',
      'Cortex-M4 implementa LL/SC (ldrex/strex) justamente para suportar sincronização.'
    ],
    explanation: 'Em S04 foram comparadas as saídas reais: x86 (lock incl), RISC-V A (amoadd), ARM M4 (ldrex/strex), AVR (ATOMIC_BLOCK cli) e M0+ (spinlocks de HW no RP2040).'
  },
  {
    id: 'bq-comp-21',
    format: 'Cálculo & Traçado',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Três tarefas chegam em t = 0: <code>T1 = 8</code>, <code>T2 = 2</code>, <code>T3 = 4</code>. Comparando as políticas não preemptivas FIFO e SJF, quais são os respectivos tempos médios de espera?',
    options: [
      'FIFO = 6,00 | SJF = 2,67',
      'FIFO = 2,67 | SJF = 6,00',
      'FIFO = 4,67 | SJF = 4,67',
      'FIFO = 8,00 | SJF = 2,00',
      'FIFO = 5,33 | SJF = 3,33'
    ],
    correct: 0,
    optionNotes: [
      'Exato! FIFO (T1,T2,T3): esperas 0, 8, 10 → média 18/3 = 6,00. SJF (T2,T3,T1): esperas 0, 2, 6 → média 8/3 ≈ 2,67.',
      'Inverteu as políticas.',
      'SJF sempre minimiza a espera média frente a FIFO com comboio.',
      'T1=8 é o burst, não a média.',
      'Erro de soma nas esperas.'
    ],
    explanation: 'FIFO: T1 espera 0, T2 espera 8, T3 espera 10 (média 18/3 = 6,00). SJF (ordem T2=2, T3=4, T1=8): esperas 0, 2, 6 (média 8/3 ≈ 2,67).'
  },
  {
    id: 'bq-comp-22',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Sobre Memória Virtual (paginação, TLB, huge pages e leitura antecipada) nos testes reais de S05, qual afirmação é VERDADEIRA?',
    options: [
      'Usar huge pages de 2 MiB aumentou o número de page faults de 515 para 262.147.',
      'Páginas de 2 MiB reduziram page faults de 262.147 para 515 e melhoraram a cobertura da TLB; já a leitura antecipada (read-ahead) reduziu acessos a disco de 65.536 para 1 ao ler arquivo de 256 MiB.',
      'Um page fault sem acesso a disco custa mais que um page fault com acesso ao SSD.',
      'O Linux usa apenas FIFO puro para substituir páginas desde a versão 6.1.',
      'A TLB traduz endereços lendo o disco SSD diretamente.'
    ],
    correct: 1,
    optionNotes: [
      'Inverteu os números medidos (4 KiB = 262.147 faults; 2 MiB = 515 faults).',
      'Exato! Reproduz fielmente as medições reais do Xeon em S05.',
      'Page fault sem disco = 1,9 µs; com disco = 37 µs (~20× mais caro).',
      'Linux usa multi-gen LRU desde 6.1.',
      'TLB é cache de hardware de traduções recentes na CPU.'
    ],
    explanation: 'Huge pages diminuem a pressão sobre a TLB e o nº de faults na alocação inicial; read-ahead evita dezenas de milhares de faults sequenciais ao disco.'
  },
  {
    id: 'bq-comp-23',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'O que diferencia o algoritmo de substituição de páginas do <strong>Relógio (Segunda Chance)</strong> da política <strong>FIFO pura</strong>?',
    options: [
      'O Relógio usa o futuro exato dos acessos como o algoritmo Ótimo.',
      'Antes de expulsar a página mais antiga apontada pelo ponteiro circular, o Relógio verifica seu bit de referência R: se R = 1, zera R (dando segunda chance) e avança; só remove quando acha R = 0.',
      'O Relógio sofre da anomalia de Belady em grau dobrado.',
      'O Relógio expulsa sempre a página com maior contador LFU sem usar bits de hardware.',
      'O Relógio funciona apenas quando há 1 frame físico.'
    ],
    correct: 1,
    optionNotes: [
      'Previsão do futuro é exclusiva do algoritmo Ótimo teórico.',
      'Exato! O bit R evita expulsar páginas antigas que continuam sendo usadas ativamente.',
      'Dar segunda chance aproxima LRU e mitiga a fraqueza da FIFO.',
      'LFU usa contadores de frequência; Relógio usa bit R.',
      'Funciona sobre lista circular de todos os frames.'
    ],
    explanation: 'O algoritmo do Relógio aperfeiçoa o FIFO circular checando o bit de referência R: páginas recentemente usadas recebem R=0 e sobrevivem mais uma volta.'
  },
  {
    id: 'bq-comp-24',
    format: 'Análise Técnica',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Sobre a arquitetura de Gerência de E/S (Machado & Maia Cap. 12) e comparação entre camadas e hardware embarcado, assinale a opção correta:',
    options: [
      'O device driver fica no espaço de usuário e depende diretamente dos registradores do processador sem passar pelo subsistema de E/S.',
      'As camadas vão do topo independente do hardware (processo → subsistema de E/S) até a base específica (device driver no núcleo → controlador → dispositivo); além disso, microcontroladores pequenos sem MMU não fazem memória virtual, embora alguns tenham MPU para proteger regiões.',
      'Um controlador de E/S não possui registradores nem buffer próprio.',
      'Em leituras por DMA com O_DIRECT, blocos menores (4 KiB) geram menos interrupções que blocos de 1 MiB.',
      'O Arduino Uno (2 KiB SRAM) executa paginação por demanda em cartão SD nativamente.'
    ],
    correct: 1,
    optionNotes: [
      'Drivers residem no kernel (ou núcleo do RTOS como Zephyr) e abaixo do subsistema independente de E/S.',
      'Exato! Une perfeitamente a seção 12.1 de S05 com a aplicação em microcontroladores (MMU vs. MPU).',
      'Controladores têm registradores e buffers.',
      'Blocos de 4 KiB geraram 65.536 IRQs (2,49 s) vs. apenas 256 IRQs (0,11 s) em 1 MiB!',
      'ATmega328P não tem MMU nem suporte de paginação.'
    ],
    explanation: 'E/S organiza-se de camadas independentes no topo para drivers/controladores específicos na base; MCUs sem MMU não têm memória virtual, usando eventualmente MPU.'
  },
  {
    id: 'bq-comp-25',
    format: 'Cálculo & Traçado',
    subjectId: 'computacao',
    subjectName: 'Computação',
    subjectColor: '#3b82f6',
    prompt: 'Uma aplicação lê 128 KiB de áudio via DMA. Com blocos de 512 B (10 µs por interrupção), qual será o tempo gasto pela CPU apenas atendendo às interrupções, e por que usar blocos de 4 KiB é preferível?',
    options: [
      '2.560 µs (256 IRQs) | Blocos de 4 KiB reduzem para 32 IRQs (320 µs), multiplicando por 8 o trabalho por interrupção.',
      '512 µs | Blocos de 4 KiB aumentam para 256 IRQs.',
      '128 µs | Não muda nada no DMA.',
      '10 µs no total porque DMA gera apenas 1 interrupção para toda a memória.',
      '25.600 µs | Blocos de 512 B sempre são mais rápidos que 4 KiB.'
    ],
    correct: 0,
    optionNotes: [
      'Perfeito! 128 KiB = 131.072 B. 131.072 / 512 = 256 blocos × 10 µs = 2.560 µs. Com 4 KiB: 128/4 = 32 blocos × 10 µs = 320 µs!',
      'Inverteu o efeito do tamanho do bloco.',
      'Cada transferência de bloco gera 1 IRQ ao terminar.',
      'Gera 1 IRQ por bloco programado.',
      'Erro de fator 10 e inversão de conclusão.'
    ],
    explanation: '128 KiB / 512 B = 256 IRQs → 2.560 µs. Com blocos de 4 KiB, cai para 32 IRQs → 320 µs (mesma tendência medida no Xeon em S05).'
  }
];

export const BANCO_EMBARCADOS = [
  {
    id: 'bq-emb-01',
    format: 'Análise Técnica',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'No esquema elétrico da Instrução 1 (<code>ligacao-nano.svg</code>), como são ligados o LED externo e o botão físico ao Arduino Nano?',
    options: [
      'LED externo diretamente no pino D13 sem resistor; botão no pino D2 ligado a 5 V com pull-up.',
      'LED externo no pino D9 em série com resistor de 220 Ω (ânodo no resistor, cátodo no GND); botão entre D2 e GND usando INPUT_PULLUP (solto = HIGH, pressionado = LOW).',
      'Botão ligado em A0 com divisor resistivo de 10 MΩ.',
      'LED externo ligado no pino RX (D0) para piscar junto com a UART.',
      'Botão em D2 usando OUTPUT e resistor de 220 Ω para o GND.'
    ],
    correct: 1,
    optionNotes: [
      'D13 é o LED_BUILTIN interno; LED externo sem resistor pode queimar o pino.',
      'Exato! Especificação fiel de ligacao-nano.png/.svg e dos .ino.',
      'Não há leitura analógica A0 na Instrução 1.',
      'D0/D1 são reservados para comunicação Serial USB.',
      'Botão é entrada (INPUT_PULLUP), não OUTPUT.'
    ],
    explanation: 'O circuito usa D9 + 220 Ω → LED → GND e botão entre D2 e GND configurado com INPUT_PULLUP (ativo em LOW).'
  },
  {
    id: 'bq-emb-02',
    format: 'Diagnóstico de Código',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'No arquivo <code>nao_bloqueante.ino</code>, quais três tarefas cooperativas são chamadas diretamente em toda iteração de <code>loop()</code> sem uso de <code>delay()</code>?',
    options: [
      'esperaComando(), delay(500) e readAnalog().',
      'recebeSerial(), piscaLedVida() e verificaBotao().',
      'conectar(), lerContinuamente() e desconectar().',
      'AGUARDAR_OBJETO(), INDICAR() e INSTRUIR().',
      'setup(), Serial.flush() e abort().'
    ],
    correct: 1,
    optionNotes: [
      'esperaComando() e delay() são do firmware bloqueante.',
      'Correto! São exatamente as três funções do superloop cooperativo de nao_bloqueante.ino.',
      'Essas pertencem ao JavaScript app.js no navegador.',
      'Essas são primitivas Q?JO! em funcoes-qjo.js.',
      'setup() roda apenas uma vez na inicialização.'
    ],
    explanation: 'Em nao_bloqueante.ino, loop() executa continuamente recebeSerial(), piscaLedVida() (via millis) e verificaBotao() (debounce de 30 ms).'
  },
  {
    id: 'bq-emb-03',
    format: 'Diagnóstico de Código',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'Na comunicação serial entre Arduino Nano e <code>app.js</code>, o que acontece imediatamente quando o usuário clica em "Conectar" e abre a porta serial a 115200 baud, e o que a página faz se o sinal esperado não chegar?',
    options: [
      'A página envia "BOOT" e desliga o Arduino.',
      'Abrir a porta USB reinicia o Arduino Nano automaticamente, que envia "READY BLOQUEANTE" ou "READY NAO_BLOQUEANTE"; a página aguarda até TEMPO_MAX_READY_MS = 3000 ms antes de liberar os botões por fallback.',
      'O navegador trava indefinidamente enquanto não chegar "OK PONG".',
      'O Arduino apaga a memória flash e entra no bootloader permanentemente.',
      'A porta serial fecha sozinha após 500 ms se não houver comando LED ON.'
    ],
    correct: 1,
    optionNotes: [
      'Quem inicia o handshake enviando READY é o próprio Arduino no setup().',
      'Exato! Comportamento documentado nos comentários de app.js (linhas 428-432).',
      'Há um setTimeout de 3000 ms justamente para não travar em placas sem auto-reset.',
      'O reset apenas reinicia o sketch da flash.',
      'Não existe auto-fechamento em 500 ms.'
    ],
    explanation: 'O sinal DTR da abertura serial reinicia o Nano/Uno, que envia READY no setup(). Se não chegar em 3 s, esperaReady libera a interface mesmo assim.'
  },
  {
    id: 'bq-emb-04',
    format: 'Asserção-Razão',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: `Sobre temporização não bloqueante no Arduino:<br><br>
    <strong>I.</strong> A comparação <code>if (agora - ultimoPisca &gt;= intervaloPisca)</code> usando variáveis <code>unsigned long</code> continua funcionando sem erro mesmo após os ~49,7 dias em que <code>millis()</code> zera e recomeça.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> Na aritmética sem sinal módulo 2³², subtrair um valor próximo de 2³² de um valor recém-transbordado próximo de 0 produz exatamente o intervalo decorrido positivo.<br><br>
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
      'Exato! Esse é o motivo matemático do comentário clássico em nao_bloqueante.ino.',
      'II prova matematicamente por que a subtração unsigned long é segura no rollover.',
      'II é verdadeira.',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'Em inteiros sem sinal de 32 bits (módulo 2³²), a diferença (agora − anterior) dá sempre o delta correto durante o wrap-around.'
  },
  {
    id: 'bq-emb-05',
    format: 'Diagnóstico de Código',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'No firmware <code>nao_bloqueante.ino</code>, o que ocorre quando o computador envia uma linha de 45 caracteres terminada em <code>\\n</code>?',
    options: [
      'O Arduino executa os 45 caracteres normalmente.',
      'Após atingir TAMANHO_MAX_LINHA = 32, a flag linhaLongaDemais fica true, o excedente é descartado sem estourar a SRAM e ao chegar "\\n" o Arduino responde "ERR LINHA_LONGA".',
      'O Arduino reinicia por watchdog.',
      'Os últimos 32 caracteres sobrescrevem os 13 primeiros.',
      'Envia "EVT LINHA_LONGA" em loop infinito.'
    ],
    correct: 1,
    optionNotes: [
      'O limite é 32 caracteres.',
      'Correto! Lógica exata de recebeSerial() em nao_bloqueante.ino.',
      'A proteção justamente evita corrupção de heap/crash.',
      'Os caracteres extras após 32 são descartados, não sobrescrevem o início.',
      'O prefixo é ERR, não EVT.'
    ],
    explanation: 'recebeSerial() reserva 32 bytes (bufferSerial.reserve(32)) e descarta excessos até encontrar \\n, devolvendo ERR LINHA_LONGA.'
  },
  {
    id: 'bq-emb-06',
    format: 'Análise Técnica',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'No código <code>bloqueante.ino</code>, o comando <code>WAIT 15000</code> é enviado pela interface. Qual resposta o Arduino devolve e por quê?',
    options: [
      'OK WAIT 15000 após 15 segundos.',
      'ERR TEMPO_INVALIDO, porque a validação aceita apenas 0 < ms ≤ 10000.',
      'ERR COMANDO_DESCONHECIDO, porque WAIT só existe no nao_bloqueante.ino.',
      'OK PONG após 10 segundos.',
      'Nenhuma resposta, pois delay(15000) dá overflow em long.'
    ],
    correct: 1,
    optionNotes: [
      'Há limite máximo explícito de 10000 ms no código.',
      'Exato! Em bloqueante.ino: `if (ms <= 0 || ms > 10000) { Serial.println("ERR TEMPO_INVALIDO"); return; }`.',
      'WAIT existe apenas no bloqueante.ino justamente para demonstrar o congelamento.',
      'Não retorna OK PONG.',
      'long suporta até ~2,14 bilhões.'
    ],
    explanation: 'bloqueante.ino valida `0 < ms <= 10000`, devolvendo ERR TEMPO_INVALIDO caso contrário.'
  },
  {
    id: 'bq-emb-07',
    format: 'Análise Técnica',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'Sobre os requisitos de suporte e segurança da Web Serial API em <code>pagina/index.html</code> e <code>app.js</code>, qual alternativa está correta?',
    options: [
      'Funciona nativamente em qualquer navegador (inclusive Safari/Firefox) abrindo o arquivo direto via file://.',
      'Exige navegador baseado em Chromium (Chrome/Edge) em contexto seguro (localhost ou HTTPS) verificando "serial" in navigator; possui limite circular MAX_LINHAS_LOG = 500 e insere mensagens via textContent.',
      'Usa WebSockets na porta 80 para conversar com o USB sem permissão do usuário.',
      'Não requer interação do usuário no seletor requestPort().',
      'Aceita comandos somente em minúsculas porque o Arduino não converte caixa.'
    ],
    correct: 1,
    optionNotes: [
      'Firefox e Safari não oferecem Web Serial e file:// não garante contexto seguro em diversos fluxos.',
      'Exato! Todos os detalhes conferem com index.html e app.js.',
      'Web Serial API fala direto via navigator.serial.requestPort() sem servidor WebSocket.',
      'requestPort() abre obrigatoriamente o seletor de permissão por clique do usuário.',
      'executaComando() faz cmd.toUpperCase(), tornando o protocolo case-insensitive.'
    ],
    explanation: 'Web Serial requer Chrome/Edge + localhost/HTTPS e autorização explícita via requestPort(). O log usa textContent (anti-XSS) limitado a 500 linhas.'
  },
  {
    id: 'bq-emb-08',
    format: 'Diagnóstico de Código',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'Qual a sequência correta implementada em <code>desconectar()</code> no arquivo <code>app.js</code> para liberar todos os streams e fechar a porta serial sem travar em <em>locks</em> pendentes?',
    options: [
      'Chamar porta.close() imediatamente sem cancelar o leitor nem aguardar lendo.',
      'Marcar fechando = true, limpar esperaReady, chamar leitor.cancel(), aguardar a Promise lendo e fimLeitura, fechar escritor e aguardar fimEscrita, e só então porta.close().',
      'Recarregar a página com window.location.reload().',
      'Enviar "DISCONNECT" para o Arduino e esperar ERR.',
      'Apagar os elementos HTML do log.'
    ],
    correct: 1,
    optionNotes: [
      'porta.close() lança erro se os Readable/WritableStreams ainda estiverem travados (locked)!',
      'Correto! Reproduz exatamente a ordem limpa das linhas 437–452 de app.js.',
      'Seria uma gambiarra que fecha sem liberar hardware.',
      'Não há comando DISCONNECT no firmware.',
      'Log visual não libera stream serial.'
    ],
    explanation: 'Streams da Web Serial mantêm locks; é preciso cancelar o reader, aguardar o fim do loop de leitura, fechar o writer e só então chamar porta.close().'
  },
  {
    id: 'bq-emb-09',
    format: 'Análise Técnica',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'Compare as implementações de comunicação Web Serial entre a <strong>Instrução 1 (<code>app.js</code>)</strong> e a <strong>Instrução 3 (<code>monitor-serial-v2.html</code>)</strong>:',
    options: [
      'Ambas usam exatamente o mesmo baud rate 115200 e TransformStream.',
      'app.js usa baud 115200 e pipeline TextDecoderStream + TransformStream(SeparadorDeLinhas), enquanto monitor-serial-v2.html usa baud 9600, TextDecoder({stream:true}) manual com split(/\\r?\\n/) e listener explícito navigator.serial.addEventListener("disconnect", ...).',
      'monitor-serial-v2.html só consegue enviar comandos e não lê respostas.',
      'app.js usa RF24 e monitor-serial-v2.html fala apenas com 1 LED no pino 9.',
      'Nenhuma das duas trata o retorno de carro \\r enviado pelo Serial.println().'
    ],
    correct: 1,
    optionNotes: [
      'monitor-serial-v2.html tem 9600 selecionado e não usa TransformStream.',
      'Exato! Comparação precisa entre os dois códigos do Prof. Tomaz.',
      'monitor-serial-v2 possui readLoop() contínuo.',
      'É o inverso: monitor-serial-v2 fala com Uno_RF24.',
      'Ambas tratam \\r\\n (replace(/\\r$/, "") em app.js e split(/\\r?\\n/) na v2).'
    ],
    explanation: 'app.js adota Streams (TextDecoderStream/TransformStream) a 115200 baud; monitor-serial-v2 usa reader direto com TextDecoder({stream:true}) a 9600 baud e evento disconnect.'
  },
  {
    id: 'bq-emb-10',
    format: 'Diagnóstico de Código',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'Em <code>funcoes-qjo.js</code>, o aluno altera a tabela no seu <code>exercicio.js</code> para <code>OBJETOS = { 1: "escova", 2: "pasta" }</code> e chama <code>INDICAR("toalha")</code>. O que acontece?',
    options: [
      'Envia "0:p10" pela serial.',
      'moduloDoObjeto("toalha") lança Error("objeto desconhecido: toalha"), capturado pelo try/catch de executar() que registra a mensagem de erro no log e reabilita o botão EXECUTAR EXERCÍCIO.',
      'Cria automaticamente o módulo 3 no Arduino Uno_RF24.',
      'Retorna null após 20 segundos.',
      'Pisca os módulos 1 e 2 alternadamente.'
    ],
    correct: 1,
    optionNotes: [
      'moduloDoObjeto lança exceção quando não acha o objeto.',
      'Correto! Rastreia perfeitamente moduloDoObjeto() em funcoes-qjo.js + executar() em monitor-serial-v2.html.',
      'Hardware RF24 não é criado por JS.',
      'Timeout só existe em AGUARDAR_OBJETO.',
      'Não existe fallback de piscar ambos.'
    ],
    explanation: 'moduloDoObjeto() valida a existência do nome em OBJETOS; se ausente, lança Error, tratado no try/catch/finally da página.'
  },
  {
    id: 'bq-emb-11',
    format: 'Análise Técnica',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'No protocolo do <code>Uno_RF24</code> da Instrução 3, qual comando faz o módulo 2 piscar o LED com período de 1 segundo e qual comando o desliga?',
    options: [
      '"LED 2 ON" e "LED 2 OFF"',
      '"2:p10" (10 décimos de segundo = 1 s) e "2:p0" (parar de piscar)',
      '"PING 2" e "WAIT 1000"',
      '"EVT MOD 2" e "OK MOD 2"',
      '"INDICAR(2)" e "PARAR(2)" literalmente enviados pela serial'
    ],
    correct: 1,
    optionNotes: [
      'Sintaxe inexistente no Uno_RF24.',
      'Exato! Documentado em funcoes-qjo.js (linhas 683-684).',
      'São comandos da Instrução 1.',
      'EVT/OK são da Instrução 1.',
      'INDICAR("sapatos") é a função JS que traduz para enviarLinha("2:p10").'
    ],
    explanation: 'As primitivas INDICAR e PARAR_INDICACAO traduzem o objeto em ID de módulo e enviam "<N>:p10" e "<N>:p0" via enviarLinha().'
  },
  {
    id: 'bq-emb-12',
    format: 'Estudo de Caso',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'Na rotina de <code>exercicio.js</code> (Etapa 1: meias; Etapa 2: sapatos, <code>TEMPO_ETAPA = 20000</code>), se o usuário acerta as meias em 5 s e na Etapa 2 não aperta nenhum botão durante 20 s, qual mensagem exata aparece ao final?',
    options: [
      '"Exercício concluído com êxito!"',
      '"Exercício não concluído: objeto errado (meias)."',
      '"Exercício não concluído: tempo esgotado."',
      '"ERR TEMPO_INVALIDO"',
      '"[Módulo 2] Botão PRESSIONADO"'
    ],
    correct: 2,
    optionNotes: [
      'ok ficou false após o timeout na Etapa 2.',
      'sinalizado na Etapa 2 ficou null, não "meias".',
      'Exato! Na Etapa 2, AGUARDAR_OBJETO retorna null ao expirar o timer → cai em else if (sinalizado === null).',
      'Mensagem do firmware bloqueante da Instr. 1.',
      'Ninguém apertou o módulo 2.'
    ],
    explanation: 'Com ok=false e sinalizado===null após a Etapa 2 estourar os 20 s, exercicio.js chama INSTRUIR("Exercício não concluído: tempo esgotado.").'
  },
  {
    id: 'bq-emb-13',
    format: 'Asserção-Razão',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: `Sobre o tratamento de eventos seriais em <code>funcoes-qjo.js</code>:<br><br>
    <strong>I.</strong> Se o paciente apertar acidentalmente o botão do módulo 1 antes de o terapeuta clicar em "EXECUTAR EXERCÍCIO" (ou entre etapas enquanto não há espera ativa), o programa ignora esse clique sem travar nem corromper a próxima etapa.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> A variável de callback <code>entregarObjeto</code> permanece definida como <code>null</code> fora da execução de <code>AGUARDAR_OBJETO()</code>, fazendo a guarda <code>if (m && entregarObjeto && OBJETOS[m[1]])</code> em <code>verificarObjeto()</code> não disparar.<br><br>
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
      'Exato! Essa guarda impede que cliques espúrios fora de hora fiquem "guardados" para etapas futuras.',
      'II explica exatamente o mecanismo de I.',
      'II é verdadeira.',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'Como entregarObjeto só existe enquanto uma Promise de AGUARDAR_OBJETO está pendente, eventos fora da janela são logados na tela mas ignorados pela lógica de etapas.'
  },
  {
    id: 'bq-emb-14',
    format: 'Análise Técnica',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'Nos comentários de <code>nao_bloqueante.ino</code> (<code>verificaBotao()</code>), qual é a diferença entre as variáveis <code>leituraAnterior</code> e <code>estadoBotao</code>?',
    options: [
      'Nenhuma; ambas guardam exatamente o mesmo valor o tempo todo.',
      'leituraAnterior guarda a última leitura crua (que pode trepidar durante os 30 ms de bounce), enquanto estadoBotao guarda apenas o estado confirmado estável após TEMPO_DEBOUNCE.',
      'estadoBotao é analógico e leituraAnterior é digital.',
      'leituraAnterior pertence ao LED D9 e estadoBotao ao LED D13.',
      'estadoBotao só atualiza quando a página web envia READ BTN.'
    ],
    correct: 1,
    optionNotes: [
      'Se fossem iguais o algoritmo não filtraria trepidações.',
      'Exato! Sempre que leitura != leituraAnterior, ultimaMudanca reinicia; só quando passam 30 ms estáveis e leitura != estadoBotao dispara o evento EVT!',
      'Ambos são int HIGH/LOW de digitalRead().',
      'Ambos controlam o botão D2.',
      'verificaBotao() roda em toda iteração do loop() independentemente da página.'
    ],
    explanation: 'Separar a leitura crua (leituraAnterior) do estado consolidado (estadoBotao) permite reiniciar o timer a cada repique e só emitir EVT após 30 ms de estabilidade.'
  },
  {
    id: 'bq-emb-15',
    format: 'Análise Técnica',
    subjectId: 'embarcados',
    subjectName: 'Embarcados',
    subjectColor: '#06b6d4',
    prompt: 'Qual a relação arquitetural entre o compilador da matéria de Programação (Prof. Resina) e o código de <code>exercicio.js</code> + <code>funcoes-qjo.js</code> da Instrução 3 (Prof. Tomaz)?',
    options: [
      'Nenhuma; Q?JO! só roda em Python de desktop.',
      'O compilador traduz a linguagem Q?JO! escrita pela terapeuta (frontend: léxico, sintático/AST, semântico) para código JavaScript assíncrono (backend) que chama as primitivas do runtime funcoes-qjo.js sobre a Web Serial API.',
      'funcoes-qjo.js executa dentro do bootloader do ATmega328P.',
      'O Arduino compila código JavaScript nativamente em sua EEPROM.',
      'A Web Serial API substitui a necessidade de análise sintática e semântica.'
    ],
    correct: 1,
    optionNotes: [
      'Em sala o Resina demonstrou transpilação para Python, mas no projeto integrador do módulo o backend gera JS para o runtime Web Serial do Tomaz.',
      'Exato! Fecha perfeitamente a integração entre Programação, Embarcados e Computação no projeto CC08.',
      'funcoes-qjo.js roda no navegador.',
      'Arduino roda C++ compilado para AVR.',
      'O código da terapeuta passa por todo o frontend do compilador antes de virar JS.'
    ],
    explanation: 'No projeto CC08, a IDE compila a linguagem Q?JO! para JavaScript usando primitivas como INSTRUIR, INDICAR e await AGUARDAR_OBJETO ligadas ao Arduino mestre RF24.'
  }
];
