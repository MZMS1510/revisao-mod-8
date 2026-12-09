// Conteudo completo de Sistemas Embarcados (Prof. Tomaz - Instrucoes 1 e 3)

export const embarcadosSubject = {
  id: 'embarcados',
  name: 'Embarcados',
  subtitle: 'Interfaces de Comunicação, Firmware Não-Bloqueante & WebSerial',
  professor: 'Prof. Tomaz Mikio Sasaki',
  weeks: 'Instruções 1 e 3',
  color: '#06b6d4',
  icon: 'chip',
  overview: 'Como conectar o navegador ao Arduino via Web Serial API sem travar a placa: protocolo de linha com framing, millis() seguro contra rollover, debounce sem delay() e primitivas assíncronas Q?JO! para módulos RF24.',
  lessons: [
    {
      id: 'emb-01-interfaces',
      week: 'Instrução 1',
      title: 'Firmware Bloqueante vs. Não-Bloqueante & Web Serial API',
      summary: 'Esquema do Arduino Nano (LED D9, Botão D2 INPUT_PULLUP, D13), framing serial por \\n, millis() seguro contra overflow, debounce não bloqueante de 30 ms e streams Web Serial.',
      estimatedMinutes: 30,
      labId: 'arduino-serial',
      materials: [
        { type: 'image', title: 'Diagrama Elétrico — Ligação Arduino Nano', path: 'Embarcados - Tomaz/Instrução 1 - Interfaces de comunicação/ligacao-nano.svg' },
        { type: 'code', title: 'Firmware Bloqueante (bloqueante.ino)', path: 'Embarcados - Tomaz/Instrução 1 - Interfaces de comunicação/bloqueante/bloqueante.ino' },
        { type: 'code', title: 'Firmware Não-Bloqueante (nao_bloqueante.ino)', path: 'Embarcados - Tomaz/Instrução 1 - Interfaces de comunicação/nao_bloqueante/nao_bloqueante.ino' },
        { type: 'code', title: 'Aplicação Web Serial (pagina/app.js)', path: 'Embarcados - Tomaz/Instrução 1 - Interfaces de comunicação/pagina/app.js' },
        { type: 'html', title: 'Página Console Serial (abrir direto — requer localhost)', path: 'Embarcados - Tomaz/Instrução 1 - Interfaces de comunicação/pagina/index.html' }
      ],
      sections: [
        {
          id: 'hardware-protocolo-serial',
          title: '1. Esquema Elétrico (Nano) e Protocolo Serial com Framing',
          blocks: [
            {
              type: 'text',
              html: `<p>Na <strong>Instrução 1</strong>, um Arduino Nano conecta-se via USB (UART a <strong>115200 baud</strong>) ao navegador com o seguinte circuito:</p>
              <ul>
                <li><strong>LED de vida (<code>D13</code> / <code>LED_BUILTIN</code>):</strong> indica que o loop está vivo.</li>
                <li><strong>LED externo (<code>D9</code>):</strong> pino D9 → resistor limitador de <strong>220 Ω</strong> → ânodo (perna longa) → cátodo → <strong>GND</strong>.</li>
                <li><strong>Botão (<code>D2</code>):</strong> ligado entre D2 e <strong>GND</strong> sem resistor externo, usando <code>pinMode(PINO_BOTAO, INPUT_PULLUP)</code>. Por isso a lógica é <strong>invertida</strong>: solto = <code>HIGH</code>, pressionado = <code>LOW</code>!</li>
              </ul>`
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: 'Fluxo Contínuo de Bytes (Stream) × Mensagem Completa (Framing)',
              html: `<p>A porta serial entrega um <strong>fluxo contínuo de bytes</strong>, não mensagens prontas: uma resposta como <code>"OK PONG\\r\\n"</code> pode chegar picotada como <code>"OK PO"</code> e depois <code>"NG\\r\\n"</code>. Por isso, tanto o Arduino quanto o JS acumulam bytes em buffer até encontrar o delimitador <strong><code>'\\n'</code></strong> (removendo <code>'\\r'</code> com <code>trim()</code> ou regex).</p>
              <p><strong>Handshake:</strong> ao abrir a porta serial no navegador, o Arduino Nano/Uno <strong>reinicia automaticamente</strong> e envia <code>READY BLOQUEANTE</code> ou <code>READY NAO_BLOQUEANTE</code> (a página aguarda até <code>3000 ms</code> como fallback).</p>`
            },
            {
              type: 'table',
              headers: ['Direção', 'Comandos / Prefixos do Contrato', 'Significado'],
              rows: [
                ['<strong>Página → Arduino</strong>', '<code>PING</code>, <code>LED ON</code>, <code>LED OFF</code>, <code>READ BTN</code>, <code>WAIT &lt;ms&gt;</code>, <code>HELP</code>', 'Case-insensitive (<code>cmd.toUpperCase()</code>); <code>WAIT</code> só existe no bloqueante (0 &lt; ms ≤ 10000).'],
                ['<strong>Arduino → Página</strong>', '<code>READY ...</code> | <code>OK ...</code> | <code>ERR ...</code> | <code>EVT ...</code>', '<code>READY</code> = boot; <code>OK</code> = sucesso; <code>ERR</code> = erro (<code>COMANDO_DESCONHECIDO</code>, <code>LINHA_LONGA</code>); <code>EVT</code> = evento espontâneo (<code>EVT BTN DOWN/UP</code>).']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-emb-1-1',
              prompt: 'No circuito da Instrução 1, o botão no pino D2 está configurado com INPUT_PULLUP e ligado ao GND. O que digitalRead(2) retorna quando o usuário APERTA o botão?',
              options: [
                'HIGH (1), porque apertar fecha o circuito com 5 V.',
                'LOW (0), porque o pull-up mantém HIGH quando solto e o botão fecha caminho ao GND ao apertar.',
                'Um valor analógico aleatório entre 0 e 1023.',
                'Gera automaticamente a string "EVT BTN DOWN" no hardware sem código.'
              ],
              correct: 1,
              optionNotes: [
                'Seria HIGH se usasse pull-down externo ligado a 5V.',
                'Exato! INPUT_PULLUP puxa o pino para HIGH no repouso; ao pressionar, ele conecta ao GND → LOW.',
                'digitalRead() só retorna HIGH ou LOW.',
                'Quem envia a string é o código verificando a mudança de estado.'
              ],
              explanation: 'Com INPUT_PULLUP ligado ao GND, solto = HIGH e pressionado = LOW (lógica ativa em nível baixo).'
            }
          ]
        },
        {
          id: 'bloqueante-vs-nao-bloqueante',
          title: '2. Bloqueante vs. Não-Bloqueante: millis(), Rollover e Debounce',
          blocks: [
            {
              type: 'table',
              headers: ['Aspecto', 'bloqueante.ino (Exemplo 1)', 'nao_bloqueante.ino (Exemplo 2)'],
              rows: [
                ['<strong><code>loop()</code></strong>', 'Preso em <code>while (true)</code> dentro de <code>esperaComando()</code> até chegar <code>\\n</code>.', 'Superloop cooperativo livre: chama <code>recebeSerial()</code>, <code>piscaLedVida()</code> e <code>verificaBotao()</code> sem parar.'],
                ['<strong>Buffer Serial</strong>', 'Concatena sem limite de tamanho.', 'Drena o que houver com <code>while (Serial.available() &gt; 0)</code>; protege RAM com <code>TAMANHO_MAX_LINHA = 32</code>, <code>bufferSerial.reserve(32)</code> e <code>ERR LINHA_LONGA</code>.'],
                ['<strong>Temporização</strong>', '<code>delay(ms)</code> congela toda a placa (<code>WAIT 2000</code>).', '<code>millis()</code> não bloqueante; <strong>regra de ouro:</strong> proibido <code>delay()</code> ou laços de espera em <code>executaComando()</code>.'],
                ['<strong>Botão (D2)</strong>', 'Sem debounce; só lê se pressionado após um comando; exige <strong>polling</strong> (<code>READ BTN</code>).', '<strong>Debounce de 30 ms</strong> por <code>millis()</code>; envia <strong>eventos assíncronos</strong> <code>EVT BTN DOWN/UP</code> na hora da troca!']
              ]
            },
            {
              type: 'code',
              lang: 'cpp (Arduino)',
              caption: 'Padrão seguro contra rollover do millis() e debounce não bloqueante (nao_bloqueante.ino)',
              code: 'void piscaLedVida() {\n  unsigned long agora = millis();\n  // Subtracao em unsigned long continua exata mesmo quando millis() da a volta (~49,7 dias)!\n  if (agora - ultimoPisca >= intervaloPisca) {\n    ultimoPisca = agora;\n    digitalWrite(PINO_LED_VIDA, !digitalRead(PINO_LED_VIDA));\n  }\n}\n\nvoid verificaBotao() {\n  int leitura = digitalRead(PINO_BOTAO);\n  if (leitura != leituraAnterior) {\n    ultimaMudanca = millis(); // contato trepidando: reinicia janela de 30 ms\n    leituraAnterior = leitura;\n  }\n  if (millis() - ultimaMudanca >= TEMPO_DEBOUNCE && leitura != estadoBotao) {\n    estadoBotao = leitura;\n    Serial.println(estadoBotao == LOW ? "EVT BTN DOWN" : "EVT BTN UP");\n  }\n}'
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Armadilha Clássica de Embarcados: Somar vs. Subtrair millis()',
              html: `<p>Escrever <code>if (millis() &gt;= ultimoPisca + intervalo)</code> <strong>quebra no rollover</strong> de 32 bits (~49,7 dias), pois <code>ultimoPisca + intervalo</code> pode transbordar para número pequeno. Sempre use <strong>subtração sem sinal</strong>: <code>if (agora - ultimoPisca &gt;= intervalo)</code> — a aritmética modular de <code>unsigned long</code> resolve o wrap-around perfeitamente!</p>`
            },
            {
              type: 'text',
              html: `<p><strong>Web Serial API no navegador (<code>app.js</code>):</strong> exige navegador Chromium (Chrome/Edge) em contexto seguro (<code>localhost</code> ou HTTPS). Monta dois <em>pipes</em>: leitura <code>porta.readable → TextDecoderStream → TransformStream(SeparadorDeLinhas) → getReader()</code> e escrita <code>TextEncoderStream → porta.writable</code>. A leitura roda em paralelo (<code>lendo = lerContinuamente()</code> <strong>sem <code>await</code></strong>) para receber eventos <code>EVT</code> a qualquer instante. No log, usa <code>textContent</code> (nunca <code>innerHTML</code>) para prevenir XSS vindo da serial!</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-emb-1-2',
              prompt: 'Por que em app.js a função conectar() chama "lendo = lerContinuamente();" SEM a palavra-chave await naquele ponto?',
              options: [
                'Porque lerContinuamente() é uma função síncrona que retorna imediatamente.',
                'Para que o laço infinito de leitura rode concorrentemente no event loop sem bloquear a UI nem o envio de comandos, e a Promise lendo ainda possa ser aguardada no desconectar().',
                'Porque o JavaScript proíbe await dentro de funções async.',
                'Para ignorar erros de cabo USB desconectado.'
              ],
              correct: 1,
              optionNotes: [
                'lerContinuamente() é async e fica em while(true) aguardando leitor.read().',
                'Perfeito! Não dar await permite que conectar() termine, libere a tela e receba EVT espontâneos; guardar a Promise em lendo permite dar await lendo no desconectar().',
                'async/await é padrão dentro de funções async.',
                'O catch/finally e a checagem !fechando tratam justamente remoção física do cabo.'
              ],
              explanation: 'A leitura serial é um stream contínuo: dispará-la sem await mantém a UI responsiva para envios enquanto aguarda linhas assíncronas (EVT).'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-e1-1', front: 'Como o framing serial resolve a entrega fragmentada de bytes (ex.: "OK PO" + "NG\\n")?', back: 'Acumula pedaços em um buffer até encontrar o delimitador "\\n" (removendo "\\r"), só processando a mensagem quando a linha estiver completa.' },
        { id: 'fc-e1-2', front: 'Por que usar "agora - ultimo >= intervalo" com unsigned long em vez de "millis() >= ultimo + intervalo"?', back: 'A subtração em unsigned long continua matematicamente correta durante o rollover (overflow) do millis() após ~49,7 dias; a soma pode dar overflow prematuro.' },
        { id: 'fc-e1-3', front: 'Qual a vantagem de eventos assíncronos (EVT BTN DOWN) sobre polling (READ BTN)?', back: 'O firmware avisa imediatamente na borda estável (após debounce de 30 ms), sem a página precisar perguntar em loop nem perder cliques rápidos.' },
        { id: 'fc-e1-4', front: 'Por que nao_bloqueante.ino usa bufferSerial.reserve(32) e TAMANHO_MAX_LINHA = 32?', back: 'Para evitar fragmentação da heap de 2 KB de SRAM do Arduino Nano e impedir estouro de memória com linhas malformadas (retornando ERR LINHA_LONGA).' },
        { id: 'fc-e1-5', front: 'Por que app.js usa item.children[2].textContent = texto ao registrar linhas vindas do Arduino?', back: 'Para evitar XSS (injeção de HTML): qualquer string vinda da serial é tratada como texto puro, nunca interpretada como HTML.' }
      ],
      questions: [
        {
          id: 'q-emb-1-1',
          prompt: 'Em uma demonstração com o firmware bloqueante.ino, o usuário envia "WAIT 5000" e 1 segundo depois pressiona e solta rapidamente o botão em D2, além de enviar "LED ON". O que acontecerá?',
          options: [
            'O LED em D9 acende imediatamente e o evento EVT BTN DOWN é enviado na hora.',
            'Durante os 5 segundos do delay(5000), a placa ignora o botão (perde o clique rápido) e o "LED ON" fica aguardando no buffer serial para rodar só depois do WAIT.',
            'O Arduino reseta automaticamente enviando READY BLOQUEANTE.',
            'O firmware retorna ERR LINHA_LONGA.'
          ],
          correct: 1,
          optionNotes: [
            'Esse seria o comportamento esperado apenas de um firmware não bloqueante (sem delay).',
            'Exato! delay(5000) trava a CPU do ATmega328P inteira durante 5 s, perdendo bordas rápidas do botão e adiando o processamento da serial.',
            'Reset ocorre ao abrir a porta USB (sinal DTR), não durante delay().',
            'ERR LINHA_LONGA só existe no firmware não bloqueante acima de 32 chars.'
          ],
          explanation: 'delay() trava completamente a execução do loop(), impossibilitando ler o botão no instante do aperto e atrasando comandos recebidos na UART.'
        },
        {
          id: 'q-emb-1-2',
          prompt: 'Por que o nao_bloqueante.ino só emite "EVT BTN DOWN" após confirmar estabilidade por TEMPO_DEBOUNCE = 30 ms?',
          options: [
            'Para reduzir o baud rate da porta serial de 115200 para 9600.',
            'Porque contatos mecânicos trepidam ao fechar/abrir (bouncing), gerando dezenas de transições falsas em poucos milissegundos.',
            'Porque millis() só atualiza de 30 em 30 ms.',
            'Porque a Web Serial API descarta mensagens mais rápidas que 30 ms.'
          ],
          correct: 1,
          optionNotes: [
            'Baud rate é fixo na inicialização Serial.begin(115200).',
            'Correto! O debounce filtra o repique mecânico da chave táctil sem usar delay(30).',
            'millis() tem resolução de 1 ms.',
            'A Web Serial API lê continuamente sem limite de 30 ms.'
          ],
          explanation: 'Chaves mecânicas vibram ao serem pressionadas (bouncing). Aguardar 30 ms sem nova mudança garante que a transição é real.'
        }
      ]
    },

    // =========================================================================
    // AULA 2: Instrução 3 - Monitor Serial v2 & Primitivas Q?JO!
    // =========================================================================
    {
      id: 'emb-03-qjo',
      week: 'Instrução 3',
      title: 'Monitor Serial v2, Rede RF24 e Primitivas Assíncronas Q?JO!',
      summary: 'Arquitetura em 3 camadas (monitor-serial-v2.html, funcoes-qjo.js, exercicio.js), protocolo Uno_RF24, Promise com timeout em AGUARDAR_OBJETO e diferenças com a Instrução 1.',
      estimatedMinutes: 25,
      labId: 'arduino-serial',
      materials: [
        { type: 'code', title: 'Monitor Serial v2 (monitor-serial-v2.html)', path: 'Embarcados - Tomaz/Instrução 3 - Interfaces de comunicação com sistemas embarcados/monitor-serial-v2.html' },
        { type: 'code', title: 'Runtime Q?JO! (funcoes-qjo.js)', path: 'Embarcados - Tomaz/Instrução 3 - Interfaces de comunicação com sistemas embarcados/funcoes-qjo.js' },
        { type: 'code', title: 'Exercício Rotina (exercicio.js)', path: 'Embarcados - Tomaz/Instrução 3 - Interfaces de comunicação com sistemas embarcados/exercicio.js' }
      ],
      sections: [
        {
          id: 'arq-3-camadas-rf24',
          title: '1. Arquitetura em 3 Camadas e Protocolo Uno_RF24',
          blocks: [
            {
              type: 'text',
              html: `<p>Na <strong>Instrução 3</strong>, o computador conversa por Web Serial (a <strong>9600 baud</strong>) com um Arduino Uno mestre (<code>Uno_RF24</code>) que coordena módulos físicos via rádio RF24 presos aos objetos da rotina (<code>1: 'meias'</code>, <code>2: 'sapatos'</code>). O código é dividido em 3 camadas:</p>`
            },
            {
              type: 'steps',
              items: [
                '<strong><code>monitor-serial-v2.html</code> (Camada de Transporte):</strong> abre a porta serial, envia linhas com <code>enviarLinha(texto)</code>, lê linhas em <code>readLoop()</code> e entrega cada linha recebida para <code>qjoReceberLinha(linha)</code>.',
                '<strong><code>funcoes-qjo.js</code> (Runtime Q?JO!):</strong> traduz objetos de domínio (<code>"meias"</code>) em IDs de módulo (<code>1</code>) via <code>OBJETOS</code> / <code>moduloDoObjeto()</code> e expõe as primitivas <code>INSTRUIR</code>, <code>INDICAR</code>, <code>PARAR_INDICACAO</code> e <code>AGUARDAR_OBJETO</code>.',
                '<strong><code>exercicio.js</code> (Lógica da Rotina):</strong> define <code>async function executar_exercicio()</code> — exatamente o código-alvo que o compilador de Q?JO! gera para o terapeuta!'
              ]
            },
            {
              type: 'table',
              headers: ['Primitiva / Comando', 'Bloqueia o exercício?', 'Tradução Serial / Comportamento'],
              rows: [
                ['<code>INSTRUIR(msg)</code>', 'Síncrona (imediata)', 'Exibe <code>INSTRUÇÃO: &lt;msg&gt;</code> no campo de log (papel do display).'],
                ['<code>INDICAR(obj)</code>', 'Não bloqueante', 'Envia <code>&lt;id&gt;:p10</code> (módulo pisca LED com período de 1 s enquanto exercício continua).'],
                ['<code>PARAR_INDICACAO(obj)</code>', 'Não bloqueante', 'Envia <code>&lt;id&gt;:p0</code> (módulo para de piscar).'],
                ['<code>await AGUARDAR_OBJETO(ms)</code>', 'Bloqueante (<code>Promise</code>)', 'Aguarda até <code>ms</code> uma linha casando <code>/^\\[Módulo (\\d+)\\] Botão PRESSIONADO/</code>. Retorna nome do objeto ou <code>null</code> no timeout.']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-emb-3-1',
              prompt: 'Por que INDICAR("meias") NÃO deve bloquear a execução até o LED parar de piscar, enquanto AGUARDAR_OBJETO(20000) precisa de await?',
              options: [
                'Porque INDICAR só muda o estado do LED no módulo remoto (1:p10) e precisa retornar para que AGUARDAR_OBJETO comece a escutar o botão enquanto o LED pisca.',
                'Porque INDICAR não usa a porta serial.',
                'Porque JavaScript não suporta mais de um comando async por função.',
                'Porque AGUARDAR_OBJETO envia o comando ? em loop.'
              ],
              correct: 0,
              optionNotes: [
                'Exato! O LED deve continuar piscando DURANTE a espera da ação da pessoa; só após o clique ou timeout chamamos PARAR_INDICACAO.',
                'INDICAR envia "<id>:p10" pela serial via enviarLinha().',
                'async functions suportam qualquer quantidade de awaits.',
                'AGUARDAR_OBJETO aguarda passivamente a linha vinda do readLoop().'
              ],
              explanation: 'INDICAR dispara um comando não bloqueante para o LED piscar no hardware remoto, permitindo que a rotina avance imediatamente para await AGUARDAR_OBJETO().'
            }
          ]
        },
        {
          id: 'promise-race-diferencas',
          title: '2. Corrida de Promise + Timeout e Diferenças para Instrução 1',
          blocks: [
            {
              type: 'code',
              lang: 'javascript',
              caption: 'Implementação de AGUARDAR_OBJETO() em funcoes-qjo.js',
              code: 'let entregarObjeto = null;\n\nfunction AGUARDAR_OBJETO(duracao) {\n  return new Promise(resolve => {\n    const timer = setTimeout(() => {\n      entregarObjeto = null;\n      resolve(null);            // 1) Tempo esgotado\n    }, duracao);\n    entregarObjeto = objeto => {\n      clearTimeout(timer);      // Cancela o timeout para não vazar!\n      entregarObjeto = null;\n      resolve(objeto);          // 2) Botão pressionado a tempo\n    };\n  });\n}\n\nfunction verificarObjeto(linha) {\n  const m = linha.match(/^\\[Módulo (\\d+)\\] Botão PRESSIONADO/);\n  if (m && entregarObjeto && OBJETOS[m[1]]) entregarObjeto(OBJETOS[m[1]]);\n}'
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Edge Cases Críticos desse Padrão Assíncrono',
              html: `<ul>
                <li><strong>Pressionamento fora de hora:</strong> como <code>entregarObjeto</code> só existe durante o <code>AGUARDAR_OBJETO</code> ativo, cliques antes ou depois da etapa são ignorados com segurança.</li>
                <li><strong>Limpeza dupla obrigatória:</strong> se o botão chegar antes do tempo, é obrigatório chamar <code>clearTimeout(timer)</code> e zerar <code>entregarObjeto = null</code>.</li>
                <li><strong>Concorrência de UI:</strong> só existe uma variável global <code>entregarObjeto</code>; por isso o botão <code>EXECUTAR EXERCÍCIO</code> fica <code>disabled</code> durante a execução para evitar duas rotinas simultâneas!</li>
                <li><strong>Três desfechos em <code>exercicio.js</code>:</strong> (1) <code>ok === true</code> (êxito); (2) <code>sinalizado === null</code> (tempo esgotado); (3) <code>sinalizado !== obj</code> (objeto errado, ex. apertou <code>sapatos</code> na vez das <code>meias</code>).</li>
              </ul>`
            },
            {
              type: 'table',
              headers: ['Comparação Técnica', 'Instrução 1 (app.js)', 'Instrução 3 (monitor-serial-v2.html)'],
              rows: [
                ['<strong>Baud Rate padrão</strong>', '115200', '9600'],
                ['<strong>Framing de Leitura</strong>', '<code>TextDecoderStream</code> + <code>TransformStream</code> (<code>SeparadorDeLinhas</code>)', '<code>port.readable.getReader()</code> + <code>TextDecoder({stream:true})</code> + <code>split(/\\r?\\n/)</code>'],
                ['<strong>Escrita</strong>', '<code>TextEncoderStream</code> + <code>pipeTo(writable)</code>', '<code>writable.getWriter()</code> + <code>new TextEncoder().encode(txt + "\\n")</code>'],
                ['<strong>Desconexão física</strong>', 'Detectada quando <code>lerContinuamente()</code> encerra com <code>!fechando</code>', 'Listener explícito <code>navigator.serial.addEventListener("disconnect", ...)</code>']
              ]
            },
            {
              type: 'checkpoint',
              id: 'cp-emb-3-2',
              prompt: 'Na rotina meias → sapatos de exercicio.js, se a pessoa aperta o botão do módulo 2 (sapatos) durante a Etapa 1 (que pedia meias), o que o código faz?',
              options: [
                'Ignora o módulo 2 e continua esperando o módulo 1 até completar 20 s.',
                'AGUARDAR_OBJETO resolve com "sapatos", ok fica false, a Etapa 2 não executa e aparece "Exercício não concluído: objeto errado (sapatos)."',
                'Pula automaticamente para a Etapa 2 e marca o exercício como concluído.',
                'Lança erro fatal em moduloDoObjeto("sapatos").'
              ],
              correct: 1,
              optionNotes: [
                'verificarObjeto aceita qualquer módulo mapeado em OBJETOS e entrega o objeto ao exercício.',
                'Correto! ok = ("sapatos" === "meias") → false; o bloco if(ok) pula a Etapa 2 e cai no else final mostrando objeto errado (sapatos).',
                'Etapa 2 só roda dentro de if (ok).',
                'sapatos existe em OBJETOS (id 2), não há erro em moduloDoObjeto.'
              ],
              explanation: 'AGUARDAR_OBJETO retorna qualquer objeto válido sinalizado; cabe à lógica do exercício comparar (sinalizado === "meias") e tratar os 3 desfechos: êxito, null (timeout) ou objeto errado.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-e3-1', front: 'O que significam os comandos "1:p10" e "1:p0" enviados ao Arduino Uno_RF24?', back: '1:p10 manda o módulo RF24 #1 piscar o LED em intervalos de 10 décimos de segundo (1 s); 1:p0 manda o módulo #1 parar de piscar.' },
        { id: 'fc-e3-2', front: 'Quais são os 3 possíveis valores retornados por await AGUARDAR_OBJETO(20000) em exercicio.js?', back: '1) O objeto esperado (ex. "meias"); 2) Outro objeto mapeado (erro de objeto); 3) null (timeout de 20 s esgotado).' },
        { id: 'fc-e3-3', front: 'Por que EXECUTAR EXERCÍCIO fica disabled durante exercicio.js?', back: 'Porque funcoes-qjo.js mantém apenas um callback global entregarObjeto por vez; duas execuções concorrentes sobrescreveriam a espera uma da outra.' },
        { id: 'fc-e3-4', front: 'Como o monitor-serial-v2.html extrai linhas completas de readLoop()?', back: 'Decodifica chunks com TextDecoder({ stream: true }), concatena em buffer, faz split(/\\r?\\n/) e guarda o último pedaço incompleto (lines.pop()) para o próximo chunk.' }
      ],
      questions: [
        {
          id: 'q-emb-3-1',
          prompt: 'Em funcoes-qjo.js, se esquecermos de chamar clearTimeout(timer) quando o botão do módulo é pressionado antes do prazo, qual bug sutil pode ocorrer?',
          options: [
            'A Promise já resolvida quebra imediatamente o navegador com exceção fatal.',
            'Se outra chamada a AGUARDAR_OBJETO() estiver rodando quando o timer antigo disparar, o timer atrasado zerará entregarObjeto e resolverá a etapa nova falsamente como null (timeout)!',
            'O LED do módulo 1 nunca mais apaga.',
            'O Arduino Uno reinicia por watchdog.'
          ],
          correct: 1,
          optionNotes: [
            'Promises já resolvidas ignoram segundo resolve(), mas o callback do timer antigo ainda executa código colateral!',
            'Exato! O timer antigo modificaria a variável compartilhada entregarObjeto da próxima etapa.',
            'PARAR_INDICACAO independe do timer.',
            'O timer roda no navegador, não no Arduino.'
          ],
          explanation: 'Mesmo que resolve(null) numa Promise já concluída não tenha efeito, o setTimeout antigo executa `entregarObjeto = null`, corrompendo uma etapa subsequente!'
        },
        {
          id: 'q-emb-3-2',
          prompt: 'Qual expressão regular e tabela em funcoes-qjo.js transformam a resposta do Arduino no nome do objeto?',
          options: [
            'OBJETOS mapeia id → nome e verificarObjeto casa /^\\[Módulo (\\d+)\\] Botão PRESSIONADO/.',
            'OBJETOS mapeia nome → pino e verificarObjeto usa JSON.parse.',
            'Cada módulo envia diretamente "EVT meias" em formato binário.',
            'monitor-serial-v2.html traduz o comando antes de chamar addLine.'
          ],
          correct: 0,
          optionNotes: [
            'Exato! O grupo de captura (\\d+) extrai o ID do módulo e consulta OBJETOS[m[1]].',
            'OBJETOS é { 1: "meias", 2: "sapatos" } e o protocolo é texto simples, não JSON.',
            'O Arduino envia "[Módulo 1] Botão PRESSIONADO" sem saber o nome do objeto.',
            'monitor-serial-v2 chama addLine(linha) e depois qjoReceberLinha(linha).'
          ],
          explanation: 'O Arduino conhece apenas números de módulo RF24; o runtime Q?JO! faz a tradução objeto ↔ número via OBJETOS e regex.'
        }
      ]
    }
  ]
};
