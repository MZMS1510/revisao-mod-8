// Banco expandido de questoes ENADE (5 alternativas A-E): Matematica - Criptografia (25)

export const BANCO_MATEMATICA = [
  {
    id: 'bq-mat-01',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'No modelo de canal inseguro com Alice, Bob, Eve e Mallory, assinale a correspondência correta entre personagens, tipos de ataque e os 4 serviços de segurança X.800:',
    options: [
      'Eve realiza ataque ativo alterando mensagens; Confidencialidade garante que a mensagem não foi modificada.',
      'Eve apenas escuta (ataque passivo contra Confidencialidade); Mallory modifica mensagens (ataque ativo contra Integridade e Autenticação); Irretratabilidade impede o autor de negar o envio.',
      'Mallory apenas escuta em segredo sem tocar nos dados.',
      'Autenticação é sinônimo de Confidencialidade.',
      'O Princípio de Kerckhoffs afirma que o algoritmo deve ser mantido secreto junto com a chave.'
    ],
    correct: 1,
    optionNotes: [
      'Eve é passiva; não alterar é Integridade.',
      'Exato! Definições precisas da Semana 6 (Stallings / X.800).',
      'Mallory = malicious (ataque ativo).',
      'Autenticação verifica origem; confidencialidade protege leitura.',
      'Kerckhoffs (1883) afirma que o algoritmo pode ser público; só a chave é secreta.'
    ],
    explanation: 'Eve = escuta passiva (sigilo). Mallory = modificação ativa (integridade/autenticação). Irretratabilidade impede o repúdio do autor.'
  },
  {
    id: 'bq-mat-02',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Pelo algoritmo da divisão <code>a = q·n + r</code> com <code>0 ≤ r &lt; n</code>, quais são os valores de <code>(-23) mod 7</code> e <code>(9h − 30h) mod 12</code> (atividade do relógio dos slides S06)?',
    options: [
      '-2 e -9',
      '5 e 3 (3 horas)',
      '2 e 9',
      '5 e 9',
      '1 e 3'
    ],
    correct: 1,
    optionNotes: [
      'Resto na divisão euclidiana NUNCA é negativo!',
      'Exato! -23 = (-4)·7 + 5 ⇒ resto 5; 9 - 30 = -21 = (-2)·12 + 3 ⇒ 3h!',
      '23 mod 7 seria 2, mas para -23 é 7 - 2 = 5.',
      '21 mod 12 seria 9, mas -21 mod 12 é 3.',
      'Erro aritmético.'
    ],
    explanation: 'O resto é sempre não-negativo (0 ≤ r < n): −23 = (−4)·7 + 5 e −21 = (−2)·12 + 3.'
  },
  {
    id: 'bq-mat-03',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Na Cifra de César em ℤ₂₆ com chave <code>K = 10</code>, qual chave <code>K\'</code> de <strong>encriptação</strong> produz exatamente a operação de <strong>decriptação</strong> (atividade extra S06), e como o texto cifrado <code>HUUR</code> com <code>K = 3</code> é decifrado?',
    options: [
      'K\' = 10 | HUUR → CASA',
      'K\' = 16 (pois 26 − 10 = 16) | HUUR com K=3 → ERRO',
      'K\' = -10 | HUUR → PAO',
      'K\' = 13 | HUUR → ABCD',
      'Não existe chave de César que desfaça K = 10.'
    ],
    correct: 1,
    optionNotes: [
      'Somar 10 duas vezes soma 20, não volta ao original.',
      'Exato! (M + 10 + 16) mod 26 = M; e H(7)-3=E(4), U(20)-3=R(17), R(17)-3=O(14) ⇒ ERRO!',
      'Chaves em ℤ₂₆ pertencem a {0..25}.',
      '10 + 13 = 23 ≠ 26.',
      'A inversa aditiva de K em ℤ₂₆ é sempre 26 − K.'
    ],
    explanation: 'Em ℤ₂₆, somar 16 desfaz o deslocamento +10 (10+16 = 26 ≡ 0). Para HUUR com K=3: 7−3=4(E), 20−3=17(R), 17−3=14(O) → ERRO.'
  },
  {
    id: 'bq-mat-04',
    format: 'Asserção-Razão',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: `Sobre a Cifra de Substituição Monoalfabética:<br><br>
    <strong>I.</strong> Embora seu espaço de chaves seja gigantesco (26! ≈ 4×10²⁶ chaves, mais do que o número de estrelas estimado e inviável por força bruta), ela continua criptograficamente fraca para textos em português.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> Uma bijeção fixa sobre ℤ₂₆ apenas renomeia cada letra sem alterar sua frequência estatística (Al-Kindi, séc. 9), preservando o padrão dominante de letras como A, E e O.<br><br>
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
      'Exato! Lição central da Parte 2 de S06: "espaço grande é necessário, mas não suficiente".',
      'II explica exatamente como Al-Kindi quebra a monoalfabética sem força bruta.',
      'II é verdadeira.',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'A cifra monoalfabética resiste à força bruta (26!), mas cai diante da análise de frequência pois preserva a distribuição estatística das letras.'
  },
  {
    id: 'bq-mat-05',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Quantos e quais elementos de {1, 2, ..., 11} possuem inverso multiplicativo módulo 12 (ou seja, satisfazem <code>mdc(a, 12) = 1</code>)?',
    options: [
      '6 elementos: {1, 3, 5, 7, 9, 11}',
      '4 elementos: {1, 5, 7, 11}',
      '5 elementos: {1, 2, 5, 7, 11}',
      '11 elementos: todos de 1 a 11',
      '2 elementos: {1, 11}'
    ],
    correct: 1,
    optionNotes: [
      '3 e 9 dividem/compartilham fator 3 com 12 (mdc=3)!',
      'Exato! φ(12) = 4: apenas {1, 5, 7, 11} são coprimos com 12 (inclusive cada um é seu próprio inverso mod 12!).',
      '2 compartilha fator 2 com 12.',
      'Números pares e múltiplos de 3 não têm inverso mod 12.',
      '5·5=25≡1 e 7·7=49≡1 (mod 12) também existem!'
    ],
    explanation: '12 = 2²·3, então excluímos pares e múltiplos de 3, restando apenas {1, 5, 7, 11} (4 invertíveis).'
  },
  {
    id: 'bq-mat-06',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Aplicando o Algoritmo de Euclides para <code>mdc(42, 30)</code> e verificando o inverso de <code>8 mod 15</code>, quais resultados você obtém?',
    options: [
      'mdc(42, 30) = 3 | 8⁻¹ mod 15 não existe',
      'mdc(42, 30) = 6 | 8⁻¹ ≡ 2 (mod 15), pois mdc(15, 8) = 1 e 8 · 2 = 16 ≡ 1 (mod 15)',
      'mdc(42, 30) = 12 | 8⁻¹ ≡ 7 (mod 15)',
      'mdc(42, 30) = 6 | 8⁻¹ ≡ 4 (mod 15)',
      'mdc(42, 30) = 1 | 8⁻¹ ≡ 8 (mod 15)'
    ],
    correct: 1,
    optionNotes: [
      '42 = 1·30 + 12; 30 = 2·12 + 6; 12 = 2·6 + 0 ⇒ mdc = 6.',
      'Exato! mdc(42,30)=6 e 8·2 = 16 = 1·15 + 1 ⇒ 8⁻¹ ≡ 2 (mod 15).',
      '12 não divide 30.',
      '8·4 = 32 ≡ 2 ≠ 1 (mod 15).',
      'Ambos pares, logo mdc ≥ 2.'
    ],
    explanation: '(42,30) → (30,12) → (12,6) → (6,0) ⇒ mdc = 6. E 8·2 = 16 ≡ 1 (mod 15).'
  },
  {
    id: 'bq-mat-07',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'A propriedade de redução modular antes de calcular <code>[(a mod n) ⋆ (b mod n)] mod n = (a ⋆ b) mod n</code> vale para quais operações e falha em qual delas?',
    options: [
      'Vale para +, −, × e ÷ igualmente.',
      'Vale para adição (+), subtração (−) e multiplicação (×), mas FALHA na divisão (ex.: (20/4) mod 8 = 5, porém (20 mod 8)/4 = 4/4 = 1 ≠ 5).',
      'Vale apenas para adição (+).',
      'Vale para divisão e falha na multiplicação.',
      'Falha na subtração sempre que a < b.'
    ],
    correct: 1,
    optionNotes: [
      'Falha explicitamente na divisão (Apêndice de S06).',
      'Exato! Exemplo numérico exato do Apêndice de S06.',
      'Também vale para − e ×.',
      'Inverso do verdadeiro.',
      'Na subtração basta usar resto não negativo.'
    ],
    explanation: 'A aritmética modular preserva congruência sob +, − e ×, mas não sob divisão comum (para "dividir", multiplica-se pelo inverso modular quando existe).'
  },
  {
    id: 'bq-mat-08',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Comparando Cifra de Hill, Cifra de Vigenère e One-Time Pad (Apêndice de S06), assinale a alternativa correta:',
    options: [
      'Vigenère não pode ser quebrada nunca porque usa uma palavra-chave.',
      'Hill exige matriz K com mdc(det K, 26) = 1; Vigenère repete a chave (expondo ritmo quebrado por Kasiski, 1863); One-Time Pad usa chave aleatória do tamanho da mensagem uma única vez, alcançando segurança incondicional (Shannon).',
      'One-Time Pad usa a mesma chave curta de 3 letras repetida para economizar memória.',
      'Na Cifra de Hill, letras repetidas como os dois "A" de CASA sempre saem iguais no cifrado.',
      'Segurança incondicional e segurança computacional significam a mesma coisa.'
    ],
    correct: 1,
    optionNotes: [
      'Kasiski (1863) explorou a repetição da chave em Vigenère.',
      'Exato! Cobre todos os três esquemas extras do Apêndice de S06.',
      'Isso seria Vigenère, não One-Time Pad.',
      'Em Hill, os blocos mudam o contexto: em CASA os dois A saem K e M!',
      'Incondicional = impossível mesmo com poder infinito; computacional = inviável pelo custo.'
    ],
    explanation: 'Hill é inversível sse mdc(det K,26)=1; Vigenère repete chave (vulnerável a Kasiski); One-Time Pad tem segurança incondicional se chave for aleatória, ≥ texto e de uso único.'
  },
  {
    id: 'bq-mat-09',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Em relação ao sistema de <strong>Avaliação de Entrada/Saída S07</strong>: um resumo criptográfico tem <strong>n = 512 bits</strong> (SHA-512). Quantos bytes e quantos dígitos hexadecimais ele possui, e quantos arquivos distintos garantem colisão em um resumo de <strong>6 bits</strong>?',
    options: [
      '64 bytes e 128 dígitos hexadecimais | 65 arquivos garantem colisão.',
      '128 bytes e 64 dígitos hexadecimais | 64 arquivos garantem colisão.',
      '64 bytes e 64 dígitos hexadecimais | 7 arquivos garantem colisão.',
      '32 bytes e 128 dígitos hexadecimais | 33 arquivos garantem colisão.',
      '512 bytes e 128 dígitos hexadecimais | 12 arquivos garantem colisão.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! 512/8 = 64 bytes; 512/4 = 128 hex; para 6 bits (2⁶ = 64 resumos), 64 + 1 = 65 arquivos garantem colisão pela Casa dos Pombos.',
      'Trocou bytes por hex e faltou o +1.',
      'Cada dígito hex representa 4 bits (log₂16 = 4).',
      '512/8 = 64 bytes, não 32.',
      '512 bits ≠ 512 bytes.'
    ],
    explanation: 'Bytes = 512/8 = 64; Hex = 512/4 = 128. Para n = 6 bits existem 2⁶ = 64 valores, logo 2⁶ + 1 = 65 arquivos garantem repetição.'
  },
  {
    id: 'bq-mat-10',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'No hash de brinquedo <code>H(palavra) = (soma A=0..Z=25) mod 10</code>, sorteando uma única letra uniforme de A a Z, qual é a probabilidade de o resumo cair entre <strong>6 e 9</strong> (inclusive)?',
    options: [
      '4/10 = 40%',
      '8/26 = 4/13',
      '12/26 = 6/13',
      '4/26 = 2/13',
      '9/26'
    ],
    correct: 1,
    optionNotes: [
      'Erro clássico de supor os 10 restos equiprováveis!',
      'Exato! Restos 6, 7, 8, 9 aparecem 2 vezes cada no conjunto {0..25} → 4 × 2 = 8 letras em 26 (8/26 = 4/13).',
      '12/26 seria para 4 valores entre 0..5 (3×4=12).',
      'Contou 1 letra por resto em vez de 2.',
      '9/26 seria para 3 valores entre 0..5.'
    ],
    explanation: 'Entre 0 e 25, os restos 6, 7, 8 e 9 ocorrem exatamente 2 vezes cada (ex.: 6 e 16; 7 e 17; 8 e 18; 9 e 19), totalizando 8/26 = 4/13.'
  },
  {
    id: 'bq-mat-11',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Se mensagens de exatamente <strong>13 bits</strong> forem mapeadas por uma função de hash ideal para resumos de <strong>8 bits</strong>, quantas mensagens em média correspondem a cada valor de resumo (pré-imagens por resumo)?',
    options: [
      '5 mensagens.',
      '32 (= 2⁵) mensagens.',
      '21 mensagens.',
      '256 (= 2⁸) mensagens.',
      '1 mensagem (é injetora).'
    ],
    correct: 1,
    optionNotes: [
      '13 − 8 = 5 é o expoente, não a quantidade!',
      'Exato! 2^b / 2^n = 2^(b−n) = 2^(13−8) = 2⁵ = 32 mensagens por resumo.',
      '13 + 8 = 21 não tem relação.',
      '2⁸ é o número de resumos possíveis.',
      '2¹³ > 2⁸, logo há muitas colisões.'
    ],
    explanation: 'São 2¹³ mensagens divididas igualmente entre 2⁸ resumos: 2¹³ / 2⁸ = 2⁵ = 32 mensagens por resumo.'
  },
  {
    id: 'bq-mat-12',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Considere o hash XOR simples de 3 blocos de 4 bits. Alice envia <code>1010</code>, <code>0110</code> e <code>1101</code>. Mallory substitui os dois primeiros blocos por <code>1111</code> e <code>0011</code>. Qual terceiro bloco <code>x</code> Mallory deve enviar para manter exatamente o mesmo resumo XOR?',
    options: [
      '0001',
      '1101',
      '1100',
      '1010',
      '0000'
    ],
    correct: 1,
    optionNotes: [
      '1100 ⊕ 0001 resulta em 1101, não 0001.',
      'Exato! h_orig = (1010 ⊕ 0110) ⊕ 1101 = 1100 ⊕ 1101 = 0001. Mallory tem 1111 ⊕ 0011 = 1100; para manter 0001 precisa escolher x = 1100 ⊕ 0001 = 1101!',
      '1100 ⊕ 1100 daria 0000 ≠ 0001!',
      '1100 ⊕ 1010 daria 0110.',
      '1100 ⊕ 0000 daria 1100 ≠ 0001.'
    ],
    explanation: 'h = 1010 ⊕ 0110 ⊕ 1101 = 0001. Como 1111 ⊕ 0011 = 1100, basta escolher x = 1100 ⊕ 0001 = 1101 para manter o mesmo resumo 0001!'
  },
  {
    id: 'bq-mat-13',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Qual a diferença fundamental entre os ataques de <strong>Segunda Pré-Imagem</strong> e de <strong>Colisão</strong>, e quantas vezes mais cara é a busca média de pré-imagem em relação à colisão para um hash de <strong>n = 80 bits</strong>?',
    options: [
      'Na colisão a mensagem M já é fixa; pré-imagem custa 2⁸⁰ vezes mais.',
      'Na segunda pré-imagem a mensagem M está fixa e busca-se M\'≠M com H(M\')=H(M) (média 2⁷⁹); na colisão nada é fixo, buscando qualquer par M≠M\' igual (≈ 2⁴⁰); logo a pré-imagem média custa 2³⁹ (= 2^(n/2 − 1)) vezes mais.',
      'Ambos têm exatamente o mesmo custo 2⁴⁰.',
      'Colisão é sempre mais cara que pré-imagem.',
      'Pré-imagem média custa 2⁴⁰ e colisão custa 2⁸⁰.'
    ],
    correct: 1,
    optionNotes: [
      'Na colisão NADA é fixo (o atacante escolhe livremente ambos os lados do par).',
      'Exato! Questão inspirada diretamente na Superação da Parte 2 de Treino_DesafioMat02!',
      'Pré-imagem = 2^(n-1); Colisão = 2^(n/2).',
      'Colisão é sempre o ataque mais barato.',
      'Valores invertidos.'
    ],
    explanation: 'Para n=80: pré-imagem média = 2⁷⁹ e colisão = 2⁴⁰. A razão é 2⁷⁹ / 2⁴⁰ = 2³⁹ = 2^(n/2 − 1).'
  },
  {
    id: 'bq-mat-14',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Com um resumo curto de <strong>4 bits</strong> (16 valores possíveis), sorteando <strong>3 arquivos</strong> independentemente ao acaso, qual é a chance aproximada de ocorrer pelo menos uma colisão (slide 51 de S07)?',
    options: [
      '100%',
      '3 / 16 ≈ 19%',
      '1 − (16·15·14)/16³ = 1 − 3.360/4.096 ≈ 0,18 (18%)',
      '1 − 1/16 ≈ 94%',
      '0%, porque 3 < 16.'
    ],
    correct: 2,
    optionNotes: [
      '100% só ocorre com 2⁴ + 1 = 17 arquivos.',
      '3/16 = 18,75% é uma aproximação bruta, mas a conta exata do slide 51 usa o produto sem repetição.',
      'Exato! Fórmula e números exatos do slide 51 de S07.',
      '94% seria quase certeza.',
      '3 < 16 não garante ausência de colisão; apenas permite que não haja certeza.'
    ],
    explanation: 'P(sem colisão) = (16/16)·(15/16)·(14/16) = 3360/4096 ≈ 0,82. Logo P(colisão) ≈ 1 − 0,82 = 0,18 (18%).'
  },
  {
    id: 'bq-mat-15',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'No preenchimento (<em>padding</em>) do SHA-256 (blocos de 512 bits, onde entram os <code>ℓ</code> bits da mensagem + 1 bit <code>1</code> + <code>k</code> zeros + 64 bits com <code>ℓ</code>), quantos blocos e quantos zeros <code>k</code> são usados para uma mensagem de <code>ℓ = 500</code> bits (slide 33 de S07)?',
    options: [
      '1 bloco com k = 0 zeros.',
      '2 blocos (pois 500 + 1 + 64 = 565 > 512) com k = 1024 − 565 = 459 zeros.',
      '2 blocos com k = 12 zeros.',
      '1 bloco com k = 11 zeros.',
      '3 blocos com k = 512 zeros.'
    ],
    correct: 1,
    optionNotes: [
      '500 + 1 + 64 = 565 não cabe em 1 bloco de 512!',
      'Exato! Exemplo numérico exato do slide 33 de S07.',
      'Faltaria espaço para os 64 bits do comprimento.',
      'Mesmo erro: esqueceu os 64 bits do tamanho.',
      'Cabe perfeitamente em 2 blocos (1024 bits).'
    ],
    explanation: '500 + 1 + 64 = 565 > 512, exigindo passar para o próximo múltiplo de 512 (1024): k = 1024 − 565 = 459 zeros.'
  },
  {
    id: 'bq-mat-16',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Um banco guarda <code>U = 10.000</code> registros de senhas de 5 dígitos numéricos (<code>D = 10⁵</code> candidatas) em hash simples a 10⁷ cálculos/segundo (Atividade extra de S07). Comparando sem sal vs. com sal único por usuário, quanto tempo leva o atacante para quebrar todos os registros?',
    options: [
      'Sem sal: 100 s | Com sal: 0,01 s.',
      'Sem sal: 0,01 s (10⁵ / 10⁷) | Com sal: 100 s (10⁴ × 10⁵ / 10⁷ = 10⁹ / 10⁷).',
      'Ambos levam 0,01 s porque o sal é público.',
      'Com sal leva o mesmo tempo porque o sal torna cada senha maior.',
      'Sem sal leva 100 anos.'
    ],
    correct: 1,
    optionNotes: [
      'Invertido!',
      'Exato! Mesmo sendo público, o sal obriga o atacante a recalcular a tabela por registro (U · D hashes em vez de D)!',
      'Ser público não impede o fator multiplicativo U × D.',
      'Sal não aumenta o tamanho da senha de um único usuário; seu papel é evitar tabela pré-computada única para U usuários.',
      '10⁵ / 10⁷ = 0,01 s.'
    ],
    explanation: 'Sem sal calcula-se D = 10⁵ hashes uma só vez (0,01 s). Com sal único por usuário, exige U·D = 10⁹ hashes (100 s) — e na prática usa-se ainda bcrypt/Argon2.'
  },
  {
    id: 'bq-mat-17',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Qual membro da família SHA teve seu uso aposentado após descoberta de colisões práticas (ataques desde 2005) e qual membro usa construção de <strong>esponja</strong> em vez da cadeia Merkle-Damgård?',
    options: [
      'Aposentado: SHA-256 | Esponja: SHA-1.',
      'Aposentado: SHA-1 (160 bits) | Esponja: SHA-3 (FIPS 202, 2015).',
      'Aposentado: SHA-512 | Esponja: SHA-256.',
      'Aposentado: HMAC | Esponja: DES.',
      'Nenhum foi aposentado; todos usam Merkle-Damgård.'
    ],
    correct: 1,
    optionNotes: [
      'SHA-256 segue seguro e em uso.',
      'Exato! Tabela da família SHA no slide 50 de S07.',
      'SHA-512 e SHA-256 são SHA-2 (Merkle-Damgård) e estão em uso.',
      'HMAC é MAC, DES é cifra simétrica.',
      'SHA-1 sofreu ataques práticos de colisão.'
    ],
    explanation: 'SHA-1 (160 bits, 40 hex) foi retirado por colisões. SHA-256 e SHA-512 usam Merkle-Damgård. SHA-3 usa construção esponja.'
  },
  {
    id: 'bq-mat-18',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Por que uma mensagem autenticada apenas com SHA-256 em um download público não protege o usuário caso o invasor controle o servidor web inteiro, enquanto o HMAC resolve quando há chave secreta pré-compartilhada?',
    options: [
      'Porque SHA-256 usa chave pública e HMAC usa chave simétrica.',
      'Porque qualquer pessoa (inclusive Mallory) calcula SHA-256 sem chave, podendo trocar arquivo e resumo na página; já o HMAC exige a chave secreta K (que nunca viaja junto com a mensagem) para produzir a tag.',
      'Porque SHA-256 só aceita textos de até 64 bits.',
      'Porque HMAC comprime arquivos de 1 GB em 1 KB.',
      'Porque SHA-256 não é determinístico.'
    ],
    correct: 1,
    optionNotes: [
      'SHA-256 é uma função de hash sem chave.',
      'Exato! Combina o conceito de fonte confiável (S07 Parte 1) com MAC/HMAC (Parte 3 e Treino Parte 3).',
      'Domínio de SHA-256 é {0,1}*.',
      'HMAC gera tag fixa, não comprime para descompactar.',
      'Funções de hash são determinísticas.'
    ],
    explanation: 'Sem chave secreta, quem controla o site pode atualizar arquivo + hash. No HMAC, só quem já tem K gera a tag válida.'
  },
  {
    id: 'bq-mat-19',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Na Cifra de Fluxo (slide 16 de S09), o texto claro é <code>p = 01101011</code> e a sequência de chave é <code>k = 11000101</code>. Qual o texto cifrado <code>c = p ⊕ k</code> e o que se obtém ao aplicar <code>c ⊕ k</code>?',
    options: [
      'c = 10101110 | c ⊕ k = 01101011 (recupera p)',
      'c = 11101111 | c ⊕ k = 11000101',
      'c = 01000001 | c ⊕ k = 10101110',
      'c = 10101110 | c ⊕ k = 10101110',
      'c = 00101110 | c ⊕ k = 01101011'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Bit a bit: 0⊕1=1, 1⊕1=0, 1⊕0=1, 0⊕0=0, 1⊕0=1, 0⊕1=1, 1⊕0=1, 1⊕1=0 → 10101110; e (p⊕k)⊕k = p.',
      'Fez OR em vez de XOR.',
      'Fez AND em vez de XOR.',
      'Aplicar XOR com k de novo volta ao texto claro p.',
      'Erro no primeiro bit (0⊕1=1).'
    ],
    explanation: 'Em XOR, bits diferentes dão 1 e iguais dão 0: 01101011 ⊕ 11000101 = 10101110, e c ⊕ k devolve p.'
  },
  {
    id: 'bq-mat-20',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Por que cifras de bloco reais trabalham com blocos grandes (ex.: 128 bits no AES) e chaves curtas (ex.: 128 bits) em vez de blocos pequenos de 4 bits ou da "cifra de bloco ideal"?',
    options: [
      'Porque blocos de 4 bits exigem chaves maiores que a memória do planeta.',
      'Porque blocos pequenos (como 4 bits = 16 valores) caem facilmente na análise estatística de frequência de blocos, enquanto a cifra ideal para blocos grandes (n=64) exigiria uma tabela impraticável de 64·2⁶⁴ = 2⁷⁰ bits.',
      'Porque blocos de 128 bits permitem encriptar usando apenas 1 rodada sem chave.',
      'Porque a chave curta de 128 bits enumera todas as (2¹²⁸)! bijeções possíveis.',
      'Porque blocos de 128 bits eliminam a necessidade de XOR.'
    ],
    correct: 1,
    optionNotes: [
      'Para n=4 bits a tabela ideal teria apenas 4·16 = 64 bits.',
      'Exato! Síntese precisa da Parte 1 de S09.',
      'Exige múltiplas rodadas (10 no AES-128).',
      'Chave de k bits escolhe 2^k bijeções dentro do universo imenso de (2^n)!.',
      'AddRoundKey no AES e rodadas de Feistel continuam usando XOR.'
    ],
    explanation: 'Blocos grandes impedem análise estatística de padrões; chaves curtas selecionam um subconjunto criptograficamente bom dentre as (2ⁿ)! bijeções sem armazenar tabela exponencial.'
  },
  {
    id: 'bq-mat-21',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Quais são as cinco escolhas de projeto de uma cifra de Feistel listadas no slide 29 de S09, e o que acontece com o DES se tiver menos de 16 rodadas?',
    options: [
      'Tamanho do bloco, tamanho da chave, número de rodadas, geração de subchaves e função F | Com menos de 16 rodadas no DES, a criptoanálise diferencial vence a busca exaustiva.',
      'Apenas tamanho da chave e tipo de S-box | Menos de 16 rodadas deixa o DES mais seguro.',
      'Tipo de hash, salt, padding, IV e porta TCP | Não altera nada.',
      'Tamanho de página, quantum, TLB, MESI e DMA.',
      'Número de S-boxes e matriz 4×4 | O DES vira AES.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Cinco decisões de design exatas do slide 29 + nota sobre criptoanálise diferencial.',
      'Reduzir rodadas enfraquece contra criptoanálise diferencial.',
      'Termos de hash/rede.',
      'Termos de SO/Arquitetura.',
      'DES e AES têm estruturas distintas.'
    ],
    explanation: 'As 5 escolhas de Feistel são: tamanho do bloco, tamanho da chave, nº de rodadas (16 típico; <16 no DES cai para diferencial), geração de subchaves e função F.'
  },
  {
    id: 'bq-mat-22',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Sobre os conceitos de <strong>Confusão</strong>, <strong>Difusão</strong> e <strong>Efeito Avalanche</strong> formulados por Shannon (1949) e exemplificados no DES em S09:',
    options: [
      'Confusão espalha 1 bit do texto claro por todo o cifrado; Difusão é quando a chave é pública.',
      'Difusão faz 1 bit do texto claro afetar muitos bits do cifrado; Confusão torna complexa a relação entre a chave e o texto cifrado; Efeito Avalanche faz trocar 1 bit de entrada alterar cerca de metade (ex.: 32/64) dos bits de saída.',
      'Efeito avalanche significa que trocar 1 bit muda apenas 1 bit na saída.',
      'Uma única rodada de Feistel já garante avalanche completo nas duas metades.',
      'Cifra de produto aplica uma única cifra simples sem subchaves.'
    ],
    correct: 1,
    optionNotes: [
      'Inverteu Difusão e Confusão.',
      'Exato! Definições literais de S09 (incl. exemplo do DES mudando 32 de 64 bits ao trocar 1 bit).',
      'Mudar 1 bit mudando 1 bit seria o oposto (ausência de difusão).',
      'Uma única rodada deixa a metade R intacta em L₁!',
      'Cifra de produto encadeia várias rodadas com subchaves Kᵢ.'
    ],
    explanation: 'Difusão (claro → muitos bits do cifrado), Confusão (relação chave ↔ cifrado complexa) e Avalanche (~50% dos bits invertidos por 1 bit mudado) são alcançados por cifras de produto com múltiplas rodadas.'
  },
  {
    id: 'bq-mat-23',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Na cifra AES (Rijndael), como é organizado um bloco de dados de 128 bits internamente e quantas rodadas são executadas para chaves de 128, 192 e 256 bits?',
    options: [
      'Vetor de 8 bytes | 8, 10 e 12 rodadas.',
      'Matriz de estado 4×4 bytes (16 bytes) | 10, 12 e 14 rodadas respectivamente.',
      'Duas metades L e R de 64 bits | 16 rodadas fixas.',
      'Matriz 8×8 bits | 16, 20 e 24 rodadas.',
      'Bloco de 64 bits em matriz 2×4 | 10, 12 e 14 rodadas.'
    ],
    correct: 1,
    optionNotes: [
      '128 bits = 16 bytes (4×4).',
      'Exato! Tabela exata de S09 (slides 37–38).',
      'Divisão L|R é de Feistel/DES.',
      '8×8 bits = 64 bits.',
      'Bloco do AES é sempre 128 bits.'
    ],
    explanation: 'O AES organiza 128 bits como matriz 4×4 bytes e executa 10 (AES-128), 12 (AES-192) ou 14 (AES-256) rodadas.'
  },
  {
    id: 'bq-mat-24',
    format: 'Análise Técnica',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Qual falha de confidencialidade foi citada na nota de rodapé do slide 42 de S09 sobre encriptar blocos independentemente usando sempre a mesma chave (modo ECB)?',
    options: [
      'Não é possível decriptar blocos maiores que 128 bits.',
      'Blocos iguais de texto claro produzem exatamente os mesmos blocos de texto cifrado, vazando padrões da mensagem original.',
      'Dobra o tamanho do arquivo cifrado.',
      'Exige calcular o Algoritmo de Euclides para cada bloco.',
      'Transforma o AES em cifra de Feistel.'
    ],
    correct: 1,
    optionNotes: [
      'ECB pode decriptar qualquer múltiplo de bloco.',
      'Exato! Citação exata do rodapé de S09 sobre modos de operação (Cap. 6 de Stallings).',
      'O tamanho permanece o mesmo (salvo eventual padding no último bloco).',
      'Euclides não entra no AES.',
      'Não altera a estrutura SPN interna.'
    ],
    explanation: 'Quando cada bloco é cifrado isoladamente com a mesma chave (ECB), blocos claros repetidos produzem blocos cifrados idênticos.'
  },
  {
    id: 'bq-mat-25',
    format: 'Cálculo & Traçado',
    subjectId: 'matematica',
    subjectName: 'Matemática',
    subjectColor: '#10b981',
    prompt: 'Se um algoritmo de busca exaustiva testa <strong>10¹³ chaves por segundo</strong>, qual ordem de grandeza de tempo médio leva para quebrar o DES (56 bits efetivos, média de <code>2⁵⁵ ≈ 3,6 × 10¹⁶</code> testes), e o que ocorre com o tempo ao adicionar apenas <strong>1 bit</strong> à chave?',
    options: [
      '~3.600 segundos (~1 hora) | Adicionar 1 bit à chave DOBRA o tempo de busca exaustiva.',
      '~13 nanossegundos | Adicionar 1 bit aumenta em 1% o tempo.',
      '~6,3 bilhões de anos | Adicionar 1 bit soma apenas 1 segundo.',
      '~56 horas sempre, independentemente do hardware.',
      '~3,6 segundos | Adicionar 1 bit reduz o tempo pela metade.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! (3,6×10¹⁶) / 10¹³ = 3.600 s ≈ 1 hora (slide 36 de S09); e 2^(k+1) = 2 · 2^k dobra o espaço e o tempo (Aba 2 de S09)!',
      '13 ns era a Cifra de César.',
      '6,3 bilhões de anos era a monoalfabética (26!).',
      '56 horas foi o tempo histórico do DES Cracker da EFF em 1998.',
      'Potência de base 2 dobra a cada bit adicionado.'
    ],
    explanation: '2⁵⁵ / 10¹³ ≈ 3.600 s (~1 h). Como o espaço de chaves é 2^k, cada bit extra duplica o número de chaves e o tempo médio de força bruta.'
  }
];
