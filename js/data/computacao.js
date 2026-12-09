// Conteudo completo de Computacao (Prof. Joao Luisi - Semanas 2 a 5)

export const computacaoSubject = {
  id: 'computacao',
  name: 'Computação',
  subtitle: 'Arquitetura de Computadores & Sistemas Operacionais',
  professor: 'Prof. João Luisi',
  weeks: 'Semanas 2 a 5',
  color: '#3b82f6',
  icon: 'cpu',
  overview: 'Da porta NAND à memória virtual e escalonamento em tempo real: entenda como CPU, caches, pipelines, threads, semáforos, deadlocks e E/S determinam desempenho, previsibilidade e segurança no dispositivo de rotinas.',
  lessons: [
    // =========================================================================
    // AULA 1: S02 - Arquitetura: Fundamentos e Memória
    // =========================================================================
    {
      id: 'comp-s02-arq',
      week: 'Semana 2',
      title: 'Arquitetura: Fundamentos, ISA e Hierarquia de Memória',
      summary: 'Portas lógicas universais, Von Neumann vs. Harvard, ISA, Equação de Desempenho, Lei de Amdahl, Caches, AMAT, Coerência MESI, Memória Virtual e Rowhammer.',
      estimatedMinutes: 35,
      labId: 'amat-amdahl',
      materials: [
        { type: 'pdf', title: 'Slides S02 — Arquitetura: Fundamentos e Memória', path: 'Computação - João Luisi/S02 - Arquitetura Fundamentos e Memoria.pdf' }
      ],
      sections: [
        {
          id: 'pilha-nand-von',
          title: '1. Da Porta NAND ao Chip Real (Von Neumann × Harvard)',
          blocks: [
            {
              type: 'text',
              html: `<p>Um sistema computacional é uma <strong>pilha de abstrações</strong>: transistores formam portas lógicas, que formam CPU, memória e E/S, expostos por uma <strong>ISA</strong> ao compilador, que traduz a linguagem da terapeuta para o módulo de controle da rotina.</p>
              <p>Na base booleana, a porta <strong>NAND</strong> (só retorna <code>0</code> quando A=1 e B=1) e a porta <strong>NOR</strong> são <strong>universais</strong>: qualquer função lógica pode ser construída só com NANDs:</p>`
            },
            {
              type: 'code',
              lang: 'logica booleana',
              caption: 'Construindo NOT, AND e OR apenas com NAND',
              code: 'NOT A   = NAND(A, A)\nA AND B = NOT(NAND(A, B)) = NAND(NAND(A, B), NAND(A, B))\nA OR B  = NAND(NOT A, NOT B)'
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: 'Anatomia de um chip real: OpenTitan Earl Grey (lowRISC)',
              html: `<p>Um SoC moderno integra no mesmo silício: núcleo <strong>Ibex</strong> (RISC-V), quatro tipos de memória (<strong>ROM</strong> de partida, <strong>SRAM</strong> de dados, <strong>RRAM</strong> não volátil e <strong>OTP</strong> gravada uma vez), barramento crossbar <strong>TL-UL</strong>, periféricos (GPIO, UART, I2C, SPI, USB) e segurança (AES, HMAC e <strong>dois núcleos em lockstep</strong> para detectar falhas físicas induzidas).</p>`
            },
            {
              type: 'table',
              headers: ['Modelo', 'Organização da Memória', 'Vantagem', 'Limitação / Segurança'],
              rows: [
                ['<strong>Von Neumann (1945)</strong>', 'Instruções e dados na mesma memória e mesmo barramento.', 'Flexível: programa pode carregar/gerar outro código.', '<strong>Gargalo de Von Neumann</strong> (1 busca/vez) + risco de dado ser executado como código (exige bit <strong>NX</strong>).'],
                ['<strong>Harvard (Mark I, 1944)</strong>', 'Memórias e caminhos separados para instruções e dados.', 'Busca instrução e dado em paralelo.', 'Programa não vira dado com facilidade (ex.: AVR/Arduino Uno só executa da Flash).'],
                ['<strong>Harvard Modificada (Prática)</strong>', 'L1i (ex. 32 KB) e L1d (ex. 48 KB no Xeon) separadas; L2, L3 e DRAM unificadas.', 'Paralelismo na ponta + flexibilidade na RAM.', 'Harvard ajuda, mas não blinda (Francillon & Castelluccia, 2008: injeção em sensores AVR).']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-1-1',
              prompt: 'Por que o conjunto {AND, OR, NOT} é funcionalmente completo, mas apenas {NAND} (ou {NOR}) é chamado de universal mínimo na aula?',
              options: [
                'Porque a NAND é mais rápida que AND e OR em qualquer tecnologia CMOS.',
                'Porque uma única porta (NAND) consegue gerar NOT, AND e OR — logo gera qualquer circuito combinacional sozinha.',
                'Porque portas NAND não consomem energia estática nem dinâmica.',
                'Porque {AND, OR, NOT} só funciona em arquiteturas Harvard.'
              ],
              correct: 1,
              optionNotes: [
                'O critério de universalidade é expressividade lógica, não velocidade.',
                'Exato! {AND, OR, NOT} é suficiente, mas não mínimo; NAND sozinha constrói todas as outras.',
                'Todo circuito CMOS real consome energia dinâmica proporcional a V²·f.',
                'Portas lógicas são a camada abaixo da arquitetura de memória.'
              ],
              explanation: 'Universalidade significa que um único tipo de porta (NAND ou NOR) basta para sintetizar NOT, AND, OR e qualquer função booleana.'
            }
          ]
        },
        {
          id: 'isa-desempenho-amdahl',
          title: '2. ISA, Cadeia de Tradução, Desempenho e Lei de Amdahl',
          blocks: [
            {
              type: 'text',
              html: `<p>A <strong>ISA (Instruction Set Architecture)</strong> é o contrato entre software e hardware. Mesma ISA (ex.: x86 em Intel vs. AMD) pode ter <strong>organizações (microarquiteturas)</strong> completamente diferentes. Segundo Hennessy (1.3), uma ISA é definida por <strong>7 dimensões</strong>: classe (registrador-memória x86 vs. load-store RISC-V/ARM), endereçamento/alinhamento, modos de endereçamento, operandos, operações, fluxo de controle e codificação (fixa 32 bits no RISC-V vs. variável no x86).</p>
              <p>Comparando a mesma função C <code>proximo(int passo, int total)</code> em <code>clang 18 -O2</code>: <strong>x86-64</strong> gera 5 inst (14 B); <strong>ARM Thumb</strong> 6 inst (12 B, 2 B fixos); <strong>RISC-V RV32IM</strong> 5 inst (20 B, 4 B fixos, sem desvio); <strong>AVR 8-bit</strong> 7 inst (14 B, usando pares <code>r24:r25</code> para <code>int</code> de 16 bits).</p>`
            },
            {
              type: 'callout',
              variant: 'formula',
              title: 'Equação Fundamental de Desempenho e Lei de Amdahl',
              html: `<div class="math-block">Tempo = IC × CPI × T<sub>clock</sub> = <span class="frac"><span class="num">IC × CPI</span><span class="den">f</span></span></div>
              <ul>
                <li><strong>IC</strong> (contagem de instruções): alterado por algoritmo, compilador e ISA.</li>
                <li><strong>CPI</strong> (ciclos por instrução): alterado por organização, ISA e um pouco pelo compilador.</li>
                <li><strong>T<sub>clock</sub></strong> (período): alterado por tecnologia e organização.</li>
              </ul>
              <div class="math-block">Speedup = <span class="frac"><span class="num">1</span><span class="den">(1 − F) + F / S</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; Teto (S → ∞) = <span class="frac"><span class="num">1</span><span class="den">1 − F</span></span></div>
              <p>Onde <strong>F</strong> é a fração do tempo original acelerada e <strong>S</strong> é o fator de melhoria nessa fração. Por volta de 2005 o <strong>escalonamento de Dennard</strong> acabou (V parou de cair; potência dinâmica ∝ V²·f), estagnando o clock e empurrando ganhos para múltiplos núcleos.</p>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Armadilha: Comparar CPUs pelo Clock ("3 GHz > 2 GHz")',
              html: `<p>Falso! Duas CPUs de ISAs ou microarquiteturas diferentes têm <strong>IC</strong> e <strong>CPI</strong> distintos. A única medida confiável (Hennessy 1.8) é o <strong>tempo real de execução em programas reais</strong>. Além disso, lembre do alerta de Ken Thompson (1984, <em>Reflections on Trusting Trust</em>): a cadeia Compilador → Montador → Linker → Loader precisa ser confiável, pois um compilador comprometido pode injetar backdoors sem aparecer no código-fonte.</p>`
            },
            {
              type: 'callout',
              variant: 'project',
              title: 'Exercício 1 da Aula: "O gargalo é a pessoa" (Cortex-M0+ 125 MHz)',
              html: `<p>Cortex-M0+ a 125 MHz, CPI=1,2, interpretado=150 inst/passo vs. nativo=15 inst/passo, rotina de 40 passos, pessoa leva 4 peças × 40 s = <strong>160 s</strong>.</p>
              <ul>
                <li>Tempo por passo interpretado: <code>150 × 1,2 / 125 MHz = 1,44 µs</code> → rotina: <code>40 × 1,44 µs = 57,6 µs</code>.</li>
                <li>Nativo: <code>0,144 µs/passo</code> (10× mais rápido na CPU).</li>
                <li>Pela Lei de Amdahl no sistema total: <code>F = 57,6 µs / 160 s ≈ 3,6 × 10⁻⁷</code> → speedup global <strong>1,0000003×</strong>!</li>
              </ul>
              <p><strong>Lição de decisão arquitetural:</strong> escolher bytecode interpretado vs. código nativo no dispositivo NÃO se decide por velocidade da CPU, e sim por memória, atualização sem regravar firmware, segurança (validação em sandbox) e energia!</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-1-2',
              prompt: 'Se você acelera em 10× (S = 10) uma rotina que consome exatamente metade (F = 0,5) do tempo de execução de um sistema, qual será o speedup total aproximado?',
              options: [
                '5,0×, pois metade do programa ficou 10 vezes mais rápida.',
                '2,0× exatamente.',
                '1,82× (menor que 2×), porque a outra metade não acelerada já limita o ganho.',
                '10,0× se o compilador reduzir o CPI.'
              ],
              correct: 2,
              optionNotes: [
                'Erro comum: aplicar S diretamente sem somar a fração não acelerada (1 - F).',
                '2× seria o teto teórico apenas se S → ∞ (a parte acelerada zerasse o tempo).',
                'Perfeito! 1 / ((1 - 0,5) + 0,5 / 10) = 1 / 0,55 ≈ 1,818×.',
                'A Lei de Amdahl já incorpora o impacto líquido no tempo total.'
              ],
              explanation: 'Pela Lei de Amdahl: Speedup = 1 / ((1 − 0,5) + 0,5/10) = 1 / 0,55 ≈ 1,82×. Mesmo com S = ∞, o teto seria 1/(1 − 0,5) = 2×.'
            }
          ]
        },
        {
          id: 'hierarquia-cache-amat',
          title: '3. Parede da Memória, Cache, AMAT, MESI e Rowhammer',
          blocks: [
            {
              type: 'text',
              html: `<p>Em 20 anos (Gholami et al., 2024), FLOPS cresceram <strong>60.000×</strong>, mas banda de DRAM cresceu só <strong>100×</strong>. Na escala proporcional medida no Xeon da aula (L1 ≈ 1,7–2 ns = <strong>1 s</strong>): <strong>L2 = 3,5 s</strong>, <strong>L3 = 32 s</strong> e <strong>DRAM = 1 min 40 s (~170 ns)</strong>! Por isso exploramos <strong>localidade temporal</strong> (dado usado tende a ser reusado) e <strong>localidade espacial</strong> (vizinhos tendem a ser acessados).</p>`
            },
            {
              type: 'table',
              headers: ['As 4 Perguntas da Cache', 'Opções e Conceitos-Chave'],
              rows: [
                ['1. Onde o bloco fica?', 'Mapeamento Direto (1 lugar), Associativo por Conjunto (<em>n</em> vias), Totalmente Associativo (qualquer lugar).'],
                ['2. Como achar?', 'Endereço = <code>[ tag | índice | deslocamento ]</code>. Índice aponta o conjunto; tag confirma acerto.'],
                ['3. Substituição & 3Cs?', 'Políticas: LRU, Aleatório, FIFO. Faltas: <strong>Compulsórias</strong> (1º acesso), <strong>Capacidade</strong> (não cabe) e <strong>Conflito</strong> (disputa no mesmo conjunto).'],
                ['4. Política de escrita?', '<strong>Write-through</strong> (escreve cache + memória) vs. <strong>Write-back</strong> (escreve só na cache e marca <em>dirty bit</em>; grava na memória só ao expulsar).']
              ]
            },
            {
              type: 'callout',
              variant: 'formula',
              title: 'AMAT (Average Memory Access Time)',
              html: `<div class="math-block">AMAT = t<sub>acerto</sub> + m × penalidade</div>
              <p>Para 2 níveis: <code>AMAT = t<sub>L1</sub> + m<sub>L1</sub> × (t<sub>L2</sub> + m<sub>L2</sub> × penalidade<sub>L2</sub>)</code>.</p>
              <p><strong>Exemplo do RP2040 (XIP da aula):</strong> cache XIP de 16 KB, acerto = 1 ciclo, penalidade da flash = 50 ciclos. Com taxa de falta <code>m = 4%</code> → <code>AMAT = 1 + 0,04 × 50 = 3 ciclos</code>. Num laço de 6 KB (cabe na cache, localidade temporal), <code>m = 0,2%</code> → <code>AMAT = 1,1 ciclo</code>. Colocar a rotina do botão na SRAM (<code>__not_in_flash_func</code> / <code>IRAM_ATTR</code>) garante pior caso previsível mesmo durante gravação na flash.</p>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Armadilha no AMAT + Segurança em Memória',
              html: `<ul>
                <li><strong>Armadilha AMAT:</strong> Todo acesso paga <code>t<sub>acerto</sub></code>! Se a questão der o <em>tempo total de uma falta</em> (ex.: 100 ciclos já incluindo 2 ciclos de consulta), a penalidade é <code>100 − 2 = 98 ciclos</code>.</li>
                <li><strong>Coerência MESI:</strong> Núcleo 0 escreve <code>x=9</code> → invalida cópia na L1 do Núcleo 1 (estado <strong>I</strong>) e marca sua linha como <strong>M</strong> (Modified). Com write-back, L3/RAM ficam temporariamente desatualizadas até alguém precisar.</li>
                <li><strong>Canais laterais e falhas físicas:</strong> Diferença de 2 ns (cache) vs. 170 ns (RAM) permite ataques <strong>Flush+Reload</strong> e <strong>Spectre</strong>; <strong>Meltdown</strong> fura proteção de memória virtual/TLB; <strong>Rowhammer</strong> (leituras repetidas numa linha DRAM) inverte bits vizinhos e escala privilégio.</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-1-3',
              prompt: 'Num processador com L1 de t_acerto = 2 ciclos e taxa de falta m = 5%, sabe-se que quando ocorre falta o acesso completo demora 82 ciclos no total. Qual é o AMAT correto?',
              options: [
                '4,1 ciclos',
                '6,0 ciclos',
                '6,1 ciclos',
                '80,0 ciclos'
              ],
              correct: 1,
              optionNotes: [
                'Faltou somar t_acerto = 2 ciclos e descontou errado.',
                'Correto! Penalidade = 82 − 2 = 80 ciclos. AMAT = 2 + 0,05 × 80 = 2 + 4 = 6,0 ciclos.',
                'Você usou 82 como penalidade em vez de subtrair os 2 ciclos do acerto (2 + 0,05 × 82 = 6,1).',
                '80 ciclos é apenas a penalidade de uma falta, não a média.'
              ],
              explanation: 'Como 82 ciclos é o tempo TOTAL da falta, a penalidade adicional é 82 − 2 = 80 ciclos. Logo AMAT = 2 + 0,05 × 80 = 6,0 ciclos.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-c1-1', front: 'Quais portas lógicas são universais (cada uma constrói todas as outras sozinha)?', back: 'NAND e NOR. Ex.: NOT A = NAND(A,A); A AND B = NOT(NAND(A,B)); A OR B = NAND(NOT A, NOT B).' },
        { id: 'fc-c1-2', front: 'Qual a diferença entre arquitetura Von Neumann, Harvard e Harvard Modificada?', back: 'Von Neumann: memória e barramento únicos (gargalo + risco de executar dados). Harvard: instruções e dados separados. Harvard Modificada: L1i e L1d separadas, L2/L3/DRAM unificadas.' },
        { id: 'fc-c1-3', front: 'Escreva a Equação de Desempenho da CPU e quem influencia cada fator.', back: 'Tempo = IC × CPI × T_clock. IC: algoritmo, compilador, ISA. CPI: organização, ISA (e pouco compilador). T_clock: tecnologia e organização.' },
        { id: 'fc-c1-4', front: 'Qual a fórmula da Lei de Amdahl e seu teto quando S → ∞?', back: 'Speedup = 1 / ((1 − F) + F / S). Quando S → ∞, o teto é 1 / (1 − F).' },
        { id: 'fc-c1-5', front: 'Quais são os 3Cs das faltas de cache?', back: 'Compulsórias (primeiro acesso ao bloco), Capacidade (cache pequena demais para o conjunto de trabalho) e Conflito (dois blocos disputam o mesmo conjunto).' },
        { id: 'fc-c1-6', front: 'Diferença entre Write-through e Write-back + dirty bit.', back: 'Write-through grava na cache e na memória imediata. Write-back grava só na cache, marca dirty bit e só atualiza a memória quando o bloco é substituído.' },
        { id: 'fc-c1-7', front: 'Compare SRAM, DRAM e Flash e explique o que é Rowhammer.', back: 'SRAM (6T/bit, rápida, cara, sem refresh, caches); DRAM (1T+1C/bit, precisa refresh, RAM); Flash (não volátil, escrita lenta/desgaste). Rowhammer: leituras repetidas numa linha DRAM invertem bits em linhas vizinhas.' }
      ],
      questions: [
        {
          id: 'q-comp-arq-1',
          prompt: 'No Exercício 3 da aula ("Onde mora a rotina?"), um Arduino Uno (ATmega328P, arquitetura Harvard) tem 32 KB de Flash (0,5 KB bootloader + 12 KB firmware/interpretador), 2 KB de SRAM e 1 KB de EEPROM. Comparando gravar rotinas em bytecode na EEPROM (150 B) vs. código nativo na Flash (750 B), qual afirmação está CORRETA?',
          options: [
            'Como o AVR é Von Neumann, o bytecode da EEPROM pode ser executado diretamente como instruções da CPU.',
            'Cabem 6 rotinas em bytecode na EEPROM e 26 rotinas nativas na Flash livre, mas o bytecode é tratado como dado e pode ser validado e atualizado sem regravar o firmware.',
            'Código nativo na Flash é sempre mais seguro porque não precisa do bootloader para ser atualizado.',
            'A EEPROM é mais rápida que a SRAM porque não é volátil.'
          ],
          correct: 1,
          optionNotes: [
            'AVR é Harvard estrita: só executa instruções que estejam na memória Flash.',
            'Correto! floor(1024/150) = 6; Flash livre = 32768 − 512 − 12288 = 19968 B → floor(19968/750) = 26; e tratar rotina como dado permite validação de segurança pelo interpretador.',
            'Pelo contrário: código nativo exige bootloader/reprogramação e, se malicioso, assume controle total do chip.',
            'SRAM é a mais rápida; memórias não voláteis como Flash/EEPROM têm escrita mais lenta e com desgaste.'
          ],
          explanation: 'Na arquitetura Harvard do ATmega328P, instruções só rodam da Flash. Rotinas em bytecode na EEPROM/dados são lidas por um interpretador, permitindo validação antes de executar (ex.: rejeitar ESPERA sem timeout antes de AVISA).'
        },
        {
          id: 'q-comp-arq-2',
          prompt: 'Em uma arquitetura multiprocessador com protocolo de coerência MESI e política write-back, o Núcleo 0 altera x de 7 para 9 enquanto o Núcleo 1 também tinha x = 7 em sua L1. O que acontece imediatamente na L1 do Núcleo 1 e na RAM?',
          options: [
            'A L1 do Núcleo 1 é invalidada (estado I) e a L1 do Núcleo 0 fica em M; a RAM pode continuar com 7 até ser atualizada sob demanda.',
            'Ambos os núcleos ficam em estado S com x = 9 e a RAM é atualizada no mesmo ciclo.',
            'O hardware gera um page fault para sincronizar a TLB dos dois núcleos.',
            'A escrita falha porque o Núcleo 1 detém exclusividade permanente de leitura.'
          ],
          correct: 0,
          optionNotes: [
            'Exato! O Núcleo 0 pede exclusividade, invalida a cópia do Núcleo 1 (I) e marca a sua como Modified (M); em write-back, a RAM espera.',
            'Em write-back a RAM não é atualizada imediatamente.',
            'Page fault envolve tradução virtual/disco, não coerência de cache.',
            'O protocolo MESI coordena a invalidação automaticamente.'
          ],
          explanation: 'No MESI com write-back, escrever exige invalidar outras cópias (I) e marcar a linha local como M (Modified). Se o Núcleo 1 ler x depois, sofrerá falta e receberá 9 do Núcleo 0.'
        },
        {
          id: 'q-comp-arq-3',
          prompt: 'Qual falha de segurança de hardware citada na aula explora diretamente a diferença de latência entre um acerto na L1 (~2 ns) e uma busca na DRAM (~170 ns) combinada ou não com especulação?',
          options: [
            'Fork bomb via criação ilimitada de processos.',
            'Canal lateral de cache (ex.: Flush+Reload / Spectre), onde o tempo de acesso denuncia o dado acessado.',
            'Estouro do timer millis() após 49,7 dias.',
            'Anomalia de Belady em substituição FIFO.'
          ],
          correct: 1,
          optionNotes: [
            'Fork bomb esgota tabela de processos/quotas ulimit.',
            'Correto! A diferença dramática de latência L1 vs. DRAM vaza informação via medição de tempo.',
            'Overflow de millis() é tema de firmware em Sistemas Embarcados.',
            'Belady é fenômeno de paginação em Sistemas Operacionais.'
          ],
          explanation: 'Ataques de canal lateral de cache (Flush+Reload 2014, Spectre 2018) medem o tempo de resposta (~2 ns vs. ~170 ns) para inferir quais linhas de cache foram tocadas.'
        },
        {
          id: 'q-comp-arq-4',
          prompt: 'Sobre a decisão entre uma ISA de rotina CISC (ex.: PASSO meia, 60, 120 → 20 bytes total) e RISC (primitivas SINAL, ESPERA, VAI, AVISA, APAGA → 148 bytes total) para o dispositivo de rotinas, qual análise está alinhada aos 4 critérios de decisão da disciplina?',
          options: [
            'A CISC é sempre superior porque ocupa 148 bytes a menos em qualquer cenário.',
            'A RISC ocupa mais espaço (6 rotinas em 1 KB vs. 51 na CISC), mas evita regravar o firmware quando a terapeuta precisa criar novas variações de comportamento.',
            'A RISC reduz a latência da pessoa ao calçar o sapato em 7,4×.',
            'Na RISC não é possível verificar regras de segurança antes da execução.'
          ],
          correct: 1,
          optionNotes: [
            'Ignora o trade-off de flexibilidade e acoplamento ao firmware.',
            'Perfeito! Mostra a decisão explícita, do que se abre mão (espaço: 6 vs. 51 rotinas em 1 KB) e o ganho arquitetural.',
            'O gargalo humano de 160 s não muda pela escolha da ISA.',
            'Justamente na RISC em bytecode é simples validar sequências (ex.: proibir ESPERA sem limite antes de AVISA).'
          ],
          explanation: 'A decisão compara números reais (20 B = 51 rotinas/KB vs. 148 B = 6 rotinas/KB) e troca densidade por flexibilidade sem regravar firmware.'
        }
      ]
    },

    // =========================================================================
    // AULA 2: S02 - Pipelines e Paralelismo
    // =========================================================================
    {
      id: 'comp-s02-pipe',
      week: 'Semana 2',
      title: 'Pipelines, Hazards, Especulação, ILP e Paralelismo',
      summary: 'Pipeline de 5 estágios, hazards e adiantamento (forwarding), dependências RAW/WAR/WAW, previsor de desvios, Tomasulo/ROB, Spectre, SMT, Flynn e atividade do Colab.',
      estimatedMinutes: 35,
      labId: 'pipeline-hazards',
      materials: [
        { type: 'pdf', title: 'Slides S02 — Pipelines e Paralelismo', path: 'Computação - João Luisi/S02 - Arquitetura Pipelines-paralelismo/S02 - Pipelines-paralelismo.pdf' },
        { type: 'code', title: 'Notebook Colab — Benchmarks de Desvio, ILP e SMT', path: 'Computação - João Luisi/S02 - Arquitetura Pipelines-paralelismo/aula02_cc08_colab_atividade.ipynb' }
      ],
      sections: [
        {
          id: 'pipeline-5-estagios',
          title: '1. Pipeline Clássico de 5 Estágios e Hazards',
          blocks: [
            {
              type: 'text',
              html: `<p>No pipeline clássico de 5 estágios — <code>IF</code> (busca), <code>ID</code> (decodifica e lê registradores), <code>EX</code> (ULA), <code>MEM</code> (memória de dados), <code>WB</code> (escreve registrador) — sobrepõem-se instruções diferentes em estágios distintos:</p>
              <ul>
                <li><strong>Sem pipeline:</strong> <code>N × k</code> ciclos.</li>
                <li><strong>Pipeline ideal:</strong> <code>k + (N − 1)</code> ciclos (vazão tende a 1 inst/ciclo; speedup tende a <code>k</code> quando <code>N → ∞</code>).</li>
              </ul>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Duas Armadilhas Clássicas de Pipeline',
              html: `<ul>
                <li><strong>"Pipeline acelera cada instrução": FALSO!</strong> A latência de uma instrução isolada não cai (na verdade sobe um pouco por causa dos registradores entre estágios); o que aumenta é a <strong>vazão (throughput)</strong>.</li>
                <li><strong>"Pipeline mais fundo é sempre melhor": FALSO!</strong> Mais estágios aumentam a penalidade em desvios errados e dependências (Pentium 4 chegou a 31 estágios e a Intel recuou para 14 no Core; BOOM v1→v3 subiu penalidade de 7→10→12 ciclos).</li>
              </ul>`
            },
            {
              type: 'table',
              headers: ['Tipo de Hazard', 'Causa', 'Solução Clássica'],
              rows: [
                ['<strong>Estrutural</strong>', 'Duas instruções disputam o mesmo recurso no mesmo ciclo (ex.: IF e MEM na mesma memória).', 'Separar caches L1 de instruções (L1i) e dados (L1d).'],
                ['<strong>De Dados</strong>', 'Instrução lê registrador que a anterior ainda está calculando.', '<strong>Adiantamento (forwarding/bypassing)</strong> ou reordenação pelo compilador (se não der, insere <strong>bolha/stall</strong>).'],
                ['<strong>De Controle</strong>', 'Não se sabe qual a próxima instrução até resolver um desvio (<code>if/for</code>).', '<strong>Previsão de desvio</strong> + execução especulativa (descarta se errar).']
              ]
            },
            {
              type: 'callout',
              variant: 'formula',
              title: 'Fórmulas do Pipeline, Adiantamento e Load-Use',
              html: `<div class="math-block">CPI<sub>real</sub> = 1 + ciclos de bolha por instrução &nbsp;&nbsp;|&nbsp;&nbsp; Ganho = <span class="frac"><span class="num">profundidade</span><span class="den">1 + bolhas por instrução</span></span></div>
              <p>Considerando escrita no banco de registradores na 1ª metade do ciclo e leitura na 2ª (Hennessy Ap. C):</p>
              <ul>
                <li><strong>ULA → ULA:</strong> 2 bolhas sem adiantamento | <strong>0 bolhas</strong> com adiantamento (resultado sai de EX e vai direto para EX seguinte).</li>
                <li><strong>Load → Uso (<code>lw</code> seguido de instrução que usa o dado):</strong> 2 bolhas sem adiantamento | <strong>1 bolha</strong> mesmo com adiantamento (o dado só fica pronto ao fim do estágio <code>MEM</code>!).</li>
              </ul>
              <p><strong>Exercício 2 da aula:</strong> em <code>1: lw t0,0(a0)</code>, <code>2: andi t1,t0,255</code>, <code>3: addi a0,a0,4</code>, <code>4: slli t1,t1,2</code>, há 1 bolha entre <code>1</code> e <code>2</code> (9 ciclos). O compilador move <code>3</code> para entre <code>1</code> e <code>2</code> → <strong>0 bolhas, 8 ciclos</strong>. Atenção: <code>3</code> não pode subir acima de <code>1</code> por causa da <strong>antidependência (WAR) em <code>a0</code></strong>!</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-2-1',
              prompt: 'Por que mesmo com adiantamento (forwarding) ativado, um par Load → Uso imediato ainda sofre 1 bolha no pipeline clássico de 5 estágios?',
              options: [
                'Porque o banco de registradores não permite ler e escrever no mesmo ciclo.',
                'Porque o valor lido da memória só fica disponível ao final do estágio MEM, tarde demais para o início do EX da instrução seguinte.',
                'Porque instruções lw causam hazard estrutural no estágio IF.',
                'Porque o adiantamento só funciona para desvios condicionais.'
              ],
              correct: 1,
              optionNotes: [
                'O banco de registradores escreve na 1ª metade e lê na 2ª metade do ciclo.',
                'Exato! O EX da instrução seguinte começaria exatamente no mesmo ciclo em que a lw ainda está no estágio MEM.',
                'Com L1i/L1d separadas não há conflito estrutural IF/MEM.',
                'Adiantamento resolve hazards de dados, não de controle.'
              ],
              explanation: 'Na instrução lw, o dado só sai ao fim do estágio MEM (ciclo 4), mas a instrução seguinte precisa dele no início do seu estágio EX (também ciclo 4) — impossível sem atrasar 1 ciclo (bolha).'
            }
          ]
        },
        {
          id: 'raw-war-waw-ooo',
          title: '2. RAW/WAR/WAW, Previsão de Desvios, OoO e SMT',
          blocks: [
            {
              type: 'table',
              headers: ['Dependência', 'Nome & Padrão (i antes de j)', 'Renomeação de Registradores Resolve?'],
              rows: [
                ['<strong>RAW</strong> (Read After Write)', 'Dependência <strong>verdadeira</strong> de dados: <code>j</code> lê o que <code>i</code> escreve.', '<strong>NÃO.</strong> Há fluxo real de valor entre instruções.'],
                ['<strong>WAR</strong> (Write After Read)', '<strong>Antidependência (de nome)</strong>: <code>j</code> escreve onde <code>i</code> ainda vai ler.', '<strong>SIM.</strong> Basta dar um registrador físico diferente para <code>j</code>.'],
                ['<strong>WAW</strong> (Write After Write)', '<strong>Dependência de saída (de nome)</strong>: <code>i</code> e <code>j</code> escrevem no mesmo registrador.', '<strong>SIM.</strong> Renomear evita que uma sobrescreva a outra fora de ordem.']
              ]
            },
            {
              type: 'callout',
              variant: 'formula',
              title: 'CPI com Previsor de Desvios',
              html: `<div class="math-block">CPI = 1 + f<sub>desvio</sub> × taxa_erro × penalidade</div>
              <p><strong>Ex. 1 da aula (5 estágios, 25% desvios, penalidade 2):</strong> Sem previsor = <code>1 + 0,25×2 = 1,50</code>; 85% acerto = <code>1 + 0,25×0,15×2 = 1,075</code> (ganho 1,40×); 95% acerto = <code>1,025</code> (ganho extra só 1,05× — retorno decrescente). Evolução: contador 2-bit → correlação (<code>gshare</code>) → torneio → <strong>TAGE</strong>.</p>`
            },
            {
              type: 'text',
              html: `<p>Processadores superescalares modernos usam <strong>Execução Fora de Ordem (algoritmo de Tomasulo, 1967)</strong>: buscam e decodificam <em>em ordem</em>, renomeiam registradores para eliminar WAR/WAW, executam <em>fora de ordem</em> conforme os dados chegam e fazem <strong>commit em ordem</strong> pelo <strong>ROB (Reorder Buffer)</strong>. Se um desvio especulado erra, o ROB descarta o estado arquitetural, <strong>mas alterações microarquiteturais (cache, previsor, TLB) permanecem</strong> — a raiz do <strong>Meltdown</strong> e do <strong>Spectre (2018)</strong>.</p>
              <p>Já o <strong>SMT (Simultaneous Multithreading / Hyper-Threading)</strong> mistura instruções de múltiplas threads no mesmo núcleo físico no mesmo ciclo, aproveitando unidades ociosas (ex.: quando uma thread está presa em cadeia RAW ou falta de cache). Cuidado de segurança: compartilhar portas de execução e caches permitiu o ataque <strong>PortSmash (2018)</strong>.</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-2-2',
              prompt: 'No código "1: lw t0, 0(a0); 2: addi t0, t0, 1; 3: sw t0, 0(a0); 4: lw t0, 4(a0)", qual dependência existe entre a instrução 3 e a instrução 4, e ela é eliminada por renomeação?',
              options: [
                'Dependência verdadeira RAW em t0; não pode ser eliminada.',
                'Dependência de nome WAR em t0 (4 escreve onde 3 lê); sim, renomear 4 para t1 a elimina.',
                'Dependência de saída WAW entre 3 e 4 apenas.',
                'Não existe dependência porque os endereços 0(a0) e 4(a0) são diferentes.'
              ],
              correct: 1,
              optionNotes: [
                '3 lê t0 e 4 escreve em t0 — a leitura vem antes da escrita, logo é WAR, não RAW.',
                'Perfeito! 3 lê t0 e 4 sobrescreve t0. Renomeando o bloco de 4 em diante para t1, os dois blocos rodam em paralelo em superescalar 2 vias (IPC = 2).',
                '3 não escreve em t0 (quem escreve é 1 e 2, tendo WAW com 4). Entre 3 e 4 especificamente é WAR.',
                'Os endereços de memória são distintos, mas ambas compartilham o nome de registrador t0.'
              ],
              explanation: 'Entre 3 (lê t0) e 4 (escreve t0) há uma antidependência WAR em t0. Renomear t0 para t1 no segundo bloco remove WAR e WAW e permite execução paralela.'
            }
          ]
        },
        {
          id: 'colab-flynn-risc',
          title: '3. Resultados do Colab, Taxonomia de Flynn e RISC × CISC Hoje',
          blocks: [
            {
              type: 'table',
              headers: ['Experimento no Colab (AMD EPYC 7B12 @ 2,25 GHz)', 'Resultado Medido & Explicação Arquitetural'],
              rows: [
                ['<strong>1. Previsor de desvios (<code>desvio.c</code>)</strong><br>10⁶ ints em [0..255], vários limiares', 'No limiar <strong>128</strong> (50% F/V imprevisível): vetor embaralhado levou <strong>4,387 ms</strong> vs. ordenado <strong>0,483 ms</strong> (~500 mil erros → ~7,8 ns/erro ≈ <strong>17,6 ciclos/erro</strong>). Ordenado tem só 1 transição F→V!'],
                ['<strong>2. ILP com K acumuladores (<code>acum.c</code>)</strong><br>4096 doubles, <code>-fno-tree-vectorize</code>', '<code>K=1</code>: <strong>1,005 ns (2,26 ciclos = latência RAW)</strong> → <code>K=4</code>: 0,240 ns → <code>K=10</code>: <strong>0,160 ns (0,36 ciclos/soma)</strong>. Múltiplos acumuladores quebram a cadeia RAW e expõem ILP até saturar as unidades de soma.'],
                ['<strong>3. SMT (<code>smt.c</code>)</strong><br>Modo <code>dep</code> vs. <code>ind</code>', 'No modo <code>dep</code> (cadeia RAW), 1 thread deixa a ULA ociosa esperando latência, então 2 threads no mesmo núcleo (SMT) ganham muito mais do que em <code>ind</code>, onde 1 thread já satura as ULAs.']
              ]
            },
            {
              type: 'text',
              html: `<p><strong>4 Modos de Paralelismo (Hennessy 1.2):</strong> <strong>ILP</strong> (instrução), <strong>DLP</strong> (dados — SIMD/GPUs), <strong>TLP</strong> (thread — SMT/multicore) e <strong>RLP</strong> (requisição — servidores). <strong>Taxonomia de Flynn (1966):</strong> <code>SISD</code> (uniprocessador até OoO), <code>SIMD</code> (AVX/GPUs), <code>MISD</code> (sem uso comercial), <code>MIMD</code> (multicore/clusters).</p>
              <p><strong>RISC × CISC moderno:</strong> desde o Pentium Pro (1995), CPUs x86 quebram instruções CISC internamente em <em>micro-ops</em> estilo RISC e rodam pipelines profundos OoO. O espectro RISC-V vai do <strong>Ibex</strong> (2 estágios em ordem) → <strong>Hazard3/RP2350</strong> (3 estágios) → <strong>CVA6</strong> (6 estágios, Linux) → <strong>XiangShan</strong> (OoO 6-wide, ROB 160, TAGE).</p>`
            },
            {
              type: 'callout',
              variant: 'project',
              title: 'Aplicação ao Projeto: Rotina Fora de Ordem & LGPD',
              html: `<p>Na rotina de vestir (meia, calça, camisa, blusa, sapato), só há 3 dependências reais (meia→sapato, calça→sapato, camisa→blusa), gerando <strong>20 ordens válidas entre 120 permutações</strong>. O compilador deve montar o grafo de dependências e <strong>recusar ciclos</strong> (senão há deadlock da rotina). Além disso, registrar horários e demoras nas peças constitui <strong>dado pessoal sensível de saúde (LGPD art. 5º, II)</strong>.</p>`
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-c2-1', front: 'O pipeline melhora a latência de uma instrução isolada ou a vazão (throughput)?', back: 'Melhora a VAZÃO (instruções concluídas por ciclo). A latência individual até sobe ligeiramente por causa dos registradores entre estágios.' },
        { id: 'fc-c2-2', front: 'Quais tipos de dependência são resolvidos por renomeação de registradores?', back: 'Dependências de nome: WAR (antidependência) e WAW (saída). A dependência verdadeira RAW NÃO é resolvida por renomeação.' },
        { id: 'fc-c2-3', front: 'O que garante que a execução fora de ordem (Tomasulo) mantenha semântica sequencial correta?', back: 'O ROB (Reorder Buffer): busca/decodificação em ordem, execução fora de ordem, mas confirmação (commit) estritamente em ordem.' },
        { id: 'fc-c2-4', front: 'Por que execução especulativa gera vulnerabilidades como Spectre e Meltdown mesmo descartando resultados errados?', back: 'Porque o ROB desfaz o estado arquitetural (registradores/RAM), mas NÃO desfaz o estado microarquitetural (linhas trazidas à cache, TLB, previsor), vazando segredos por tempo.' },
        { id: 'fc-c2-5', front: 'Na atividade Colab de desvios (desvio.c), por que o vetor ordenado foi ~9× mais rápido que o embaralhado no limiar 128?', back: 'No ordenado há apenas 1 transição falso→verdadeiro em 1 milhão de elementos (~0 erros de previsão); no embaralhado há ~500 mil erros pagando ~17,6 ciclos de flush cada.' },
        { id: 'fc-c2-6', front: 'Quais são as 4 classes da Taxonomia de Flynn e os 4 modos de paralelismo de Hennessy?', back: 'Flynn: SISD, SIMD, MISD, MIMD. Modos: ILP (instrução), DLP (dados), TLP (thread), RLP (requisição).' }
      ],
      questions: [
        {
          id: 'q-comp-pipe-1',
          prompt: 'Um processador com pipeline de 5 estágios executa 20% de instruções de desvio, com penalidade de 2 ciclos em caso de erro de previsão. Se um novo previsor sobe a taxa de acerto de 80% para 95%, qual a redução no CPI?',
          options: [
            'Cai de 1,40 para 1,10.',
            'Cai de 1,08 para 1,02.',
            'Cai de 1,20 para 1,05.',
            'Permanece 1,00 porque 5 estágios sempre têm CPI 1.'
          ],
          correct: 1,
          optionNotes: [
            '1,40 seria com 0% de acerto (sem previsão); com 80% de acerto, taxa de erro é 0,20.',
            'Exato! 80% acerto (erro 0,20): 1 + 0,20 × 0,20 × 2 = 1,08. 95% acerto (erro 0,05): 1 + 0,20 × 0,05 × 2 = 1,02.',
            'Faltou multiplicar pela fração de desvios (0,20) e pela penalidade (2).',
            'CPI ideal é 1; desvios errados adicionam ciclos extras.'
          ],
          explanation: 'CPI = 1 + f_desvio × taxa_erro × penalidade. Logo: 1 + 0,20×0,20×2 = 1,08 e 1 + 0,20×0,05×2 = 1,02.'
        },
        {
          id: 'q-comp-pipe-2',
          prompt: 'No experimento acum.c (soma de doubles sem vetorização), usar K = 1 acumulador deu 1,005 ns (~2,26 ciclos/soma), enquanto K = 10 caiu para 0,160 ns (~0,36 ciclos/soma). Qual o motivo exato dessa aceleração?',
          options: [
            'K = 10 ativa automaticamente SIMD (AVX-512) mesmo com vetorização desabilitada.',
            'K = 1 cria uma cadeia de dependência RAW que obriga cada soma a esperar a latência da anterior; K acumuladores independentes expõem ILP para o pipeline fora de ordem.',
            'K = 10 reduz a frequência do clock para evitar superaquecimento.',
            'Com K = 10 o compilador substitui a soma por uma tabela em L1.'
          ],
          correct: 1,
          optionNotes: [
            'O flag -fno-tree-vectorize manteve operações escalares.',
            'Perfeito! Múltiplos acumuladores independentes removem a dependência RAW entre iterações consecutivas.',
            'Reduzir clock aumentaria o tempo em ns, não diminuiria.',
            'O código executa adições em ponto flutuante reais.'
          ],
          explanation: 'Com 1 acumulador, soma_i depende de soma_{i-1} (RAW), limitando a vazão a 1/latência. K acumuladores independentes alimentam o pipeline de soma em todos os ciclos.'
        },
        {
          id: 'q-comp-pipe-3',
          prompt: 'Para o controle do botão na rotina de vestir, qual afirmação descreve corretamente o impacto do SMT (2 threads no mesmo núcleo físico)?',
          options: [
            'Dobra sempre o desempenho porque cada thread ganha um núcleo físico exclusivo.',
            'Ajuda mais quando cada thread sofre bloqueios ou cadeias RAW (ociosa esperando latência) do que quando uma thread já satura as unidades de execução.',
            'Elimina totalmente a possibilidade de ataques de canal lateral entre threads.',
            'Impede o uso do Reorder Buffer (ROB).'
          ],
          correct: 1,
          optionNotes: [
            'SMT divide o mesmo núcleo físico; não cria 2 núcleos completos.',
            'Correto! Como visto em smt.c (dep vs ind), SMT preenche ciclos vagos.',
            'Pelo contrário: SMT expôs ataques como PortSmash (2018) via disputa de portas e caches.',
            'CPUs com SMT continuam usando ROB por contexto/thread.'
          ],
          explanation: 'No SMT, duas threads compartilham o mesmo núcleo; o ganho é expressivo quando há ociosidade de unidades funcionais (como em cadeias RAW ou espera de cache).'
        }
      ]
    },

    // =========================================================================
    // AULA 3: S03 - Processos e Threads
    // =========================================================================
    {
      id: 'comp-s03-proc',
      week: 'Semana 3',
      title: 'Processos, Estados, Threads, Corrida e Fronteira de Segurança',
      summary: 'PCB (task_struct), 5 estados, CPU-bound vs. I/O-bound, fork/exec/wait, sinais, custos de threads (1:1, N:1, M:N), condição de corrida e estudo de caso do módulo piloto.',
      estimatedMinutes: 30,
      labId: 'os-concurrency',
      materials: [
        { type: 'pdf', title: 'Slides S03 — Processos e Threads', path: 'Computação - João Luisi/S03 - Sistemas Operacionais - Processos e Threads.pdf' }
      ],
      sections: [
        {
          id: 'processo-estados-sinais',
          title: '1. Processo, PCB, Estados e CPU-bound × I/O-bound',
          blocks: [
            {
              type: 'text',
              html: `<p>Programa é arquivo passivo no disco; <strong>processo</strong> é o programa em execução mais tudo o que o SO guarda para pausar e retomar sem que ele perceba. Possui <strong>3 partes</strong>: (1) <strong>Contexto de hardware</strong> (registradores, PC, SP, flags); (2) <strong>Contexto de software</strong> (PID, UID, quotas <code>ulimit</code> contra <em>fork bomb</em>, arquivos abertos, privilégios); (3) <strong>Espaço de endereçamento</strong> (código, dados, heap, pilha — isolado de outros processos). No Linux, o <strong>PCB</strong> é a <code>struct task_struct</code>.</p>
              <p><strong>5 Estados do Processo:</strong> <em>Criação</em> → <strong>Pronto</strong> (na fila da CPU) ↔ <strong>Execução</strong> (1 processo por núcleo por instante!) → <strong>Espera</strong> (bloqueado em I/O ou evento) → <em>Terminado</em>.</p>`
            },
            {
              type: 'table',
              headers: ['Perfil (medido no Xeon em 5 s)', 'Saídas voluntárias (nvcsw: Exec → Espera)', 'Saídas involuntárias (nivcsw: Exec → Pronto)', 'Comportamento'],
              rows: [
                ['<strong>I/O-bound</strong> (espera 2 ms)', '<strong>2.310</strong> (sai ao pedir I/O/sleep)', '<strong>0</strong>', '0,08 s de CPU; passa quase todo tempo em Espera.'],
                ['<strong>CPU-bound</strong> (disputando núcleo)', '<strong>1</strong>', '<strong>1.360</strong> (~1 preempção a cada 3,7 ms)', '2,4 s de CPU; alterna entre Execução e Pronto.']
              ]
            },
            {
              type: 'text',
              html: `<p><strong>Chamadas Unix e Sinais:</strong> <code>fork()</code> clona processo (retorna 0 no filho, PID do filho no pai); <code>exec</code> (<code>execlp</code>) substitui programa mantendo PID; <code>wait/waitpid</code> recolhe término. Sinais: <code>SIGINT</code> (Ctrl-C) e <code>SIGTERM</code> (<code>kill PID</code>) podem ser tratados; <code>SIGKILL</code> (<code>kill -9</code>) não pode ser interceptado. <em>Analogia:</em> sinal está para o processo como interrupção está para o SO.</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-3-1',
              prompt: 'Quando um processo está dormindo aguardando o botão ser pressionado (ou um sleep) e o tempo expira ou o botão é apertado, para qual estado ele transiciona imediatamente?',
              options: [
                'Direto para Execução, tomando a CPU à força em todos os casos.',
                'De Espera para Pronto, entrando na fila do escalonador.',
                'De Criação para Terminado.',
                'Permanece em Espera até o próximo fork().'
              ],
              correct: 1,
              optionNotes: [
                'Só pode ir para Execução quando o escalonador o escolher.',
                'Exato! Espera → Pronto quando o evento chega; depois Pronto → Execução pelo escalonador.',
                'Esses são estados iniciais e finais.',
                'fork() cria novo processo; não acorda processos em espera.'
              ],
              explanation: 'No diagrama de 5 estados, um processo bloqueado (Espera) cujo evento ocorreu vai para Pronto — nunca diretamente para Execução sem passar pelo escalonador.'
            }
          ]
        },
        {
          id: 'threads-corrida-seguranca',
          title: '2. Threads, Modelos (N:1, 1:1, M:N), Corrida e Segurança',
          blocks: [
            {
              type: 'callout',
              variant: 'memorize',
              title: 'Processo × Thread & Custos Reais Medidos no Xeon',
              html: `<p><strong>Processo</strong> = unidade de alocação de recursos (espaço de endereçamento, arquivos). <strong>Thread</strong> = unidade de escalonamento (pilha e registradores próprios, compartilhando código, dados, heap e contexto de software).</p>
              <ul>
                <li><code>posix_spawn</code>: <strong>813 µs</strong> | <code>fork()</code>: <strong>61 µs</strong> | <code>pthread_create</code>: <strong>11,8 µs</strong>.</li>
                <li>Troca entre processos (pipe): <strong>1,47 µs</strong> vs. entre threads (pipe): <strong>1,37 µs</strong> (trocar mapa de memória custou só 0,1 µs; o grosso é entrar no kernel). Troca em modo usuário: <strong>13 ns</strong> (~100× mais rápida).</li>
              </ul>`
            },
            {
              type: 'table',
              headers: ['Modelo de Threads', 'Bloqueio em I/O de 1 thread', 'Usa múltiplos núcleos?', 'Exemplos'],
              rows: [
                ['<strong>Usuário (N:1)</strong>', 'Trava o processo inteiro!', 'Não (máx. 1 thread rodando).', 'Bibliotecas antigas / corrotinas puras'],
                ['<strong>Kernel (1:1)</strong>', 'Outras threads continuam normalmente.', 'Sim (escalonadas pelo kernel).', 'Linux (<code>pthreads</code>), Windows'],
                ['<strong>Híbrido (M:N)</strong>', 'Runtime remapeia threads prontas para núcleos.', 'Sim (milhões de threads leves).', 'Go (goroutines), Java 21 virtual threads']
              ]
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Armadilhas: Corrida, "Passou 10×" e Fronteira de Segurança',
              html: `<ul>
                <li><strong>Condição de Corrida (Ex. 2 "As doses do remédio"):</strong> <code>restantes = 10</code>. Thread A faz <code>LOAD(10), SUB(9)</code>; B faz <code>LOAD(10)</code>; A faz <code>STORE(9)</code>; B faz <code>SUB(9), STORE(9)</code> → valor final <strong>9 em vez de 8</strong>! A <strong>região crítica</strong> são os 3 passos <code>LOAD/SUB/STORE</code>.</li>
                <li><strong>"Testei 1000 vezes e não falhou":</strong> não prova ausência de corrida! O aparelho de radioterapia <strong>Therac-25 (1985–87)</strong> causou 6 acidentes fatais envolvendo race conditions raras.</li>
                <li><strong>Segurança:</strong> threads dividem a mesma memória (bug numa vaza todas). Por isso o Chrome usa processos <em>sandbox</em> e <strong>Site Isolation (2018)</strong> para conter Spectre.</li>
              </ul>`
            },
            {
              type: 'callout',
              variant: 'project',
              title: 'Aplicação: "O piloto que deu errado" (3 falhas reais no projeto)',
              html: `<ol>
                <li><strong>Semana 1 (loop único bloqueante):</strong> Wi-Fi caiu e <code>avisar_cuidador()</code> travou 40 s em <code>while(!enviar) sleep(1)</code>, congelando a leitura do botão. <em>Solução:</em> thread/processo separado + timestamp no alerta.</li>
                <li><strong>Semana 2 (corrida em <code>atrasos = atrasos + 1</code>):</strong> duas rotinas em threads concorrentes perderam 1 incremento (bancada só testou 1 rotina). <em>Solução:</em> proteger região crítica + testar concorrência.</li>
                <li><strong>Semana 3 (TCP sem autenticação + todas as threads no mesmo processo como <code>root</code>):</strong> invasor mandou rotina falsa às 3h e vazou <code>registro.txt</code>. <em>Solução:</em> assinatura criptográfica da IDE + isolar interpretador em processo separado sem <code>root</code>!</li>
              </ol>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-3-2',
              prompt: 'No Exercício 3 da aula, um programa tem 3 threads e uma delas bloqueia lendo o botão por 15 ms, 20 vezes por segundo (300 ms/s). Num sistema com 2 núcleos, quantas threads rodam ao mesmo tempo e quanto tempo as outras duas ficam paradas pelo bloqueio nos modelos Usuário (N:1) e Kernel (1:1)?',
              options: [
                'N:1: 2 threads em paralelo, 0 ms paradas | 1:1: 1 thread por vez, 300 ms paradas.',
                'N:1: máx. 1 thread por vez, outras param 300 ms/s | 1:1: até 2 threads simultâneas, 0 ms paradas pelo bloqueio do botão.',
                'Ambos param 300 ms/s porque qualquer I/O trava o processo inteiro.',
                'N:1 usa 2 núcleos automaticamente se houver troca de contexto.'
              ],
              correct: 1,
              optionNotes: [
                'Os modelos estão invertidos.',
                'Exato! Em N:1 o kernel só vê 1 processo: se 1 thread bloqueia no kernel, todas param (300 ms/s) e nunca usa o 2º núcleo.',
                'Em 1:1 o kernel escalona as outras threads enquanto uma dorme em E/S.',
                'Em N:1 o kernel enxerga apenas 1 fluxo de execução.'
              ],
              explanation: 'No modelo usuário (N:1), uma chamada bloqueante trava o processo inteiro (300 ms/s) e só 1 núcleo é aproveitado; no kernel (1:1), as demais threads seguem livres nos 2 núcleos.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-c3-1', front: 'Quais são as 3 partes de um processo?', back: 'Contexto de hardware (registradores, PC, SP), Contexto de software (PID, UID, quotas ulimit, arquivos) e Espaço de endereçamento (código, dados, heap, pilha).' },
        { id: 'fc-c3-2', front: 'Diferença entre nvcsw (saída voluntária) e nivcsw (involuntária) no Linux?', back: 'nvcsw: processo sai de Execução → Espera (pediu E/S, sleep, semáforo) — típico I/O-bound. nivcsw: kernel tira de Execução → Pronto (fim da fatia/preempção) — típico CPU-bound.' },
        { id: 'fc-c3-3', front: 'O que diferencia SIGTERM de SIGKILL?', back: 'SIGTERM (kill PID) pode ser capturado/tratado para encerrar limpamente; SIGKILL (kill -9) não pode ser tratado nem ignorado pelo processo.' },
        { id: 'fc-c3-4', front: 'Por que threads compartilham vulnerabilidades de segurança entre si?', back: 'Porque threads do mesmo processo compartilham o mesmo espaço de endereçamento; uma falha ou leitura indevida em uma atinge código/dados das demais.' },
        { id: 'fc-c3-5', front: 'O que cada thread tem de exclusivo vs. compartilhado?', back: 'Exclusivo: registradores (PC, SP) e pilha. Compartilhado: código, dados globais, heap, arquivos abertos e PID/contexto de software.' }
      ],
      questions: [
        {
          id: 'q-comp-proc-1',
          prompt: 'Nas medições reais apresentadas em S03, a troca de contexto entre dois processos via pipe levou 1,47 µs, enquanto entre duas threads levou 1,37 µs. O que esse resultado ensina?',
          options: [
            'Criar processos com fork() também tem o mesmo custo de criar threads.',
            'O custo dominante na troca entre threads de kernel é entrar e sair do kernel (~1,3 µs); trocar o espaço de endereçamento adicionou apenas ~0,1 µs.',
            'Threads de modo usuário (N:1) também custam 1,37 µs por troca.',
            'Pipes não funcionam entre threads.'
          ],
          correct: 1,
          optionNotes: [
            'Criação difere muito: fork 61 µs vs pthread_create 11,8 µs.',
            'Correto! Já a troca em modo usuário sem passar pelo kernel levou apenas 13 ns.',
            'Troca em modo usuário foi ~100× mais rápida (13 ns).',
            'O benchmark mediu justamente comunicação via pipe entre processos vs. entre threads.'
          ],
          explanation: 'A diferença de apenas 0,1 µs (1,47 vs. 1,37 µs) mostra que o gargalo da troca de contexto é a transição pelo kernel, enquanto em modo usuário a troca cai para 13 ns.'
        },
        {
          id: 'q-comp-proc-2',
          prompt: 'No piloto do Seu Antônio (Caso 3), o dispositivo rodava o receptor TCP e o interpretador da rotina dentro do mesmo processo com usuário root. Se você precisar evitar que uma rotina maliciosa leia o arquivo registro.txt ou dispare alertas de rede, qual medida arquitetural é indispensável?',
          options: [
            'Trocar as threads de modo 1:1 para N:1.',
            'Isolar o interpretador em um processo separado, sem privilégios de root (sandbox), além de exigir assinatura criptográfica das rotinas.',
            'Aumentar o limite de arquivos no ulimit.',
            'Compilar o programa com -O2.'
          ],
          correct: 1,
          optionNotes: [
            'Threads no mesmo processo continuam dividindo a mesma memória e UID root.',
            'Exato! Processo é a fronteira de isolamento do SO: processo sem root/rede + assinatura criptográfica resolve ambos os vetores.',
            'ulimit limita recursos contra DoS, não isola permissões.',
            'Otimização do compilador não cria fronteira de segurança.'
          ],
          explanation: 'Threads não isolam memória nem privilégios. Somente separar em processo distinto sem root (sandbox) e autenticar rotinas criptograficamente protege o sistema.'
        }
      ]
    },

    // =========================================================================
    // AULA 4: S04 - Semáforos, Sincronização e Deadlocks
    // =========================================================================
    {
      id: 'comp-s04-sem',
      week: 'Semana 4',
      title: 'Sincronização, Semáforos, Monitores e Deadlocks',
      summary: 'Exclusão mútua em HW e SW (Peterson + barreira), Semáforos (DOWN/UP, 3 usos, mutex vs. semáforo), Monitores, 4 Condições de Coffman, Filósofos e Banqueiro.',
      estimatedMinutes: 35,
      labId: 'os-concurrency',
      materials: [
        { type: 'pdf', title: 'Slides S04 — Semáforos e Deadlock', path: 'Computação - João Luisi/S04 - Sistemas operacionais - Semaforos e deadlock/S04 - Sistemas operacionais - Semaforos e deadlock.pdf' },
        { type: 'video', title: 'Vídeo — O Jantar dos Filósofos (CC08)', path: 'Computação - João Luisi/S04 - Sistemas operacionais - Semaforos e deadlock/S04-cc08-jantar-dos-filosofos.mp4' }
      ],
      sections: [
        {
          id: 'hw-sw-semaforos',
          title: '1. Exclusão Mútua, Busy-Wait, Semáforos e Custos Reais',
          blocks: [
            {
              type: 'text',
              html: `<p>Para proteger uma <strong>região crítica</strong> exigem-se 3 garantias: (1) só um por vez dentro; (2) quem está fora não atrapalha; (3) ninguém espera para sempre (sem <strong>starvation</strong> — fila FIFO resolve).</p>
              <p><strong>Soluções em Hardware:</strong> <code>test-and-set</code>, <code>lock incl</code> (x86-64), <code>amoadd.w.aqrl</code> (RISC-V ext. A), <code>ldrex/strex</code> (ARM Cortex-M4), <code>ATOMIC_BLOCK</code> via <code>cli</code> (AVR); o Cortex-M0+ (RP2040) não tem instrução atômica na CPU, mas o chip traz 32 spinlocks em hardware.</p>
              <p><strong>Soluções em Software (Dekker, Peterson, Lamport):</strong> usam <strong>espera ocupada (busy waiting)</strong>. Medição no Xeon: esperar girando 1 s em 1 núcleo dobra o tempo para <strong>2,04 s</strong> (rouba CPU); em 2 núcleos desperdiça 100% de um núcleo; com <strong>semáforo</strong>, consome <strong>0,000 s de CPU</strong>!</p>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Duas Armadilhas de Prova: Peterson no Xeon e Mutex × Semáforo Binário',
              html: `<ul>
                <li><strong>Algoritmo de Peterson sem barreira de memória:</strong> assume ordenação sequencial estrita; em CPUs reais (Xeon, 2 núcleos), reordenação de hardware/compilador perdeu <strong>0,5% a 0,8%</strong> dos depósitos! Só zerou ao inserir barreira de memória.</li>
                <li><strong>Mutex ≠ Semáforo binário:</strong> <strong>Mutex tem dono</strong> (só a thread que travou pode destravar). <strong>Semáforo não tem dono</strong> (um <code>UP</code> pode vir de outra thread ou de uma interrupção/ISR!).</li>
              </ul>`
            },
            {
              type: 'table',
              headers: ['Valor Inicial do Semáforo (Dijkstra, 1965)', 'Papel / Uso Clássico', 'Exemplo no Projeto da Rotina'],
              rows: [
                ['<code>1</code>', '<strong>Exclusão mútua</strong> (trava)', 'Proteger o passo atual ou contador de atrasos.'],
                ['<code>0</code>', '<strong>Sincronização / esperar evento</strong>', 'Interpretador faz <code>DOWN(botao)</code>; ISR do botão faz <code>UP(botao)</code>.'],
                ['<code>N</code> (ex.: 2)', '<strong>Contador de recursos</strong>', '<code>canais = 2</code> para dois canais simultâneos de som.']
              ]
            },
            {
              type: 'text',
              html: `<p><strong>Exercício 1 (<code>canais = 2</code>):</strong> A↓(1), B↓(0), A↑(1), C↓(0), D↓(0, fila=[D]), E↓(0, fila=[D,E]), B↑(0, fila=[E], D acorda), C↑(0, fila=[], E acorda). Note que nos <code>UP</code>s de B e C o contador ficou em <code>0</code> porque havia thread dormindo que recebeu o canal diretamente (no Linux: <code>__up</code> acorda o primeiro da fila sem incrementar <code>count</code>!). Acima dos semáforos existem <strong>Monitores (Hoare, 1974)</strong> — onde o compilador garante exclusão mútua automática + <code>WAIT/SIGNAL</code> — e <strong>Troca de Mensagens</strong> (<code>SEND/RECEIVE</code>, canais Go, filas FreeRTOS/Zephyr).</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-4-1',
              prompt: 'Para que o interpretador da rotina durma até a interrupção (ISR) do botão físico acontecer, qual mecanismo e valor inicial devem ser usados?',
              options: [
                'Mutex iniciado em 1: o interpretador trava e a ISR destrava.',
                'Semáforo iniciado em 0: o interpretador faz DOWN (dorme com 0 CPU) e a ISR faz UP ao detectar o botão.',
                'Algoritmo de Peterson em laço while girando na CPU.',
                'Semáforo iniciado em 2 para suportar 2 cliques.'
              ],
              correct: 1,
              optionNotes: [
                'Mutex tem dono; uma ISR não pode destravar o mutex travado por outra thread.',
                'Perfeito! Semáforo de evento começa em 0 e não tem dono, permitindo que a ISR acorde a tarefa sem gastar CPU.',
                'Espera ocupada desperdiça CPU e energia em embarcados.',
                'Valor 2 permitiria que o interpretador passasse 2 vezes sem o botão ser apertado!'
              ],
              explanation: 'Sincronização de evento usa semáforo inicializado em 0: o consumidor chama DOWN e bloqueia; a ISR (produtor) chama UP sem ser dona da trava.'
            }
          ]
        },
        {
          id: 'deadlock-coffman-banqueiro',
          title: '2. Deadlock: Condições de Coffman, Grafo, Filósofos e Banqueiro',
          blocks: [
            {
              type: 'callout',
              variant: 'memorize',
              title: 'As 4 Condições de Coffman et al. (1971) — Todas simultâneas!',
              html: `<ol>
                <li><strong>Exclusão mútua:</strong> recurso não é compartilhável ao mesmo tempo.</li>
                <li><strong>Espera por recurso (<em>hold and wait</em>):</strong> segura um recurso enquanto pede outro.</li>
                <li><strong>Não preempção:</strong> recurso só é liberado voluntariamente por quem o detém.</li>
                <li><strong>Espera circular:</strong> cadeia fechada <code>P1 → P2 → ... → P1</code> esperando recursos uns dos outros.</li>
              </ol>`
            },
            {
              type: 'text',
              html: `<p><strong>Jantar dos Filósofos (Dijkstra):</strong> 5 filósofos e 5 garfos. Se todos pegam o garfo esquerdo e esperam o direito, ocorre deadlock. Três correções clássicas: (1) semáforo <code>Lugares = 4</code> (impede fechar o ciclo); (2) só pegar se ambos estiverem livres (quebra <em>hold and wait</em>); (3) ímpares pegam esquerda primeiro e pares direita primeiro (quebra espera circular).</p>
              <p><strong>4 Estratégias de tratamento:</strong> (1) <em>Prevenir</em> (quebrar 1 condição de Coffman); (2) <em>Evitar</em> (**Algoritmo do Banqueiro**, só concede se mantiver **estado seguro**); (3) <em>Detectar</em> (procurar ciclos no grafo, como o PostgreSQL 16 faz após <code>deadlock_timeout = 1 s</code>); (4) <em>Corrigir</em> (matar processo ou dar <code>ROLLBACK</code>).</p>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Armadilhas em Grafos de Alocação e no Banqueiro',
              html: `<ul>
                <li><strong>Ciclo no grafo ≠ deadlock automático!</strong> Só é condição suficiente quando cada recurso tem <strong>1 única unidade</strong>. No Ex. 2 (R1=1 unid, R2=2 unid): P1 tem R1 e pede R2; P2 tem R2 e pede R1; P3 tem R2 e não pede nada. Existe o ciclo <code>P1→R2→P2→R1→P1</code>, mas <strong>NÃO há deadlock</strong> porque P3 termina e libera a 2ª unidade de R2!</li>
                <li><strong>Estado inseguro ≠ deadlock imediato:</strong> significa apenas que o SO perdeu a garantia de que todos conseguirão terminar se pedirem o máximo declarado.</li>
              </ul>`
            },
            {
              type: 'callout',
              variant: 'formula',
              title: 'Exemplo 3 do Banqueiro (12 conexões, 3 livres)',
              html: `<p>P1(máx 10, alocado 5, falta 5), P2(máx 4, alocado 2, falta 2), P3(máx 9, alocado 2, falta 7).</p>
              <ul>
                <li>Com 3 livres: P2 (falta 2 ≤ 3) termina e devolve → livres = 5 → P1 (falta 5 ≤ 5) termina → livres = 10 → P3 termina. Sequência segura <code>&lt;P2, P1, P3&gt;</code>: <strong>ESTADO SEGURO</strong>.</li>
                <li>Se P3 pedir +1 (livres caem para 2): P2 termina deixando 4 livres, mas P1 precisa 5 e P3 precisa 6 → <strong>ESTADO INSEGURO</strong> (banqueiro nega e faz P3 esperar).</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-4-2',
              prompt: 'No grafo de alocação de recursos onde R2 possui 2 unidades idênticas e R1 possui 1 unidade, P1 detém R1 e pede R2; P2 detém uma unidade de R2 e pede R1; P3 detém a outra unidade de R2 e não precisa de mais nada. O que podemos afirmar?',
              options: [
                'Há deadlock imediato porque existe um ciclo P1 → R2 → P2 → R1 → P1.',
                'Não há deadlock: P3 terminará, liberará uma unidade de R2 para P1, que liberará R1 para P2.',
                'P3 está em starvation infinito.',
                'O Algoritmo do Banqueiro precisa reiniciar o sistema.'
              ],
              correct: 1,
              optionNotes: [
                'Ciclo só garante deadlock quando todos os recursos envolvidos têm 1 única instância.',
                'Exato! Com múltiplas instâncias, ciclo é condição necessária, mas não suficiente.',
                'P3 já possui tudo de que precisa para concluir.',
                'Não há deadlock nem necessidade de reiniciar.'
              ],
              explanation: 'Quando há múltiplas unidades de um recurso, um nó fora do ciclo (P3) pode encerrar e liberar a instância que desfaz o bloqueio.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-c4-1', front: 'Qual a diferença fundamental entre Mutex e Semáforo Binário?', back: 'Mutex tem dono (só quem travou pode destravar). Semáforo não tem dono (outra thread ou uma interrupção/ISR pode chamar UP).' },
        { id: 'fc-c4-2', front: 'Cite os 3 usos de um semáforo conforme seu valor inicial.', back: '1 = Exclusão mútua; 0 = Sincronização/espera de evento; N = Contador de N recursos equivalentes.' },
        { id: 'fc-c4-3', front: 'Por que o algoritmo de Peterson do livro perdeu depósitos no Intel Xeon real?', back: 'Hardware e compilador reordenam leituras/escritas; Peterson assume ordenação sequencial estrita. Sem barreira de memória, perdeu 0,5–0,8%.' },
        { id: 'fc-c4-4', front: 'Quais são as 4 condições de Coffman para ocorrer deadlock?', back: '1) Exclusão mútua; 2) Espera por recurso (hold and wait); 3) Não preempção; 4) Espera circular. Todas as 4 são necessárias simultaneamente.' },
        { id: 'fc-c4-5', front: 'Ciclo no grafo de alocação sempre implica deadlock?', back: 'Não! Só implica deadlock certo se cada recurso tiver 1 unidade. Com múltiplas instâncias, um processo fora do ciclo pode terminar e liberar o recurso.' },
        { id: 'fc-c4-6', front: 'Estado inseguro no Algoritmo do Banqueiro significa deadlock?', back: 'Não necessariamente agora, mas significa que não há mais garantia de que todos os processos possam concluir se solicitarem suas demandas máximas.' }
      ],
      questions: [
        {
          id: 'q-comp-sem-1',
          prompt: 'Nas medições de custo de sincronização no Xeon (10M depósitos/thread em 2 núcleos), todas as travas corretas tiveram 0% de perda, mas o custo variou de 18 ns (instrução atômica) a 178 ns (semáforo POSIX). Por que o custo em 2 núcleos é muito maior que em 1 núcleo?',
          options: [
            'Porque em 2 núcleos ocorre cache bouncing (a linha de cache salta entre os núcleos via protocolo de coerência) e mutex/semáforo ainda podem dormir no kernel.',
            'Porque a instrução atômica do x86 desliga um dos núcleos durante toda a execução.',
            'Porque semáforos usam escrita em disco a cada operação DOWN.',
            'Porque em 2 núcleos a Lei de Amdahl impede qualquer ganho.'
          ],
          correct: 0,
          optionNotes: [
            'Exato! Coerência MESI invalidando e transferindo a linha de cache entre L1s + chamadas ao kernel explicam o salto.',
            'lock incl trava apenas a coerência daquela linha/barramento durante a operação.',
            'Semáforos operam em memória/kernel, não em disco.',
            'Amdahl modela speedup, não latência por operação em cache.'
          ],
          explanation: 'Quando múltiplos núcleos disputam a mesma variável compartilhada, a linha de cache salta entre as L1 (cache bouncing) e primitivas bloqueantes adicionam entrada no kernel.'
        },
        {
          id: 'q-comp-sem-2',
          prompt: 'No problema clássico do Jantar dos Filósofos, qual estratégia ataca especificamente a condição de "espera circular" de Coffman?',
          options: [
            'Permitir que dois filósofos usem o mesmo garfo ao mesmo tempo.',
            'Fazer filósofos ímpares pegarem primeiro o garfo esquerdo e pares pegarem primeiro o direito.',
            'Arrancar o garfo da mão de um filósofo enquanto ele come.',
            'Usar espera ocupada sem semáforos.'
          ],
          correct: 1,
          optionNotes: [
            'Isso quebraria a exclusão mútua (impossível com garfos físicos).',
            'Correto! Quebra a ordem cíclica de aquisição, eliminando a espera circular.',
            'Isso quebraria a não preempção.',
            'Espera ocupada não evita deadlock.'
          ],
          explanation: 'Impor uma assimetria ou ordenação total nos recursos (ímpares esq→dir, pares dir→esq) impede a formação de ciclo fechado.'
        }
      ]
    },

    // =========================================================================
    // AULA 5: S05 - Gerência de Recursos
    // =========================================================================
    {
      id: 'comp-s05-rec',
      week: 'Semana 5',
      title: 'Escalonamento, Memória Virtual (Paginação) e Gerência de E/S',
      summary: 'FIFO, SJF, Round-Robin, Prioridade/Aging, SCHED_FIFO/EEVDF, Paginação/TLB, FIFO vs. LRU (Belady), Working Set/Thrashing e DMA.',
      estimatedMinutes: 35,
      labId: 'os-resources',
      materials: [
        { type: 'pdf', title: 'Slides S05 — Gerência de Recursos', path: 'Computação - João Luisi/S05 - Sistemas operacionais - Gerencia de recursos/S05 - Sistemas Operacionais - Gerencia de recursos.pdf' },
        { type: 'video', title: 'Vídeo — Memória Virtual (CC08)', path: 'Computação - João Luisi/S05 - Sistemas operacionais - Gerencia de recursos/S05 - Memoria virtual.mp4' }
      ],
      sections: [
        {
          id: 'escalonamento-linux',
          title: '1. Escalonamento de CPU e Tempo Real',
          blocks: [
            {
              type: 'text',
              html: `<p>Os 5 critérios de escalonamento conflitam entre si: <strong>Utilização de CPU</strong>, <strong>Throughput</strong>, <strong>Tempo de espera</strong> (total na fila de prontos), <strong>Turnaround</strong> (criação ao término) e <strong>Tempo de resposta</strong> (do pedido até o 1º sinal). Políticas podem ser <strong>não preemptivas</strong> (cooperativas) ou <strong>preemptivas</strong>.</p>`
            },
            {
              type: 'table',
              headers: ['Política (Ex.: A=10, B=4, C=3 em t=0)', 'Ordem de Execução', 'Espera Média', 'Característica / Risco'],
              rows: [
                ['<strong>FIFO</strong> (não preemptivo)', 'A(0–10), B(10–14), C(14–17)', '(0+10+14)/3 = <strong>8,0</strong>', 'Simples; sofre efeito comboio (curtos atrás de longo).'],
                ['<strong>SJF</strong> (menor tempo primeiro)', 'C(0–3), B(3–7), A(7–17)', '(0+3+7)/3 = <strong>3,3</strong>', 'Menor espera média possível; precisa estimar duração; risco de starvation para longos.'],
                ['<strong>Round-Robin / Circular</strong> (fatia=2)', 'A(0-2), B(2-4), C(4-6), A(6-8), B(8-10), C(10-11), A(11-17)', 'A=7, B=6, C=8 → <strong>7,0</strong>', 'Justo e responsivo. <strong>Armadilha:</strong> fatia pequena demais gera muitas trocas; grande demais vira FIFO!'],
                ['<strong>Prioridade / Múltiplas Filas</strong>', 'Maior prioridade roda primeiro; quem estoura fatia desce de fila.', 'Depende', 'Risco de starvation → mitigado com <strong>aging</strong> (envelhecimento).']
              ]
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: 'Medição Real no Linux (Xeon, Linux 6.18 / EEVDF)',
              html: `<p>Na classe normal (EEVDF), <code>nice</code> vira peso: <code>(0,1)</code> → 55%/45%; <code>(0,19)</code> → 98%/2%. Já comparando latência de despertar a cada 1 ms sob carga pesada: classe <strong>Normal</strong> teve mediana 0,02 ms mas <strong>p99 > 3,4 ms</strong>; classe <strong>Tempo Real (<code>SCHED_FIFO</code>)</strong> manteve mediana 0,02 ms mas derrubou <strong>p99 para ~0,2 ms</strong>. <strong>Tempo real garante o pior caso (deadline), não a média!</strong></p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-5-1',
              prompt: 'No Exercício 1 da aula (Backup=6, Alerta=2, Relatório=3 em t=0 com Round-Robin), o que acontece ao aumentar a fatia de tempo de 1 para 6?',
              options: [
                'O Alerta termina mais cedo (de t=5 para t=2).',
                'As trocas de contexto caem (de 7 para 2), mas o Alerta atrasa (termina em t=8) e a política degenera em FIFO.',
                'A espera média sempre cai para igualar o SJF (3,3).',
                'O sistema operacional passa a ignorar interrupções.'
              ],
              correct: 1,
              optionNotes: [
                'Com fatia 6, Backup roda 6 unidades inteiras antes de Alerta sequer começar (termina em t=8, não t=5).',
                'Exato! Fatia 1: Alerta termina em t=5 com 8 trocas (média 4,33); Fatia 6: 2 trocas, vira FIFO e Alerta espera até t=6 para começar!',
                'Round-Robin com fatia ≥ maior tarefa é idêntico ao FIFO (espera média 4,67 aqui).',
                'Interrupções de hardware continuam normais.'
              ],
              explanation: 'Aumentar a fatia reduz overhead de trocas de contexto, mas piora o tempo de resposta de tarefas curtas até degenerar em FIFO quando fatia ≥ maior burst.'
            }
          ]
        },
        {
          id: 'memoria-virtual-dma',
          title: '2. Paginação, Substituição (FIFO × LRU), Thrashing e DMA',
          blocks: [
            {
              type: 'text',
              html: `<p>Na <strong>Memória Virtual por Paginação</strong>, endereços virtuais divididos em <strong>páginas</strong> são mapeados para <strong>frames</strong> físicos via <strong>Tabela de Páginas</strong> (multinível para economizar RAM) e acelerados pela <strong>TLB</strong> (cache de traduções). Se o <strong>bit de validade = 0</strong>, ocorre <strong>page fault</strong>.</p>
              <p><strong>Escala real de custos medida no Xeon:</strong> Acesso à RAM = <strong>0,16 µs</strong> | Page fault sem disco = <strong>1,9 µs</strong> | Page fault com disco/SSD = <strong>37 µs</strong> (~230× mais lento que RAM e ~20.000× mais lento que L1!).</p>
              <p><strong>Políticas de Substituição:</strong> <strong>Ótimo</strong> (referência teórica), <strong>FIFO</strong> (mais antiga — sofre da <strong>anomalia de Belady</strong>: mais frames podem gerar mais faltas!), <strong>LRU</strong> (menos recentemente usada), <strong>LFU</strong>, <strong>NRU</strong> (bits R/M) e <strong>Relógio / Segunda Chance</strong> (zera bit R=1 e avança; remove se R=0). Linux usa aproximação <strong>multi-gen LRU</strong>.</p>`
            },
            {
              type: 'callout',
              variant: 'memorize',
              title: 'Exercício 2 Clássico: 3 quadros, cadeia 2 3 2 1 5 2 4 5 3 2 5 2',
              html: `<ul>
                <li><strong>FIFO:</strong> <strong>9 faltas</strong> (acertos apenas nas refs #3, #8 e #10).</li>
                <li><strong>LRU:</strong> <strong>7 faltas</strong> (acertos nas refs #3, #6, #8, #11 e #12).</li>
                <li>FIFO errou onde LRU acertou nas refs <strong>#6</strong> (pág. 2 expulsa pela FIFO na #5), <strong>#11</strong> (pág. 5 expulsa na #9) e <strong>#12</strong> (pág. 2 expulsa na #11).</li>
              </ul>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Working Set, Thrashing (>1000× pior!) e E/S com DMA',
              html: `<ul>
                <li><strong>Thrashing:</strong> quando o <em>working set</em> (Denning, 1968) não cabe na RAM física, o sistema passa o tempo paginando. Medido no Xeon (128 MiB de trabalho): 512 MiB RAM → <code>&lt; 1 ms</code>; 64 MiB RAM → <code>1,08 s</code> (<strong>&gt;1000× mais lento</strong>!).</li>
                <li><strong>E/S por Programa × DMA (Ex. 3, 64 KiB de som):</strong> Por programa (4 B em 0,2 µs) = 16.384 cópias × 0,2 µs = <strong>3.276,8 µs (3,28 ms)</strong> ocupando a CPU. Por <strong>DMA</strong> em blocos de 4 KiB (10 µs/IRQ) = apenas 16 interrupções = <strong>160 µs</strong> com CPU livre durante a cópia!</li>
                <li><strong>Projeto FOFITO:</strong> Microcontroladores pequenos em geral <strong>não têm MMU</strong> (sem paginação/memória virtual; alguns trazem <strong>MPU</strong> só para proteção de regiões). Arduino Uno (2 KiB RAM) não comporta áudio em RAM; Raspberry Pi Pico (264 KiB RAM + DMA) sim.</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-comp-5-2',
              prompt: 'Por que transferir 64 KiB de áudio via DMA em blocos de 4 KiB (160 µs em interrupções) libera drasticamente mais a CPU do que E/S programada palavra a palavra (3.276,8 µs)?',
              options: [
                'Porque o controlador DMA copia o bloco inteiro direto para a RAM e envia apenas 1 interrupção ao final do bloco.',
                'Porque o DMA desativa a memória virtual e a TLB durante a cópia.',
                'Porque o DMA comprime os 64 KiB para 4 KiB automaticamente.',
                'Porque E/S programada grava os dados primeiro no SSD antes da RAM.'
              ],
              correct: 0,
              optionNotes: [
                'Exato! O driver programa o DMA, a thread dorme, o controlador move os bytes pelo barramento e só interrompe a CPU no término do bloco.',
                'DMA lida com endereços físicos/IOMMU sem precisar desligar o sistema.',
                'Não há compressão envolvida.',
                'E/S programada usa a própria CPU em laço de cópia palavra por palavra.'
              ],
              explanation: 'Com DMA, a CPU apenas configura o endereço e o tamanho do bloco, ficando livre para outras tarefas até receber a única interrupção de conclusão.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-c5-1', front: 'Qual o objetivo principal do escalonamento de Tempo Real (ex.: SCHED_FIFO) em relação à classe Normal?', back: 'Garantir o pior caso (reduzir latência p99 / cumprir deadlines), e não melhorar o tempo médio.' },
        { id: 'fc-c5-2', front: 'O que é a Anomalia de Belady?', back: 'Fenômeno exclusivo de políticas como FIFO em que aumentar o número de frames físicos pode, paradoxalmente, AUMENTAR o número de page faults.' },
        { id: 'fc-c5-3', front: 'O que são Working Set (Denning) e Thrashing?', back: 'Working set é o conjunto de páginas usadas num intervalo recente. Thrashing ocorre quando os working sets ativos excedem a RAM, derrubando desempenho em >1000× por paginação excessiva.' },
        { id: 'fc-c5-4', front: 'Como funciona o algoritmo do Relógio (Segunda Chance)?', back: 'Ponteiro circular percorre páginas: se bit de referência R=1, zera R (dá segunda chance) e avança; se R=0, substitui a página.' },
        { id: 'fc-c5-5', front: 'Qual a diferença entre MMU e MPU em microcontroladores?', back: 'MMU faz tradução de endereços virtuais e paginação (memória virtual). MPU (comum em ARM Cortex-M) apenas impõe permissões de proteção (R/W/X) em regiões físicas, sem paginação.' }
      ],
      questions: [
        {
          id: 'q-comp-rec-1',
          prompt: 'Uma aplicação possui working set de 128 MiB. Ao restringir seu cgroup para 64 MiB de RAM no experimento de S05, o tempo saltou de < 1 ms para 1,08 s. Qual é o nome desse fenômeno e a única solução definitiva?',
          options: [
            'Starvation; resolver reduzindo o quantum do Round-Robin.',
            'Thrashing; resolver garantindo que o working set caiba na RAM física (mais RAM ou menos carga concorrente).',
            'Anomalia de Belady; resolver trocando LRU por FIFO.',
            'Deadlock de página; resolver aumentando o tamanho dos blocos do DMA.'
          ],
          correct: 1,
          optionNotes: [
            'Starvation refere-se a fila de CPU/locks, não falta crônica de frames.',
            'Exato! Quando o working set não cabe na RAM, o SO passa quase todo o tempo trocando páginas com o disco.',
            'Belady ocorre em FIFO e não explica colapso de 1000× por falta absoluta de RAM para o working set.',
            'Não é deadlock; é sobrecarga de paginação.'
          ],
          explanation: 'Thrashing acontece quando a RAM disponível é menor que o working set ativo: page faults contínuos ao disco (~37 µs cada) degradam o desempenho em mais de 1000×.'
        },
        {
          id: 'q-comp-rec-2',
          prompt: 'Comparando duas políticas de paginação com 3 frames livres iniciais para a sequência "2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2", qual par de resultados corresponde exatamente ao calculado na aula?',
          options: [
            'FIFO = 7 faltas | LRU = 9 faltas.',
            'FIFO = 9 faltas | LRU = 7 faltas.',
            'Ambos dão 6 faltas porque há 6 páginas distintas.',
            'FIFO = 12 faltas | LRU = 3 faltas.'
          ],
          correct: 1,
          optionNotes: [
            'Valores invertidos: LRU tem menos faltas que FIFO aqui.',
            'Correto! Na ref #6, FIFO já havia expulsado a página 2 (mais antiga na chegada), enquanto LRU manteve a 2 porque foi usada na ref #3.',
            'Páginas 1, 2, 3, 4, 5 (5 distintas) em 3 frames geram substituições.',
            'Os 3 primeiros acessos distintos e repetições imediatas garantem mais acertos.'
          ],
          explanation: 'Com 3 quadros, FIFO resulta em 9 faltas e LRU em 7 faltas (acertos extras de LRU nas referências #6, #11 e #12).'
        }
      ]
    }
  ]
};
