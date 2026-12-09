// Curadoria de Autoestudos Extras (YouTube, Artigos, Normas e Livros) para as 7 materias

export const EXTRA_STUDIES = [
  // COMPUTAÇÃO
  {
    id: 'ext-comp-1',
    subjectId: 'computacao',
    kind: 'YouTube',
    title: 'UNIVESP — Organização de Computadores & Sistemas Operacionais (Playlists)',
    source: 'YouTube · UNIVESP',
    description: 'Aulas universitárias em português cobrindo memória cache (L1/L2/L3), pipeline, processos, threads, semáforos e deadlocks.',
    url: 'https://www.youtube.com/results?search_query=UNIVESP+sistemas+operacionais+arquitetura+computadores+pipeline+cache'
  },
  {
    id: 'ext-comp-2',
    subjectId: 'computacao',
    kind: 'YouTube',
    title: 'DesCOMPlica, Oliba! — Memória Cache (LRU/FIFO) & Pipeline MIPS/RISC-V',
    source: 'YouTube · DesCOMPlica, Oliba!',
    description: 'Explicações visuais em português sobre mapeamento de cache, write-back, estágios do pipeline e forwarding.',
    url: 'https://www.youtube.com/results?search_query=DesCOMPlica+Oliba+memoria+cache+pipeline'
  },
  {
    id: 'ext-comp-3',
    subjectId: 'computacao',
    kind: 'Livro / Curso',
    title: 'OSTEP — Operating Systems: Three Easy Pieces (Virtualização e Concorrência)',
    source: 'Remzi & Andrea Arpaci-Dusseau (Gratuito Online)',
    description: 'Referência didática nº 1 de SO: processos, escalonamento (FIFO/SJF/RR), locks, semáforos, deadlock, paginação e substituição.',
    url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/'
  },
  {
    id: 'ext-comp-4',
    subjectId: 'computacao',
    kind: 'Documentação',
    title: 'OpenTitan — Arquitetura Earl Grey & Núcleo Ibex (RISC-V)',
    source: 'lowRISC / OpenTitan Docs',
    description: 'Explore o chip real citado na Aula S02 (Ibex, barramento TL-UL, ROM/SRAM/OTP, AES, HMAC e lockstep).',
    url: 'https://opentitan.org/book/hw/top_earlgrey/'
  },
  {
    id: 'ext-comp-5',
    subjectId: 'computacao',
    kind: 'Livro / Curso',
    title: 'MIT xv6 — A Simple, Unix-like Teaching Operating System',
    source: 'MIT PDOS',
    description: 'Sistema operacional educacional citado em S03–S05 (tabela de páginas RISC-V 3 níveis, task switch e spinlocks).',
    url: 'https://pdos.csail.mit.edu/6.828/2024/xv6.html'
  },

  // PROGRAMAÇÃO (COMPILADORES)
  {
    id: 'ext-prog-1',
    subjectId: 'programacao',
    kind: 'YouTube',
    title: 'Prof. Lucas M. Schnorr (UFRGS) — Playlist Compiladores',
    source: 'YouTube · UFRGS',
    description: 'Vídeos diretos em português de AFD/AFND, construção de Thompson, GLCs, árvore de derivação e análise sintática.',
    url: 'https://www.youtube.com/results?search_query=Lucas+Schnorr+Compiladores+UFRGS'
  },
  {
    id: 'ext-prog-2',
    subjectId: 'programacao',
    kind: 'YouTube',
    title: 'Prof. Filipe Braida & UNIVESP — Linguagens Formais, Léxico e Sintático',
    source: 'YouTube · PT-BR',
    description: 'Ponte clara entre autômatos/expressões regulares e analisadores léxicos e sintáticos descendentes.',
    url: 'https://www.youtube.com/results?search_query=Filipe+Braida+analise+lexica+sintatica+compiladores'
  },
  {
    id: 'ext-prog-3',
    subjectId: 'programacao',
    kind: 'Livro / Curso',
    title: 'Crafting Interpreters — Robert Nystrom (Scanning, Parsing, AST e Semântica)',
    source: 'CraftingInterpreters.com (Gratuito Online)',
    description: 'Um dos melhores textos práticos sobre Token, Recursive Descent Parsing, representação de AST e resolução de escopo/tabela de símbolos.',
    url: 'https://craftinginterpreters.com/contents.html'
  },
  {
    id: 'ext-prog-4',
    subjectId: 'programacao',
    kind: 'Documentação',
    title: 'JFLAP — Ferramenta Oficial para Simular AFD, AFN, AP e GLCs',
    source: 'Duke University / JFLAP',
    description: 'Software usado nas práticas de Linguagens Formais do curso (lembre-se de configurar Epsilon e Single Character Input em AP!).',
    url: 'https://www.jflap.org/'
  },

  // MATEMÁTICA (CRIPTOGRAFIA)
  {
    id: 'ext-mat-1',
    subjectId: 'matematica',
    kind: 'YouTube',
    title: 'Aritmética Modular, Cifra Afim, SHA-256, HMAC, Feistel e AES',
    source: 'YouTube · Bóson Treinamentos / UNIVESP',
    description: 'Videoaulas em português revisando congruência modular, Euclides, funções de hash, rede de Feistel e AES.',
    url: 'https://www.youtube.com/results?search_query=criptografia+aritmetica+modular+hash+hmac+feistel+aes+portugues'
  },
  {
    id: 'ext-mat-2',
    subjectId: 'matematica',
    kind: 'YouTube',
    title: '3Blue1Brown — How Secure is 256 Bit Security? (Intuição Visual de Hash)',
    source: 'YouTube · 3Blue1Brown (legendado)',
    description: 'Visualização excelente sobre escala de 2²⁵⁶ vs. espaço de busca e segurança computacional.',
    url: 'https://www.youtube.com/results?search_query=3Blue1Brown+How+secure+is+256+bit+security'
  },
  {
    id: 'ext-mat-3',
    subjectId: 'matematica',
    kind: 'Artigo / Norma',
    title: 'RFC 2104 — HMAC: Keyed-Hashing for Message Authentication (Krawczyk et al., 1997)',
    source: 'IETF RFC Editor',
    description: 'Especificação original do HMAC citada na Semana 7 (duas passadas com ipad e opad bloqueando extensão de comprimento).',
    url: 'https://datatracker.ietf.org/doc/html/rfc2104'
  },
  {
    id: 'ext-mat-4',
    subjectId: 'matematica',
    kind: 'Artigo / Norma',
    title: 'NIST FIPS 197 — Especificação Oficial do AES (Rijndael)',
    source: 'NIST CSRC',
    description: 'Documento padrão do AES (matriz de estado 4×4 bytes, 10/12/14 rodadas SPN, SubBytes, ShiftRows, MixColumns, AddRoundKey).',
    url: 'https://csrc.nist.gov/pubs/fips/197/final'
  },

  // EMBARCADOS
  {
    id: 'ext-emb-1',
    subjectId: 'embarcados',
    kind: 'Documentação',
    title: 'MDN Web Docs — Web Serial API & Streams API (TransformStream)',
    source: 'MDN Web Docs',
    description: 'Documentação oficial dos métodos requestPort(), readable, TextDecoderStream e TransformStream usados em app.js e monitor-serial-v2.',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API'
  },
  {
    id: 'ext-emb-2',
    subjectId: 'embarcados',
    kind: 'Documentação',
    title: 'Arduino Docs — Blink Without Delay (millis) & Debounce',
    source: 'Arduino Documentation',
    description: 'Guias oficiais de temporização não bloqueante com millis() e filtragem de bounce em botões INPUT_PULLUP.',
    url: 'https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/'
  },
  {
    id: 'ext-emb-3',
    subjectId: 'embarcados',
    kind: 'YouTube',
    title: 'Comunicação Serial UART, millis() sem delay() e Debounce no Arduino',
    source: 'YouTube · Tutoriais Arduino PT-BR',
    description: 'Demonstrações práticas de superloop cooperativo e leitura serial não bloqueante em Arduino Nano/Uno.',
    url: 'https://www.youtube.com/results?search_query=arduino+millis+nao+bloqueante+debounce+comunicacao+serial'
  },

  // DESIGN
  {
    id: 'ext-des-1',
    subjectId: 'design',
    kind: 'Artigo / Norma',
    title: 'W3C WCAG 2.2 — Web Content Accessibility Guidelines (Princípios POUR)',
    source: 'W3C Recommendation',
    description: 'Especificação oficial com os 4 princípios, 13 diretrizes e 86 critérios de sucesso (níveis A, AA 4.5:1 e AAA 7:1).',
    url: 'https://www.w3.org/TR/WCAG22/'
  },
  {
    id: 'ext-des-2',
    subjectId: 'design',
    kind: 'Artigo / Norma',
    title: 'Nielsen Norman Group — Why You Only Need to Test with 5 Users',
    source: 'NN/g',
    description: 'Artigo clássico de Jakob Nielsen fundamentando a regra dos 3–5 participantes em testes qualitativos formativos.',
    url: 'https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/'
  },
  {
    id: 'ext-des-3',
    subjectId: 'design',
    kind: 'Artigo / Norma',
    title: 'ABNT NBR 17225 / Lei Brasileira de Inclusão (Lei 13.146/2015)',
    source: 'Planalto · LBI',
    description: 'Texto integral da LBI (arts. 2º, 3º, 4º e 63) definindo deficiência, TA, desenho universal, adaptação razoável e acessibilidade web.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm'
  },
  {
    id: 'ext-des-4',
    subjectId: 'design',
    kind: 'YouTube',
    title: 'Lei de Fitts, Princípios POUR (WCAG) e Moderação de Testes de Usabilidade',
    source: 'YouTube · UX & Acessibilidade',
    description: 'Vídeos explicando Fitts’s Law em interfaces físicas/digitais e técnicas neutras de moderação (Eco, Bumerangue, Columbo).',
    url: 'https://www.youtube.com/results?search_query=lei+de+fitts+wcag+pour+teste+de+usabilidade+moderado'
  },

  // NEGÓCIOS
  {
    id: 'ext-neg-1',
    subjectId: 'negocios',
    kind: 'Artigo / Norma',
    title: 'Mapa das Organizações da Sociedade Civil (Ipea)',
    source: 'Ipea · Gov.br',
    description: 'Base oficial citada na Aula 1 com números do Terceiro Setor no Brasil (OSCs ativas, empregos, PIB e repasses federais).',
    url: 'https://mapaosc.ipea.gov.br/'
  },
  {
    id: 'ext-neg-2',
    subjectId: 'negocios',
    kind: 'Artigo / Norma',
    title: 'Decreto 10.645/2021 — Plano Nacional de Tecnologia Assistiva (PNTA)',
    source: 'Planalto · MCTI',
    description: 'Regulamenta os 5 eixos do PNTA (P&D, Capacitação, Cadeia Produtiva, Regulação e Acesso) e diferencia DU, TA e Adaptação Razoável.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/decreto/d10645.htm'
  },
  {
    id: 'ext-neg-3',
    subjectId: 'negocios',
    kind: 'Artigo / Norma',
    title: 'Yunus Social Business & Negócios de Impacto (Tipo I e Tipo II)',
    source: 'Yunus Social Business',
    description: 'Conheça os casos reais (Grameen Danone, Grameen Bank) e o ciclo Acelera-Empresta-Recicla de financiamento social.',
    url: 'https://www.yunussb.com/'
  },
  {
    id: 'ext-neg-4',
    subjectId: 'negocios',
    kind: 'YouTube',
    title: 'Destruição Criativa (Schumpeter), Curva de Rogers & Abismo de Moore',
    source: 'YouTube · Inovação & Estratégia',
    description: 'Explicações sobre ciclos econômicos, os 5 atributos de Rogers e como cruzar o Abismo entregando o produto inteiro.',
    url: 'https://www.youtube.com/results?search_query=destruicao+criativa+schumpeter+curva+de+rogers+abismo+de+moore'
  },

  // LIDERANÇA
  {
    id: 'ext-lid-1',
    subjectId: 'lideranca',
    kind: 'YouTube',
    title: 'Ciência Todo Dia — O Erro que Explodiu um Ônibus Espacial (Challenger 1986)',
    source: 'YouTube · Ciência Todo Dia (citado na bibliografia do slide!)',
    description: 'Vídeo referenciado diretamente na Aula 1 do Prof. Marcelo sobre os O-rings e as pressões institucionais da NASA/Thiokol.',
    url: 'https://www.youtube.com/watch?v=NRM6MDdeHIk'
  },
  {
    id: 'ext-lid-2',
    subjectId: 'lideranca',
    kind: 'Artigo / Norma',
    title: 'Lindred Greer — Four Keys to a Healthy Workplace Hierarchy',
    source: 'Greater Good Science Center · UC Berkeley',
    description: 'Artigo base da Aula 1 apresentando os 4 pilares da hierarquia saudável (especialização, domínios, pirâmide e distância de poder).',
    url: 'https://greatergood.berkeley.edu/article/item/four_keys_to_a_healthy_workplace_hierarchy'
  },
  {
    id: 'ext-lid-3',
    subjectId: 'lideranca',
    kind: 'YouTube',
    title: 'Os 5 Desafios das Equipes (Patrick Lencioni) — Resumo e Práticas',
    source: 'YouTube · Liderança & Team Building',
    description: 'Análise das 5 disfunções (Confiança, Conflito, Comprometimento, Responsabilidade, Resultados) aplicadas a times ágeis.',
    url: 'https://www.youtube.com/results?search_query=5+desafios+das+equipes+patrick+lencioni+resumo'
  }
];

export function getExtrasBySubject(subjectId) {
  return EXTRA_STUDIES.filter(e => e.subjectId === subjectId);
}
