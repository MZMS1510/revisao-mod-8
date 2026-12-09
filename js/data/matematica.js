// Conteudo completo de Matematica (Prof. Leandro Mundim - Semanas 6, 7 e 9 + 21 Pilulas MP4)

export const matematicaSubject = {
  id: 'matematica',
  name: 'Matemática',
  subtitle: 'Aritmética Modular, Funções de Hash, HMAC & Cifras Simétricas',
  professor: 'Prof. Leandro Resende Mundim',
  weeks: 'Semanas 6, 7 e 9',
  color: '#10b981',
  icon: 'sigma',
  overview: 'A matemática por trás da segurança: da aritmética modular (inverso, Euclides, César, Afim) às funções de hash (Casa dos Pombos, Paradoxo do Aniversário, ataque de extensão vs. HMAC) e cifras de bloco modernas (Feistel, DES, AES/SPN). Inclui todas as 21 pílulas em vídeo e HTMLs interativos.',
  lessons: [
    // =========================================================================
    // SEMANA 6: Fundamentos de Criptografia
    // =========================================================================
    {
      id: 'mat-s06-cripto',
      week: 'Semana 6',
      title: 'Fundamentos de Criptografia, Aritmética Modular, Euclides e Cifra Afim',
      summary: 'Serviços X.800, Kerckhoffs, resto negativo, bijeção, César, força bruta vs. frequência, inverso multiplicativo (mdc=1), Algoritmo de Euclides e Cifra Afim (312 chaves).',
      estimatedMinutes: 40,
      labId: 'crypto-modular',
      materials: [
        { type: 'pdf', title: 'Slides S06 — Fundamentos de Criptografia', path: 'Matemática - Mundim/S06-cripto-fundamentos/CC08-S06-cripto-fundamentos.pdf' },
        { type: 'html', title: 'Sistema Interativo S06 do Prof. Mundim (abrir)', path: 'Matemática - Mundim/S06-cripto-fundamentos/CC08_S06_Cripto-fundamentos.html' },
        { type: 'video', title: 'Pílula 00 — Motivação', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/00_motivacao_narrado.mp4' },
        { type: 'video', title: 'Pílula 01 — Cifra Simétrica', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/01_cifra_simetrica_narrado.mp4' },
        { type: 'video', title: 'Pílula 02 — Serviços de Segurança', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/02_servicos_de_seguranca_narrado.mp4' },
        { type: 'video', title: 'Pílula 03 — Resto da Divisão', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/03_resto_da_divisao_narrado.mp4' },
        { type: 'video', title: 'Pílula 04 — Congruência', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/04_congruencia_narrado.mp4' },
        { type: 'video', title: 'Pílula 05 — Cifra de César', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/05_cifra_de_cesar_narrado.mp4' },
        { type: 'video', title: 'Pílula 06 — Força Bruta', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/06_forca_bruta_narrado.mp4' },
        { type: 'video', title: 'Pílula 07 — Frequência das Letras', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/07_frequencia_das_letras_narrado.mp4' },
        { type: 'video', title: 'Pílula 08 — Inverso Multiplicativo', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/08_inverso_multiplicativo_narrado.mp4' },
        { type: 'video', title: 'Pílula 09 — MDC e Euclides', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/09_mdc_euclides_narrado.mp4' },
        { type: 'video', title: 'Pílula 10 — Cifra Afim', path: 'Matemática - Mundim/S06-cripto-fundamentos/pilulas/10_cifra_afim_narrado.mp4' }
      ],
      sections: [
        {
          id: 'servicos-divisao-cesar',
          title: '1. Serviços de Segurança, Divisão Modular e Cifra de César',
          blocks: [
            {
              type: 'text',
              html: `<p><strong>Criptologia</strong> divide-se em <em>Criptografia</em> (criar cifras) e <em>Criptoanálise</em> (quebrar sem a chave). No canal entre <strong>Alice</strong> e <strong>Bob</strong>: <strong>Eve</strong> só escuta (<em>ataque passivo</em>) e <strong>Mallory</strong> altera a mensagem (<em>ataque ativo</em>). Pelo <strong>Princípio de Kerckhoffs (1883)</strong>, o algoritmo pode ser público — toda a segurança deve residir apenas no segredo da chave <code>K</code>.</p>
              <p><strong>4 Serviços de Segurança (X.800):</strong> <strong>Confidencialidade</strong> (sigilo), <strong>Integridade</strong> (não mudou), <strong>Autenticação</strong> (veio de quem diz) e <strong>Irretratabilidade / Não repúdio</strong> (autor não pode negar que enviou).</p>`
            },
            {
              type: 'callout',
              variant: 'formula',
              title: 'Divisão Euclidiana, Resto Negativo, Congruência e César (ℤ₂₆)',
              html: `<div class="math-block">a = q · n + r &nbsp;&nbsp;(0 ≤ r &lt; n) &nbsp;&nbsp;|&nbsp;&nbsp; a ≡ b (mod n) ⟺ (a mod n) = (b mod n)</div>
              <ul>
                <li><strong>O resto NUNCA é negativo!</strong> Para <code>-11 mod 7</code>: pegamos o múltiplo logo abaixo de -11, que é <code>-14 = (-2)·7</code>, logo <code>-11 = (-2)·7 + 3 ⇒ -11 mod 7 = <strong>3</strong></code>.</li>
                <li><strong>Régua ℤ₂₆:</strong> <code>A=0, B=1, ..., Z=25</code>.</li>
                <li><strong>Cifra de César:</strong> <code>C = E(K, M) = (M + K) mod 26</code> e <code>M = D(K, C) = (C − K) mod 26</code>. Com <code>K</code> fixo, <code>E(K, ·)</code> é uma função <strong>bijetora</strong> (injetora + sobrejetora), condição obrigatória para ter inversa!</li>
              </ul>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Espaço Grande NÃO Basta! (Monoalfabética × Análise de Frequência)',
              html: `<p>A Cifra de César tem só 26 chaves (força bruta leva em média 13 testes = 13 ns a 10⁹/s). Se mudarmos para uma <strong>cifra de substituição monoalfabética</strong> (qualquer bijeção de ℤ₂₆), o espaço explode para <strong>26! ≈ 4 × 10²⁶ chaves</strong> (~6,3 bilhões de anos por força bruta). Porém, <strong>Al-Kindi (séc. 9)</strong> mostrou que trocar o nome das letras <em>não muda suas frequências</em> (no português: <strong>A, E, O</strong> lideram), quebrando a cifra facilmente sem força bruta!</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-mat-6-1',
              prompt: 'Aplicando Cifra de César com K = 14 (identificada porque a letra mais frequente do cifrado era O=14 vinda de A=0), como decriptamos a letra cifrada C = 2 ("C")?',
              options: [
                '16 ("Q"), porque 2 + 14 = 16.',
                '-12, que não corresponde a letra.',
                '14 ("O"), porque 2 - 14 = -12 = (-1)·26 + 14.',
                '12 ("M"), tomando o valor absoluto de 2 - 14.'
              ],
              correct: 2,
              optionNotes: [
                'Somar K encripta; para decriptar subtraímos K.',
                'O resto modular está sempre em [0, 25].',
                'Exato! 2 − 14 = −12 ≡ 14 (mod 26), logo "O".',
                'Jamais descarte o sinal usando |−12| = 12!'
              ],
              explanation: 'M = (2 − 14) mod 26 = (−12) mod 26. Como −12 = (−1)×26 + 14, o resto positivo em ℤ₂₆ é 14 ("O").'
            }
          ]
        },
        {
          id: 'euclides-inverso-afim',
          title: '2. Inverso Multiplicativo, Algoritmo de Euclides e Cifra Afim',
          blocks: [
            {
              type: 'callout',
              variant: 'memorize',
              title: 'Critério do Inverso Multiplicativo & Algoritmo de Euclides',
              html: `<div class="math-block">a · a⁻¹ ≡ 1 (mod n) &nbsp;&nbsp;existe ⟺&nbsp;&nbsp; mdc(a, n) = 1 (coprimos)</div>
              <p>Em <strong>ℤ₂₆</strong> (como <code>26 = 2 × 13</code>), apenas os <strong>12 ímpares diferentes de 13</strong> possuem inverso: <code>{1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25}</code>. <strong>Pegadinha:</strong> 13 é primo, mas <code>mdc(13, 26) = 13 ≠ 1</code>, logo 13 NÃO tem inverso mod 26!</p>
              <p><strong>Algoritmo de Euclides:</strong> repete <code>(a, b) ← (b, a mod b)</code> até <code>b = 0</code>; a saída é <code>a</code>. Ex.: <code>mdc(21,15) → (15,6) → (6,3) → (3,0) = 3</code>.</p>`
            },
            {
              type: 'callout',
              variant: 'formula',
              title: 'Cifra Afim: Composição e Inversa na Ordem Contrária!',
              html: `<div class="math-block">C = E(K, M) = (aM + b) mod 26 &nbsp;&nbsp;|&nbsp;&nbsp; M = D(K, C) = a⁻¹(C − b) mod 26</div>
              <ul>
                <li>Como <code>E = g ∘ f</code> (primeiro multiplica por <code>a</code>, depois soma <code>b</code>), a inversa desfaz na <strong>ordem contrária</strong> (<code>f⁻¹ ∘ g⁻¹</code> — como tirar o sapato antes da meia!): primeiro subtrai <code>b</code>, depois multiplica por <code>a⁻¹</code>!</li>
                <li><strong>Condição de bijeção:</strong> <code>E</code> é bijetora <code>⟺ mdc(a, 26) = 1</code>. (Se <code>a=2</code>, <code>E(0)=E(13)=b</code>, colidindo A e N!).</li>
                <li><strong>Total de chaves da Cifra Afim mod 26:</strong> <code>12</code> valores para <code>a</code> × <code>26</code> para <code>b</code> = <strong>312 chaves</strong>.</li>
              </ul>`
            },
            {
              type: 'text',
              html: `<p><strong>Extras do Apêndice (Autoestudo S06):</strong> (1) Redução antes de calcular funciona para <code>+, −, ×</code>, mas <strong>falha na divisão</strong> (<code>(20/4) mod 8 = 5 ≠ (20 mod 8)/4 = 1</code>); (2) <strong>Cifra de Hill</strong> multiplica blocos por matriz <code>K</code> (invertível sse <code>mdc(det K, 26)=1</code>); (3) <strong>Vigenère</strong> usa chave repetida; (4) <strong>One-Time Pad</strong> (chave aleatória do tamanho da mensagem, uso único) tem <strong>segurança incondicional</strong> (Shannon).</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-mat-6-2',
              prompt: 'Para a Cifra Afim K = (5, 8) em ℤ₂₆ (onde 5⁻¹ ≡ 21 mod 26, pois 5·21 = 105 = 4·26 + 1), como decriptamos C = 17 ("R")?',
              options: [
                '(17 · 21 − 8) mod 26 = 349 mod 26 = 11 ("L").',
                '21 · (17 − 8) mod 26 = (21 · 9) mod 26 = 189 mod 26 = 7 ("H").',
                '(17 − 8) / 5 = 9 / 5.',
                'Não é bijetora porque 8 é par.'
              ],
              correct: 1,
              optionNotes: [
                'Ordem invertida! Você multiplicou por a⁻¹ antes de subtrair b.',
                'Perfeito! Primeiro tira o deslocamento (17−8=9), depois multiplica por a⁻¹=21: 189 = 7×26 + 7 → 7 ("H"). Conferindo: E(H=7) = (5·7+8) mod 26 = 43 mod 26 = 17!',
                'Em aritmética modular não se divide por 5; multiplica-se por 5⁻¹ = 21.',
                'Quem decide a bijeção é "a" (mdc(5,26)=1), nunca "b".'
              ],
              explanation: 'A inversa de (aM + b) é a⁻¹(C − b) mod 26: 21 × (17 − 8) = 21 × 9 = 189 = 7×26 + 7 ≡ 7 ("H").'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-m6-1', front: 'Qual a diferença entre ataque passivo (Eve) e ataque ativo (Mallory)?', back: 'Eve apenas escuta o canal (ameaça confidencialidade). Mallory modifica/injeta mensagens (ameaça integridade e autenticação).' },
        { id: 'fc-m6-2', front: 'Quais são os 4 serviços de segurança (X.800)?', back: 'Confidencialidade (sigilo), Integridade (não foi alterado), Autenticação (origem verdadeira) e Irretratabilidade/Não repúdio (autor não pode negar).' },
        { id: 'fc-m6-3', front: 'Qual o critério exato para existir inverso multiplicativo a⁻¹ mod n?', back: 'mdc(a, n) = 1 (a e n são coprimos). Em ℤ₂₆, há 12 números invertíveis (ímpares ≠ 13).' },
        { id: 'fc-m6-4', front: 'Quantas chaves válidas tem a Cifra Afim módulo 26?', back: '12 opções para a (coprimos com 26) × 26 opções para b = 312 chaves.' },
        { id: 'fc-m6-5', front: 'Na Cifra Afim E(M) = (aM + b) mod 26, qual é a fórmula de decriptação e por que naquela ordem?', back: 'M = a⁻¹(C − b) mod 26. Como E = g ∘ f, a inversa é f⁻¹ ∘ g⁻¹: primeiro subtrai b, depois multiplica por a⁻¹.' }
      ],
      questions: [
        {
          id: 'q-mat-6-1',
          prompt: 'Qual das chaves abaixo produz uma Cifra Afim E(K, M) = (aM + b) mod 26 que seja BIJETORA (reversível)?',
          options: [
            'K = (13, 1)',
            'K = (7, 4)',
            'K = (2, 7)',
            'K = (4, 1)'
          ],
          correct: 1,
          optionNotes: [
            'mdc(13, 26) = 13 ≠ 1; E(2) = E(0) = 1 (colisão!).',
            'Correto! mdc(7, 26) = 1 (7⁻¹ ≡ 15 mod 26), logo é bijetora.',
            'mdc(2, 26) = 2 ≠ 1; E(13) = E(0) = 7.',
            'mdc(4, 26) = 2 ≠ 1; E(13) = E(0) = 1.'
          ],
          explanation: 'Pelo critério de bijeção da Cifra Afim, b pode ser qualquer inteiro, mas precisamos mdc(a, 26) = 1. Apenas a = 7 satisfaz.'
        },
        {
          id: 'q-mat-6-2',
          prompt: 'Quantas funções são bijetoras em ℤ₂₆ entre: f₁(M) = (M + 5) mod 26, f₂(M) = 2M mod 26, f₃(M) = 25 − M e f₄(M) = M² mod 26?',
          options: [
            'Apenas uma (f₁).',
            'Duas (f₁ e f₃).',
            'Três (f₁, f₂ e f₃).',
            'Todas as quatro.'
          ],
          correct: 1,
          optionNotes: [
            'f₃(M) = 25 − M ≡ (−1)M + 25 (mod 26) tem a = −1 ≡ 25, com mdc(25,26)=1 e é sua própria inversa!',
            'Exato! f₁ e f₃ são bijetoras; f₂(0)=f₂(13)=0 e f₄(1)=f₄(25)=1 falham na injetividade.',
            'f₂ não é injetora pois mdc(2, 26) = 2.',
            'f₂ e f₄ têm colisões.'
          ],
          explanation: 'f₁ é César (bijetora) e f₃(f₃(M)) = 25 − (25 − M) = M (bijetora). Já f₂(13)=0=f₂(0) e f₄(25)=1=f₄(1).'
        }
      ]
    },

    // =========================================================================
    // SEMANA 7: Funções de Hash e Integridade
    // =========================================================================
    {
      id: 'mat-s07-hash',
      week: 'Semana 7',
      title: 'Funções de Hash, Casa dos Pombos, Aniversário, Extensão e HMAC',
      summary: 'H:{0,1}*→{0,1}ⁿ, hex (4 bits/dígito), Casa dos Pombos, pré-imagem (2ⁿ⁻¹) vs. colisão (2ⁿ/²), hash de brinquedo & XOR, Merkle-Damgård, ataque de extensão e HMAC.',
      estimatedMinutes: 45,
      labId: 'crypto-hash',
      materials: [
        { type: 'pdf', title: 'Slides S07 — Funções de Hash e Integridade', path: 'Matemática - Mundim/S07-hash-integridade/CC08-S07-hash-integridade.pdf' },
        { type: 'html', title: 'Treino Oficial Desafio 02 (Treino_DesafioMat02.html)', path: 'Matemática - Mundim/Treino_DesafioMat02.html' },
        { type: 'video', title: 'Pílula 00 — Motivação', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/00_motivacao_narrado.mp4' },
        { type: 'video', title: 'Pílula 01 — Função de Hash', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/01_funcao_de_hash_narrado.mp4' },
        { type: 'video', title: 'Pílula 02 — Efeito Avalanche', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/02_efeito_avalanche_narrado.mp4' },
        { type: 'video', title: 'Pílula 03 — Colisão', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/03_colisao_narrado.mp4' },
        { type: 'video', title: 'Pílula 04 — Três Ataques', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/04_tres_ataques_narrado.mp4' },
        { type: 'video', title: 'Pílula 05 — Paradoxo do Aniversário', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/05_paradoxo_do_aniversario_narrado.mp4' },
        { type: 'video', title: 'Pílula 06 — A Cadeia (Merkle-Damgård)', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/06_a_cadeia_narrado.mp4' },
        { type: 'video', title: 'Pílula 07 — Preenchimento (Padding)', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/07_preenchimento_narrado.mp4' },
        { type: 'video', title: 'Pílula 08 — MAC', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/08_mac_narrado.mp4' },
        { type: 'video', title: 'Pílula 09 — Extensão e HMAC', path: 'Matemática - Mundim/S07-hash-integridade/pilulas/09_extensao_e_hmac_narrado.mp4' }
      ],
      sections: [
        {
          id: 'hash-pombos-hex',
          title: '1. Definição H:{0,1}* → {0,1}ⁿ, Hexadecimal e Casa dos Pombos',
          blocks: [
            {
              type: 'callout',
              variant: 'formula',
              title: 'Função de Hash e Princípio da Casa dos Pombos',
              html: `<div class="math-block">H : {0, 1}* → {0, 1}ⁿ &nbsp;&nbsp;&nbsp;(domínio infinito → 2ⁿ resumos de tamanho fixo n bits)</div>
              <ul>
                <li><strong>Casa dos Pombos:</strong> se <code>|A| &gt; |B|</code>, nenhuma função é injetora. Logo, <strong>toda função de hash tem colisões</strong> (<code>M ≠ M'</code> com <code>H(M)=H(M')</code>), <strong>não é injetora</strong> e <strong>não tem inversa</strong> (existe apenas o conjunto pré-imagem <code>H⁻¹(h)</code>).</li>
                <li><strong>Contagem garantida de colisão:</strong> para <code>2ⁿ</code> resumos possíveis, bastam <strong><code>2ⁿ + 1</code> arquivos</strong> para garantir colisão com 100% de certeza. Mensagens de <code>b</code> bits dividem-se em média em <code>2<sup>b−n</sup></code> mensagens por resumo.</li>
                <li><strong>Dígitos hexadecimais:</strong> cada dígito hex guarda <strong>4 bits</strong> (16 = 2⁴). Portanto, SHA-256 tem <code>256 / 4 = <strong>64</strong> dígitos hex</code> (e <code>256 / 8 = 32 bytes</code> — não confunda!).</li>
                <li><strong>Efeito avalanche:</strong> mudar 1 letra/bit muda <strong>cerca de metade dos bits</strong> do resumo (ex.: 117/256 bits entre CASA e CASC).</li>
              </ul>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Duas Pegadinhas do Treino Desafio 02 (Brinquedo e XOR)',
              html: `<ul>
                <li><strong>Hash de brinquedo (soma das letras A=0..Z=25 mod 10):</strong> ao sortear 1 das 26 letras uniformemente, qual a chance de dar resto <code>r</code>? <strong>NÃO é 1/10!</strong> Como <code>0..25</code> tem 26 valores, restos <code>0..5</code> aparecem <strong>3 vezes</strong> (ex.: 0, 10, 20 → <code>3/26</code>), enquanto restos <code>6..9</code> aparecem apenas <strong>2 vezes</strong> (<code>2/26 = 1/13</code>)!</li>
                <li><strong>Hash XOR simples:</strong> <code>h = b₁ ⊕ b₂ ⊕ b₃</code>. É fraco porque é comutativo (trocar a ordem dá o mesmo resumo!) e Mallory pode alterar blocos e forjar o último bloco <code>x = m₁ ⊕ m₂ ⊕ h</code> mantendo a tag idêntica!</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-mat-7-1',
              prompt: 'Para um resumo de 384 bits (SHA-384), quantos bytes e quantos dígitos hexadecimais ele ocupa, e quantos arquivos garantem colisão em um hash de 5 bits?',
              options: [
                '48 bytes e 96 dígitos hex | 33 arquivos.',
                '96 bytes e 48 dígitos hex | 32 arquivos.',
                '48 bytes e 48 dígitos hex | 6 arquivos.',
                '32 bytes e 64 dígitos hex | 10 arquivos.'
              ],
              correct: 0,
              optionNotes: [
                'Perfeito! Bytes = 384/8 = 48; Hex = 384/4 = 96; Casa dos pombos para 5 bits (2⁵ = 32 resumos): 32 + 1 = 33 arquivos!',
                'Trocou bytes (÷8) com hex (÷4) e esqueceu do +1 na casa dos pombos.',
                'Hex tem 4 bits, não 8.',
                'Valores do SHA-256.'
              ],
              explanation: '1 byte = 8 bits (384/8 = 48 bytes) e 1 dígito hex = 4 bits (384/4 = 96 hex). Com 5 bits há 2⁵ = 32 resumos, logo 2⁵ + 1 = 33 entradas garantem colisão.'
            }
          ]
        },
        {
          id: 'ataques-aniversario-hmac',
          title: '2. Três Ataques, Aniversário, Cadeia Merkle-Damgård e HMAC',
          blocks: [
            {
              type: 'table',
              headers: ['Ataque Genérico', 'O que é dado vs. procurado', 'Custo em Hash de n bits'],
              rows: [
                ['<strong>1. Pré-imagem</strong>', 'Dado o resumo <code>h</code>, achar qualquer <code>M</code> com <code>H(M)=h</code>.', 'Pior caso <code>2ⁿ</code> | <strong>Média: 2<sup>n−1</sup></strong>'],
                ['<strong>2. Segunda Pré-imagem</strong>', 'Dada mensagem <code>M</code>, achar <code>M\' ≠ M</code> com <code>H(M\')=H(M)</code>.', 'Pior caso <code>2ⁿ</code> | <strong>Média: 2<sup>n−1</sup></strong>'],
                ['<strong>3. Colisão</strong>', 'Nada fixo: achar qualquer par <code>M ≠ M\'</code> com <code>H(M)=H(M\')</code>.', '<strong>≈ 2<sup>n/2</sup></strong> (Paradoxo do Aniversário!)']
              ]
            },
            {
              type: 'text',
              html: `<p><strong>Paradoxo do Aniversário:</strong> com <code>q</code> mensagens, formam-se <code>q(q − 1)/2</code> pares. Com <code>q = 23</code> pessoas (253 pares) e 365 dias, <code>Pr[colisão] ≈ 1 − (365/365)·(364/365)···(343/365) ≈ <strong>0,5073</strong></code>! Por isso, uma segurança de <code>s</code> bits contra colisão exige <strong><code>n = 2s</code> bits</strong> de resumo (SHA-256 dá 128 bits contra colisão).</p>
              <p><strong>Merkle-Damgård & Padding:</strong> divide-se <code>M</code> em blocos de 512 bits (no SHA-256: <code>ℓ + 1 + k + 64 ≡ 0 (mod 512)</code>) e aplica-se <code>hᵢ = f(hᵢ₋₁, mᵢ)</code> a partir de <code>h₀ = IV</code>. O resumo é o último estado.</p>`
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Por que H(K || M) falha e como o HMAC resolve (e seus limites!)',
              html: `<ul>
                <li><strong>Ataque de Extensão de Comprimento:</strong> em <code>H(K || M)</code>, o resumo publicado <em>é</em> o último estado interno <code>hₖ</code>! Mallory pega esse resumo sem saber <code>K</code> e aplica <code>f(hₖ, novo_bloco)</code> para forjar um resumo válido de <code>K || M || novo_bloco</code>.</li>
                <li><strong>HMAC (RFC 2104):</strong> <code>HMAC(K, M) = H(K₂ || H(K₁ || M))</code> (com <code>K₁ = K⁺ ⊕ ipad</code>, <code>K₂ = K⁺ ⊕ opad</code>). O <strong>hash externo esconde o último estado do hash interno</strong>, bloqueando extensão de comprimento!</li>
                <li><strong>Dois limites do HMAC (MEMORIZE):</strong> (1) <strong>Não cifra</strong> a mensagem (Mallory lê tudo); (2) <strong>Não dá irretratabilidade (não prova a um juiz)</strong> quem enviou, porque Alice e Bob possuem a mesma chave <code>K</code> e qualquer um dos dois poderia ter gerado a tag!</li>
                <li><strong>Senhas & Sal:</strong> sal único por usuário eleva busca em <code>U</code> registros de <code>D</code> para <strong><code>U · D</code></strong> hashes (e senhas reais pedem <code>bcrypt</code> / <code>Argon2</code>). Família SHA: <strong>SHA-1</strong> (160b, retirado), <strong>SHA-256/512</strong> (Merkle-Damgård), <strong>SHA-3</strong> (esponja).</li>
              </ul>`
            },
            {
              type: 'checkpoint',
              id: 'cp-mat-7-2',
              prompt: 'Bob apresenta a um juiz uma mensagem com HMAC válido gerado com a chave secreta K compartilhada entre ele e Alice, acusando Alice de tê-la enviado. O que o HMAC realmente prova?',
              options: [
                'Prova que Alice enviou e ninguém mais no mundo poderia gerar a tag.',
                'Prova integridade e origem para quem confia no par, mas NÃO prova a um terceiro (juiz) qual dos dois (Alice ou Bob) gerou a tag, pois ambos têm a mesma chave K.',
                'Prova apenas sigilo, pois HMAC criptografa o texto.',
                'Prova que Mallory gerou a tag por extensão de comprimento.'
              ],
              correct: 1,
              optionNotes: [
                'Bob também detém K, logo Bob também pode calcular qualquer tag HMAC válida.',
                'Exato! Sem chave assimétrica/assinatura digital, MAC/HMAC não fornece irretratabilidade (não repúdio) perante um juiz.',
                'HMAC não cifra a mensagem.',
                'HMAC bloqueia extensão de comprimento.'
              ],
              explanation: 'Como a chave K é simétrica (compartilhada entre Alice e Bob), o próprio Bob poderia ter forjado a mensagem e sua tag HMAC. Assim, HMAC garante integridade e autenticação entre as partes, mas não irretratabilidade.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-m7-1', front: 'Por que toda função de hash H:{0,1}* → {0,1}ⁿ possui colisões e não é injetora?', back: 'Pelo Princípio da Casa dos Pombos: o domínio {0,1}* é infinito, mas o contradomínio {0,1}ⁿ tem apenas 2ⁿ elementos finitos.' },
        { id: 'fc-m7-2', front: 'Compare o custo genérico de Pré-imagem (média) vs. Colisão em um hash de n bits.', back: 'Pré-imagem: média 2^(n−1) testes (pior 2ⁿ). Colisão: ≈ 2^(n/2) mensagens pelo Paradoxo do Aniversário.' },
        { id: 'fc-m7-3', front: 'Para garantir s = 80 bits de segurança contra colisão, quantos bits deve ter o resumo?', back: 'n = 2s = 160 bits (já que o ataque de colisão custa 2^(n/2)).' },
        { id: 'fc-m7-4', front: 'Como o HMAC evita o ataque de extensão de comprimento que quebra H(K || M)?', back: 'HMAC(K,M) = H(K₂ || H(K₁ || M)). O hash externo esconde o último estado interno do hash interno.' },
        { id: 'fc-m7-5', front: 'O que o HMAC NÃO garante?', back: '1) Não garante confidencialidade/sigilo (mensagem vai legível); 2) Não garante irretratabilidade perante um juiz (Alice e Bob compartilham a mesma chave).' },
        { id: 'fc-m7-6', front: 'No preenchimento (padding) do SHA-256, o que vai após os ℓ bits da mensagem?', back: 'Um bit 1, seguido de k zeros e 64 bits com o comprimento ℓ, de modo que ℓ + 1 + k + 64 seja múltiplo de 512.' }
      ],
      questions: [
        {
          id: 'q-mat-7-1',
          prompt: 'Em um hash de brinquedo H(palavra) = (soma das letras A=0..Z=25) mod 10, sorteando uma única letra uniforme de A a Z, qual é a probabilidade de H(letra) = 8?',
          options: [
            '1/10 (10%), porque existem 10 restos possíveis.',
            '3/26, porque 8, 18 e 28 estão entre 0 e 25.',
            '2/26 = 1/13, porque apenas I (8) e S (18) têm resto 8 módulo 10 em {0..25}.',
            '1/26, porque só a letra I tem valor 8.'
          ],
          correct: 2,
          optionNotes: [
            'Os restos não são equiprováveis porque 26 não é múltiplo de 10!',
            '28 passa de 25 (Z=25)! 3/26 vale apenas para restos 0 a 5.',
            'Exato! Em {0..25}, só 8 (I) e 18 (S) deixam resto 8 por 10 → 2/26 = 1/13.',
            'Esqueceu do S=18 (18 mod 10 = 8).'
          ],
          explanation: 'De 0 a 25, restos 0..5 ocorrem 3 vezes (3/26) e restos 6..9 ocorrem 2 vezes (2/26 = 1/13).'
        },
        {
          id: 'q-mat-7-2',
          prompt: 'Considerando a cadeia de brinquedo f(h, m) = (3h + m) mod 10 com IV = 0 e HMAC de brinquedo com K₁ = 4 e K₂ = 6 (A4 dos slides), qual é o valor de HMAC(K, 25)?',
          options: [
            '7',
            '5',
            '3',
            '2'
          ],
          correct: 1,
          optionNotes: [
            '7 é apenas o resultado do hash interno H(425), faltou aplicar o hash externo com K₂=6!',
            'Correto! H(425): 0→4→(12+2)=4→(12+5)=7. Externo H(67): 0→6→(18+7)=25 ≡ 5 (mod 10).',
            'Erro de aritmética na transição.',
            '2 seria se não usasse K₁ nem K₂.'
          ],
          explanation: 'Interno H(425): h₁=4, h₂=(3·4+2)%10=4, h₃=(3·4+5)%10=7. Externo H(67): h₁=6, h₂=(3·6+7)%10=25%10=5.'
        }
      ]
    },

    // =========================================================================
    // SEMANA 9: Cifras de Bloco - Feistel, DES e AES
    // =========================================================================
    {
      id: 'mat-s09-simetrica',
      week: 'Semana 9',
      title: 'Cifras de Bloco: Cifra de Feistel, DES e AES (SPN)',
      summary: 'Cifra de fluxo vs. bloco, (2ⁿ)! bijeções, cifra ideal n·2ⁿ bits, Feistel (bijetora para qualquer F!), cifra de produto (difusão/confusão/avalanche), DES (56b) vs. AES (SPN).',
      estimatedMinutes: 35,
      labId: 'crypto-feistel',
      materials: [
        { type: 'pdf', title: 'Slides S09 — Cifras de Bloco: Feistel, DES e AES', path: 'Matemática - Mundim/S09-cripto-simetrica/CC08-S09-cripto-simetrica.pdf' }
      ],
      sections: [
        {
          id: 'bloco-ideal-feistel',
          title: '1. Cifra de Bloco Ideal e a Genialidade da Rodada de Feistel',
          blocks: [
            {
              type: 'text',
              html: `<p>Enquanto o <strong>Hash</strong> reduz 1 GB a 256 bits sem chave e sem volta (integridade), a <strong>Cifra Simétrica</strong> transforma 1 GB em 1 GB cifrado com a <strong>mesma chave secreta K</strong> para encriptar e decriptar (sigilo). Em <strong>cifras de fluxo</strong>, faz-se <code>cᵢ = pᵢ ⊕ kᵢ</code> bit/byte a bit/byte (<code>(a ⊕ b) ⊕ b = a</code>).</p>
              <p>Em uma <strong>cifra de bloco</strong> de <code>n</code> bits, existem <code>2ⁿ</code> blocos possíveis e <strong><code>(2ⁿ)!</code> mapeamentos reversíveis (bijeções)</strong>. Numa <em>cifra de bloco ideal</em>, especificar qualquer bijeção custaria uma tabela de <strong><code>n · 2ⁿ</code> bits</strong> (para <code>n=64</code>, seriam <code>2⁷⁰</code> bits ≈ 150 milhões de discos de 1 TB!). Por isso usamos chaves curtas (ex.: 128 bits) que selecionam um subconjunto de <code>2<sup>k</sup></code> bijeções boas.</p>`
            },
            {
              type: 'callout',
              variant: 'formula',
              title: 'Rodada de Feistel — Bijetora MESMO que F NÃO tenha inversa!',
              html: `<div class="math-block">Lᵢ = Rᵢ₋₁ &nbsp;&nbsp;|&nbsp;&nbsp; Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ)</div>
              <p><strong>Proposição central (MEMORIZE):</strong> para <em>qualquer</em> função <code>F</code> (inclusive funções cheias de colisões como <code>R AND K</code>!) e qualquer subchave <code>Kᵢ</code>, a rodada de Feistel é sempre <strong>bijetora</strong>. Por quê? Porque na decriptação <strong>nunca invertemos <code>F</code></strong>: como <code>Lᵢ = Rᵢ₋₁</code> manteve a metade direita intacta, calculamos <code>F</code> <em>para a frente</em> de novo e aplicamos XOR: <code>(L ⊕ F) ⊕ F = L</code>!</p>
              <p>Com múltiplas rodadas e uma troca extra das metades no final, o <strong>mesmo circuito/algoritmo</strong> encripta e decripta, apenas invertendo a ordem das subchaves (<code>Kₙ ... K₁</code>).</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-mat-9-1',
              prompt: 'Para um bloco de n = 8 bits, quantos mapeamentos reversíveis existem no total e qual o tamanho da chave de uma cifra de bloco IDEAL?',
              options: [
                '2⁸ = 256 mapeamentos e chave de 64 bits.',
                '8! = 40.320 mapeamentos e chave de 256 bits.',
                '256! mapeamentos e chave de 8 × 2⁸ = 2.048 bits.',
                '256² mapeamentos e chave de 8 bits.'
              ],
              correct: 2,
              optionNotes: [
                '2⁸ é o número de blocos possíveis (entradas), não de bijeções nem o tamanho da tabela.',
                '8! seria para 8 blocos (n = 3 bits), não n = 8 bits.',
                'Correto! Há 2ⁿ = 256 blocos → (2ⁿ)! = 256! bijeções; a tabela inteira ocupa n·2ⁿ = 8·256 = 2.048 bits.',
                'Não corresponde à fórmula da cifra de bloco ideal.'
              ],
              explanation: 'Em blocos de n bits existem 2ⁿ blocos distintos, logo (2ⁿ)! permutações possíveis, e armazenar a tabela de saída completa exige n·2ⁿ bits.'
            }
          ]
        },
        {
          id: 'produto-des-aes',
          title: '2. Cifra de Produto (Shannon), DES vs. AES (SPN)',
          blocks: [
            {
              type: 'text',
              html: `<p>Uma única rodada de Feistel deixa metade do bloco intacta. Aplicando o princípio da <strong>cifra de produto (Shannon, 1949)</strong> — como abrir e dobrar a massa várias vezes — empilham-se rodadas com subchaves vindas de um gerador para alcançar <strong>confusão</strong> (relação complexa chave ↔ cifrado), <strong>difusão</strong> (1 bit do claro afeta muitos do cifrado) e <strong>efeito avalanche</strong> (mudar 1 bit vira ~metade dos bits de saída).</p>`
            },
            {
              type: 'table',
              headers: ['Característica', 'DES (1977)', 'AES / Rijndael (2001)'],
              rows: [
                ['<strong>Tamanho do bloco</strong>', '<strong>64 bits</strong>', '<strong>128 bits</strong> (matriz de estado 4×4 bytes)'],
                ['<strong>Tamanho da chave</strong>', '64 bits com 8 de paridade ímpar descartados pela PC-1 → <strong>56 bits efetivos</strong>', '<strong>128, 192 ou 256 bits</strong>'],
                ['<strong>Rodadas</strong>', '<strong>16 rodadas</strong> (menos que 16 cai na criptoanálise diferencial)', '<strong>10, 12 ou 14 rodadas</strong> (conforme chave)'],
                ['<strong>Estrutura</strong>', '<strong>Cifra de Feistel</strong> (8 S-boxes em F)', '<strong>Rede de Substituição-Permutação — SPN</strong> (NÃO é Feistel!)'],
                ['<strong>Decriptação</strong>', '<strong>Mesmo algoritmo/circuito</strong>, subchaves na ordem contrária.', '<strong>Estágios inversos</strong> na ordem contrária e subchaves invertidas!']
              ]
            },
            {
              type: 'callout',
              variant: 'trap',
              title: 'Armadilha da Avaliação de Saída (Slide 41)',
              html: `<p>Um colega afirma: <em>"O AES decripta usando exatamente os mesmos estágios da encriptação, apenas invertendo a ordem das subchaves, igual ao DES."</em> <strong>ERRADO!</strong> O DES faz isso porque é uma cifra de Feistel; já o AES é uma <strong>rede SPN</strong> (substitui bytes, permuta bytes, mistura colunas, AddRoundKey), então na decriptação precisa aplicar os <strong>estágios inversos</strong> na ordem contrária!</p>`
            },
            {
              type: 'checkpoint',
              id: 'cp-mat-9-2',
              prompt: 'Por que a chave do DES costuma ser escrita como 64 bits (8 bytes), mas oferece apenas 56 bits efetivos de segurança contra busca exaustiva (quebrada pela EFF em 56 h em 1998)?',
              options: [
                'Porque os últimos 8 bits são sempre zeros fixos da permutação IP.',
                'Porque em cada um dos 8 bytes, o 8.º bit (bits 8, 16, ..., 64) é um bit de paridade ímpar descartado pela tabela PC-1.',
                'Porque metade do bloco L|R não usa chave.',
                'Porque o AES substituiu a PC-1 por S-boxes de 7 bits.'
              ],
              correct: 1,
              optionNotes: [
                'Não são zeros fixos em IP.',
                'Exato! Os 8 bits de paridade (1 por byte) não carregam segredo independente e são descartados pela PC-1, restando 56 bits (2⁵⁶ chaves).',
                'Todas as 16 rodadas usam subchaves de 48 bits derivadas dos 56 bits.',
                'PC-1 pertence ao DES, não ao AES.'
              ],
              explanation: 'No DES, a tabela Permuted Choice 1 (PC-1) descarta os bits 8, 16, 24, 32, 40, 48, 56 e 64 (bits de paridade ímpar), reduzindo a entropia efetiva de 64 para 56 bits.'
            }
          ]
        }
      ],
      flashcards: [
        { id: 'fc-m9-1', front: 'Por que uma rodada de Feistel é reversível mesmo se a função F(R, K) tiver colisões (ex.: R AND K)?', back: 'Porque Lᵢ = Rᵢ₋₁ preserva R intacto; na volta, nunca invertemos F — calculamos F novamente para a frente e removemos a máscara por XOR: (L ⊕ F) ⊕ F = L.' },
        { id: 'fc-m9-2', front: 'Compare a estrutura e o tamanho de bloco/chave do DES e do AES.', back: 'DES: bloco 64b, chave 56b efetivos, 16 rodadas, estrutura Feistel. AES: bloco 128b (4×4 bytes), chave 128/192/256b, 10/12/14 rodadas, estrutura SPN.' },
        { id: 'fc-m9-3', front: 'O que diferencia a decriptação do AES da do DES?', back: 'DES (Feistel) usa exatamente o mesmo circuito/função F só invertendo subchaves. AES (SPN) usa os ESTÁGIOS INVERSOS em ordem contrária, além das subchaves invertidas.' },
        { id: 'fc-m9-4', front: 'Qual a diferença entre Difusão e Confusão (Shannon)?', back: 'Difusão espalha a influência de 1 bit do texto claro por muitos bits do texto cifrado. Confusão torna complexa a relação entre a chave e o texto cifrado.' }
      ],
      questions: [
        {
          id: 'q-mat-9-1',
          prompt: 'Executando 1 rodada de Feistel com L₀ = 0110, R₀ = 1011, K₁ = 1110 e F(R, K) = R AND K (exemplo da aula), qual é o par de saída (L₁, R₁)?',
          options: [
            'L₁ = 1010, R₁ = 1011',
            'L₁ = 1011, R₁ = 1100',
            'L₁ = 0110, R₁ = 1100',
            'L₁ = 1011, R₁ = 1010'
          ],
          correct: 1,
          optionNotes: [
            'Confundiu L₁ com F.',
            'Exato! F(1011, 1110) = 1011 AND 1110 = 1010. Então L₁ = R₀ = 1011, e R₁ = L₀ ⊕ F = 0110 ⊕ 1010 = 1100.',
            'Esqueceu que L₁ recebe R₀.',
            'Esqueceu de fazer o XOR com L₀.'
          ],
          explanation: 'F = 1011 AND 1110 = 1010. Pela fórmula de Feistel: L₁ = R₀ = 1011 e R₁ = L₀ ⊕ F = 0110 ⊕ 1010 = 1100.'
        }
      ]
    }
  ]
};
