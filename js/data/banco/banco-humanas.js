// Banco expandido de questoes ENADE (5 alternativas A-E): Design (15) + Negocios (15) + Lideranca (15)

export const BANCO_DESIGN = [
  {
    id: 'bq-des-01',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Sobre os 4 modelos/definições de deficiência da Aula 1 de Design, qual opção associa CORRETAMENTE o modelo e seu autor/marco?',
    options: [
      'Modelo Médico distingue impedimento do corpo e deficiência causada por barreiras (UPIAS, 1976).',
      'Modelo Social (UPIAS 1976 / Oliver) distingue impedimento do corpo da deficiência produzida por barreiras; Modelo Biopsicossocial é a CIF (OMS, 2001); e a LBI (art. 2º) define deficiência em interação com barreiras.',
      'CIF (OMS, 2001) trata deficiência exclusivamente como problema médico a ser curado.',
      'A LBI considera deficiência apenas condições permanentes motoras, excluindo cognitivas.',
      'O espectro Permanente, Temporária e Situacional afirma que barreiras situacionais não exigem acessibilidade.'
    ],
    correct: 1,
    optionNotes: [
      'Quem distingue impedimento de deficiência por barreiras é o Modelo Social (UPIAS/Oliver).',
      'Exato! Reúne fielmente os 4 modelos dos slides da Aula 1.',
      'CIF articula corpo, atividades, participação e fatores ambientais/pessoais (Biopsicossocial).',
      'LBI art. 2º inclui impedimentos físicos, mentais, intelectuais ou sensoriais.',
      'O espectro mostra que projetar para permanentes beneficia temporários e situacionais.'
    ],
    explanation: 'Médico (corpo/normalizar), Social (UPIAS/Oliver — barreiras), Biopsicossocial (CIF/OMS 2001) e LBI art. 2º (impedimento + barreiras).'
  },
  {
    id: 'bq-des-02',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Associe corretamente Acessibilidade, Inclusão e Tecnologia Assistiva às suas perguntas centrais ensinadas na Aula 1:',
    options: [
      'Acessibilidade: "Quem pode participar?" | Inclusão: "O produto pode ser usado?"',
      'Acessibilidade (LBI art. 3º, I): "O produto pode ser usado?" | Inclusão: "Quem pode participar?" | Tecnologia Assistiva (CAT 2006 / LBI art. 3º, III): "O que está entre a pessoa e o ambiente/produto?".',
      'Tecnologia Assistiva: "Funciona para todos sem adaptação?"',
      'Inclusão limita-se exclusivamente a rampas físicas.',
      'Acessibilidade e Tecnologia Assistiva têm exatamente a mesma definição legal.'
    ],
    correct: 1,
    optionNotes: [
      'Perguntas trocadas entre Acessibilidade e Inclusão.',
      'Exato! Definições e perguntas exatas do Bloco 02 da Aula 1.',
      'Essa pergunta pertence ao Desenho Universal.',
      'Inclusão é mais ampla (língua, idade, cultura, renda, etc.).',
      'Cada uma possui inciso próprio na LBI art. 3º.'
    ],
    explanation: 'Acessibilidade pergunta se o produto pode ser usado (ex.: alto contraste); Inclusão pergunta quem participa (ex.: Libras); TA é o mediador (ex.: leitor de tela).'
  },
  {
    id: 'bq-des-03',
    format: 'Estudo de Caso',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Na atividade em sala de POUR da Aula 1, quatro telas são avaliadas: (1) formulário onde placeholders somem ao digitar; (2) loja com contraste baixíssimo no texto; (3) modal que não pode ser fechado pelo teclado; (4) botão "Favoritar" cujo leitor de tela anuncia o mesmo texto antes e depois do clique. A sequência correta das violações POUR é:',
    options: [
      '1-Compreensível | 2-Perceptível | 3-Operável | 4-Robusto',
      '1-Robusto | 2-Operável | 3-Perceptível | 4-Compreensível',
      '1-Perceptível | 2-Compreensível | 3-Robusto | 4-Operável',
      '1-Operável | 2-Perceptível | 3-Compreensível | 4-Robusto',
      'Todas violam apenas o princípio Perceptível.'
    ],
    correct: 0,
    optionNotes: [
      'Perfeito! Placeholder que some deixa usuário sem entender o campo (Compreensível); contraste é Perceptível; teclado é Operável; estado não anunciado à TA é Robusto.',
      'Associações invertidas.',
      'Associações trocadas.',
      'Placeholder que some afeta compreensão/rótulo, não operabilidade.',
      'Cada exemplo testa um dos 4 pilares POUR.'
    ],
    explanation: 'P = Perceptível (contraste/alt); O = Operável (teclado/tempo); U = Compreensível (rótulos/erros); R = Robusto (compatível com TAs e estados).'
  },
  {
    id: 'bq-des-04',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Qual a diferença nos requisitos de contraste de texto na WCAG 2.2 entre os níveis <strong>AA</strong> e <strong>AAA</strong>, e qual critério básico caracteriza o nível <strong>A</strong>?',
    options: [
      'AA exige 7:1; AAA exige 4.5:1; A exige vídeo em Libras.',
      'A (básico): texto alternativo em imagens, navegação por teclado e legendas gravadas | AA (padrão legal): contraste 4.5:1, zoom até 200% e foco visível | AAA (avançado): contraste 7:1, Libras e sem limite de tempo.',
      'AA não exige foco visível de teclado.',
      'AAA é obrigatório para 100% de todo conteúdo pela LBI.',
      'Nível A exige contraste 4.5:1.'
    ],
    correct: 1,
    optionNotes: [
      'Inverteu AA e AAA.',
      'Exato! Critérios exatos dos slides da Aula 1.',
      'Foco visível pertence ao AA.',
      'O padrão legal/contratual adotado é geralmente o AA (AAA nem sempre é aplicável a todo conteúdo).',
      '4.5:1 é critério de Nível AA.'
    ],
    explanation: 'A = mínimo vital (alt, teclado, legendas); AA = padrão legal (4.5:1, zoom 200%, foco); AAA = avançado (7:1, Libras).'
  },
  {
    id: 'bq-des-05',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'No artigo de Wobbrock et al. (2011), por que o <strong>Ability-Based Design (ABD)</strong> critica o foco exclusivo em Tecnologia Assistiva (AT) como add-on externo e o "Design for All"?',
    options: [
      'Porque AT externa coloca o ônus e estigma no usuário (≤60% de adoção contínua) e "Design for All" pergunta "o que TODOS conseguem?", enquanto o ABD pergunta "o que VOCÊ consegue fazer?" (design-for-one).',
      'Porque Wobbrock proíbe qualquer uso de hardware commodity.',
      'Porque o ABD quer normalizar o corpo do paciente via cirurgia.',
      'Porque "Design for All" é idêntico ao ABD.',
      'Porque o ABD rejeita os princípios Adaptation e Transparency.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Citação fiel da Seção 3 do artigo de Wobbrock (TACCESS 2011).',
      'Princípio 7 do ABD justamente encoraja hardware/software commodity!',
      'Isso é Modelo Médico, o oposto do ABD.',
      'Design for All pergunta "what can everyone do?"; ABD pergunta "what can you do?".',
      'Adaptation (3) e Transparency (4) são os dois princípios de Interface do ABD.'
    ],
    explanation: 'ABD evita o estigma/custo de add-ons de TA e a média rígida do Design for All, fazendo o sistema se adaptar dinamicamente às habilidades individuais.'
  },
  {
    id: 'bq-des-06',
    format: 'Estudo de Caso',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Dos 14 sistemas reais citados por Wobbrock (2011), qual par associa CORRETAMENTE o projeto ao mecanismo de adaptação baseado em habilidade?',
    options: [
      'Angle Mouse reduz dinamicamente o ganho C:D na fase corretiva quando aumenta o desvio angular; SUPPLE calibra o perfil motor em bateria curta e gera UI otimizada automaticamente; Slide Rule inspirou o split-tap do iOS VoiceOver.',
      'SUPPLE usa apenas a Lei de Fitts padrão porque Fitts modela perfeitamente tremores espásticos.',
      'Steady Clicks acelera o ponteiro durante o clique para evitar atraso.',
      'WebAnywhere exige instalação de software proprietário caro em cada computador.',
      'OverlapKeys remove teclas físicas do teclado.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Três projetos emblemáticos da Seção 5 do artigo de Wobbrock.',
      'O artigo destaca que a Lei de Fitts nem sempre modela deficiências motoras, por isso SUPPLE usa regressão customizada!',
      'Steady Clicks CONGELA o cursor ao pressionar o botão para evitar deslizes.',
      'WebAnywhere roda no navegador sem instalação.',
      'OverlapKeys é filtro de software (Invisible Keyguard).'
    ],
    explanation: 'Angle Mouse (ganho C:D dinâmico), SUPPLE (UI gerada por modelo próprio quando Fitts falha) e Slide Rule (split-tap no VoiceOver) ilustram o ABD na prática.'
  },
  {
    id: 'bq-des-07',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Em relação aos 7 Princípios do Ability-Based Design (Tabela 1 de Wobbrock), qual dupla representa os princípios de <strong>Interface</strong> (Recomendados) e qual pertence ao nível <strong>Encorajado</strong>?',
    options: [
      'Interface: Ability e Accountability | Encorajado: Performance.',
      'Interface: Adaptation e Transparency | Encorajado: Commodity (7º princípio).',
      'Interface: Context e Commodity | Encorajado: Ability.',
      'Interface: Transparency e Performance | Encorajado: Accountability.',
      'Todos os 7 princípios são igualmente obrigatórios.'
    ],
    correct: 1,
    optionNotes: [
      'Ability e Accountability são Stance (Obrigatórios).',
      'Exato! Stance (Obrigatórios): 1-Ability, 2-Accountability; Interface (Rec.): 3-Adaptation, 4-Transparency; System (Rec.): 5-Performance, 6-Context; System (Encorajado): 7-Commodity.',
      'Context pertence a System.',
      'Accountability é obrigatório.',
      'A Tabela 1 divide explicitamente em Required, Recommended e Encouraged.'
    ],
    explanation: 'Tabela 1 de Wobbrock: Interface = Adaptation + Transparency (Recomendados); System inclui Performance, Context (Recomendados) e Commodity (Encorajado).'
  },
  {
    id: 'bq-des-08',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Na Aula 2 (Prototipação como Método Exploratório), em qual etapa do <strong>Duplo Diamante</strong> se situa a prototipação exploratória e como funciona a técnica <strong>Crazy 8</strong>?',
    options: [
      'Na entrega final (Entregar) | Escrever 8 páginas de código Python.',
      'Na abertura divergente do segundo diamante (Desenvolver / Criar) | Dobrar uma folha em 8 partes e desenhar 1 ideia por minuto durante 8 minutos, apresentando e discutindo ao fim.',
      'No fechamento de Descobrir | Entrevistar 8 terapeutas por 8 horas.',
      'Apenas em testes somativos | Passar 1 folha entre 6 pessoas por 3 minutos.',
      'Na prototipação em madeira | Cortar 8 blocos idênticos.'
    ],
    correct: 1,
    optionNotes: [
      'Foca na fase divergente de Desenvolver.',
      'Exato! Dinâmica Crazy 8 e posicionamento no Duplo Diamante da Aula 2.',
      '6-3-5 é que passa folha entre 6 pessoas (3 ideias, 5 min).',
      'Confundiu com Brainwriting 6-3-5.',
      'Palmtop foi o exemplo de madeira/papel (Princípio 2).'
    ],
    explanation: 'Aula 2 foca na divergência propositiva da fase Desenvolver do Duplo Diamante; Crazy 8 gera 8 esboços em 8 minutos.'
  },
  {
    id: 'bq-des-09',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Qual é o efeito prático de aplicar os princípios de Prototipação Exploratória ("maneira mais rápida de experimentar" e "materiais na velocidade do pensamento") no projeto do dispositivo de rotinas?',
    options: [
      'Aguardar que a placa PCB final chegue da fábrica para só então testar se o botão e o LED fazem sentido para a pessoa.',
      'Montar rapidamente mockups de papelão/LEDs simples/protótipos descartáveis para testar sequência, clareza sensorial e posições antes de investir tempo caro em acabamento final.',
      'Nunca documentar versões anteriores que falharam.',
      'Construir um único protótipo perfeito desde o dia 1.',
      'Substituir testes com usuários por opinião interna.'
    ],
    correct: 1,
    optionNotes: [
      'Viola Princípio 1 e 2.',
      'Exato! Protótipo é instrumento de aprendizagem rápido, e todo erro deve ser documentado (Princípio 3).',
      'Aula 2 enfatiza: "documente sempre para não passar pelo mesmo lugar duas vezes".',
      'Aula 2 prega "1 Problema = N Soluções" e protótipos iniciais toscos e rápidos.',
      'Protótipo serve para testar na prática.'
    ],
    explanation: 'Protótipos iniciais devem ser baratos, rápidos e toscos para aprender rápido e documentar o que funcionou ou quebrou.'
  },
  {
    id: 'bq-des-10',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Na Aula 3 (Fundamentos da Ergonomia), por que a <strong>tampa de remédio à prova de criança</strong> é citada como estudo de caso crítico de biomecânica?',
    options: [
      'Porque crianças adoram girar tampas.',
      'Porque exige força para baixo e giro simultaneamente — barrando crianças, mas também barrando idosos com artrite/menor força e giro que são justamente quem mais precisa do medicamento.',
      'Porque ela viola a Lei de Fitts ao usar LEDs pequenos.',
      'Porque não envolve nenhum padrão de carga biomecânica.',
      'Porque atende ao percentil P5 de força em idosos.'
    ],
    correct: 1,
    optionNotes: [
      'O problema é a exclusão involuntária do usuário principal.',
      'Exato! Caso real da Seção 03 (Biomecânica) da Aula 3.',
      'Não usa LEDs; é problema de força + giro combinados.',
      'Envolve picos de força e torção.',
      'Exclui justamente os extremos com menor força.'
    ],
    explanation: 'Exigir duas ações de força simultâneas exclui o próprio público idoso/debilitado que precisa abrir o frasco.'
  },
  {
    id: 'bq-des-11',
    format: 'Cálculo & Traçado',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Aplicando a Lei de Fitts <code>MT = A + B · log₂(2D / W)</code> (em unidades consistentes!) ao posicionamento de um botão no dispositivo físico, inicialmente em <code>D = 160 mm</code> e largura <code>W = 20 mm</code>. Se dobrarmos a largura para <code>W = 40 mm</code> OU reduzirmos a distância para <code>D = 80 mm</code>, o índice de dificuldade <code>log₂(2D/W)</code> cai de:',
    options: [
      '16 bits para 8 bits.',
      '4 bits (log₂ 16 = 4) para 3 bits (log₂ 8 = 3) em ambos os casos!',
      '3 bits para 1 bit.',
      '8 bits para 4 bits.',
      'Permanece constante em 4 bits.'
    ],
    correct: 1,
    optionNotes: [
      '16 é o argumento (2·160/20 = 16), cujo log₂ é 4 bits!',
      'Exato! Inicial: 2·160/20 = 16 → log₂(16) = 4 bits. Dobrar W (2·160/40 = 8) ou cortar D pela metade (2·80/20 = 8) dá log₂(8) = 3 bits!',
      'Erro de logaritmo.',
      '2·160/20 = 16, log₂(16)=4.',
      'A razão 2D/W muda pela metade.'
    ],
    explanation: 'log₂(2·160/20) = log₂(16) = 4 bits. Tanto dobrar W quanto reduzir D à metade leva 2D/W para 8 → log₂(8) = 3 bits.'
  },
  {
    id: 'bq-des-12',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Sobre a atividade "As suposições do que está na sua mão" (Aula 3) e o alerta sobre erros plausíveis de IA em Ergonomia, assinale a opção correta:',
    options: [
      'A IA sempre acerta medidas antropométricas mesmo sem informar população.',
      'Misturar D em centímetros e W em milímetros em log₂(D/W + 1) faz "a conta fechar e o número mentir"; e citar "polegar = 19 mm" sem população amostrada torna o dado inútil.',
      'Para acomodar 90% da população basta projetar sempre exatamente para o percentil P50.',
      'A única estratégia ergonômica existente é a seleção do usuário.',
      'Na Ergonomia, medir apenas desempenho garante automaticamente bem-estar.'
    ],
    correct: 1,
    optionNotes: [
      'Slide de alerta explícito da Aula 3: dado sem população é dado inútil!',
      'Exato! Reproduz os dois alertas finais da Aula 3 do Prof. Bruno.',
      'Projetar para a média (P50) não acomoda quase ninguém.',
      'Existem 3 estratégias: extremo, faixa ajustável (P5–P95) e seleção.',
      'Desempenho e bem-estar são dois resultados inseparáveis; focar só desempenho oculta fadiga.'
    ],
    explanation: 'Medidas antropométricas exigem população definida, e a Lei de Fitts exige D e W na mesma unidade antes da razão D/W.'
  },
  {
    id: 'bq-des-13',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Na Paisagem de Métodos de Pesquisa UX (Nielsen Norman Group, Aula 4), qual método mede o que o usuário <strong>faz</strong> (comportamento) de forma <strong>qualitativa</strong>, e o que fica <strong>fora do alcance</strong> do teste de usabilidade?',
    options: [
      'Questionário mede o que faz | Teste de usabilidade prova eficácia clínica terapêutica.',
      'Teste de Usabilidade Moderado observa o que a pessoa FAZ (vs. Entrevista/Questionário que medem o que DIZ); além disso, "conseguir usar ≠ valer a pena usar" (valor percebido e eficácia clínica ficam fora do teste).',
      'Analytics é qualitativo e moderado.',
      'Entrevista mede comportamento puro sem opinião.',
      'Teste Somativo serve apenas para gerar ideias no Crazy 8.'
    ],
    correct: 1,
    optionNotes: [
      'Questionário mede o que DIZ (opinião).',
      'Exato! Distinção fundamental do Bloco 02 da Aula 4.',
      'Analytics é quantitativo e não moderado.',
      'Entrevista coleta discurso/opinião declarada.',
      'Somativo mede/compara benchmark; Formativo acha e corrige falhas.'
    ],
    explanation: 'Teste de usabilidade observa comportamento real (o que faz) para encontrar desencontros de uso — não mede se o produto tem valor clínico ou comercial.'
  },
  {
    id: 'bq-des-14',
    format: 'Análise Técnica',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Qual a distribuição de tempo recomendada nos modelos da Aula 4 para uma sessão de <strong>45 minutos</strong> de teste de usabilidade moderado, e o que deve ser feito antes da primeira tarefa?',
    options: [
      '40 min de explicação da interface e 5 min de tarefa.',
      'Abertura e consentimento (5 min, 11%) → Perfil e contexto (7 min, 16%) → Núcleo: 3 tarefas com perguntas (23 min, 51%) → Encerramento/debriefing (10 min, 22%); sempre rodando um piloto prévio e assinando o consentimento antes da 1ª tarefa.',
      'Começar direto na tarefa 1 sem consentimento para não enviesar.',
      'Gastar 35 min em questionário de opinião antes das tarefas.',
      'Não existe piloto em testes qualitativos.'
    ],
    correct: 1,
    optionNotes: [
      'Nunca se explica a interface!',
      'Exato! Percentuais e tempos exatos do Bloco 06 da Aula 4.',
      'Consentimento antes da 1ª tarefa é obrigatório.',
      'Metade da sessão (~51%) deve ser dedicada às tarefas.',
      'Piloto com alguém de fora do grupo é passo 1 antes da sessão.'
    ],
    explanation: 'A sessão de 45 min dedica ~51% (23 min) às 3 tarefas, precedida por piloto, consentimento (5 min) e perfil/contexto (7 min), encerrando com debriefing (10 min).'
  },
  {
    id: 'bq-des-15',
    format: 'Estudo de Caso',
    subjectId: 'design',
    subjectName: 'Design',
    subjectColor: '#ec4899',
    prompt: 'Em uma sessão de teste moderado, o participante para de mexer o mouse e diz baixinho: "Acho que esse botão não faz sentido...". O moderador responde apenas: "Não faz sentido?" em tom neutro de pergunta, e aguarda em silêncio. Qual técnica de moderação foi aplicada e por que o silêncio é usado?',
    options: [
      'Técnica Columbo | Para mostrar que a pessoa errou.',
      'Técnica Eco (repete a última expressão como pergunta neutra) | O silêncio dá espaço para o participante elaborar o raciocínio sem o moderador explicar nem induzir.',
      'Técnica Bumerangue | Para encerrar a tarefa.',
      'Pergunta indutiva | Para provar que o produto é incrível.',
      'Ajuda combinada | Para contabilizar sucesso imediato.'
    ],
    correct: 1,
    optionNotes: [
      'Columbo finge não saber para a pessoa completar; Eco repete a última palavra/expressão como pergunta.',
      'Exato! Técnicas Eco + uso produtivo do silêncio do Bloco 04 da Aula 4.',
      'Bumerangue devolve uma pergunta feita pelo participante ("O que você acha?").',
      'Não há indução.',
      'Repetir a frase em Eco não fornece ajuda/resposta.'
    ],
    explanation: 'Eco repete as últimas palavras do participante em tom de pergunta para estimular verbalização neutra sem induzir respostas.'
  }
];

export const BANCO_NEGOCIOS = [
  {
    id: 'bq-neg-01',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Classifique corretamente os três setores e suas zonas híbridas no contexto do projeto FOFITO/FMUSP — Inteli:',
    options: [
      'FMUSP/SUS pertence ao 2º Setor; Inteli pertence ao 1º Setor.',
      '1º Setor (Estado, meios/fins públicos: FMUSP, CSE Samuel B. Pessoa, SUS); 2º Setor (Mercado, meios/fins privados: fabricantes); 3º Setor ("Privado, porém público": OSCs e o próprio Inteli); Setor 2.5 (negócios de impacto entre Mercado e OSC).',
      '3º Setor usa recursos estatais para distribuir lucro privado.',
      'PPPs e concessões ficam entre 2º e 3º setores exclusivamente.',
      'O Inteli é uma empresa tradicional do 2º Setor listada em bolsa.'
    ],
    correct: 1,
    optionNotes: [
      'FMUSP/SUS = 1º Setor; Inteli = 3º Setor (sem fins lucrativos).',
      'Exato! Mapeamento completo dos slides da Aula 1 de Negócios.',
      '3º Setor usa meios privados para fins públicos sem distribuir lucros.',
      'PPPs ficam na zona Estado + Mercado (1º + 2º).',
      'Inteli é associação/instituição sem fins lucrativos do 3º Setor (doação inicial R$ 200 mi em 2021).'
    ],
    explanation: '1º Setor = Estado (FMUSP/SUS); 2º Setor = Mercado; 3º Setor = Privado com fins públicos (Inteli/OSCs); Setor 2.5 = Mercado + OSC.'
  },
  {
    id: 'bq-neg-02',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Segundo os dados do Mapa das OSCs / Ipea (Aula 1), qual afirmação retrata fielmente o peso econômico do Terceiro Setor no Brasil e o que escapa da conta oficial do PIB?',
    options: [
      'Representa 0,4% do PIB, menor que a fabricação de automóveis.',
      'Representa 4,27% do PIB (R$ 220,1 bi, à frente dos 1,73% de automóveis) e 4,7 milhões de empregos, com Saúde liderando valor adicionado; porém trabalho voluntário não remunerado, autonomia/coesão social e gasto público futuro evitado ficam de fora do PIB.',
      '90% das OSCs brasileiras têm mais de 500 empregados cada.',
      'A área de Educação tem o maior multiplicador de produção (1,69), acima de Associativas.',
      'Existem apenas 5.000 OSCs ativas no Brasil.'
    ],
    correct: 1,
    optionNotes: [
      'Terceiro Setor (4,27%) supera automóveis (1,73%) e quase empata com agricultura (4,57%)!',
      'Exato! Números e limitações metodológicas fiéis à Aula 1.',
      '90% têm ATÉ 2 empregados formais; 10% (hospitais/escolas) concentram 40% dos empregos.',
      'Associativas têm 1,69; Artes 1,60; Saúde 1,53; Educação 1,41.',
      'São ~897 mil OSCs ativas (2024).'
    ],
    explanation: 'O Terceiro Setor equivale a 4,27% do PIB e 4,7M de empregos, mas o PIB não contabiliza voluntariado, ganho de autonomia e economia futura ao SUS.'
  },
  {
    id: 'bq-neg-03',
    format: 'Afirmações I-III',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: `Sobre os 5 critérios estruturais de uma OSC (Salamon & Anheier, 1992) e as teorias econômicas explicativas, analise:<br><br>
    <strong>I.</strong> Para ser uma OSC, a organização deve ser organizada, privada, sem distribuição de lucro, autogovernada e voluntária.<br>
    <strong>II.</strong> A Teoria da Falha de Governo (Weisbrod, 1975) explica que o Estado tende a atender o eleitor mediano, deixando necessidades específicas ou minoritárias descobertas.<br>
    <strong>III.</strong> A Teoria da Interdependência (Salamon, 1987) conclui que OSCs são autossuficientes e nunca devem cooperar com o Estado.<br><br>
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
      'Exato! I e II são fiéis à Aula 1; III é falsa porque Salamon (1987) diz exatamente o oposto: OSCs também falham (recursos escassos/insuficiência) e precisam cooperar com o Estado!',
      'III é falsa.',
      'III é falsa.',
      'III é falsa.'
    ],
    explanation: 'OSCs atendem aos 5 critérios de Salamon & Anheier. Weisbrod explica falhas do governo (eleitor mediano) e Salamon defende cooperação Estado–OSC.'
  },
  {
    id: 'bq-neg-04',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Na Matriz 2×2 das "Origens Sociais" (Salamon & Anheier, 1998), como se classificam países com <strong>baixo gasto social do Estado e grande Terceiro Setor</strong> (como EUA e Reino Unido) versus <strong>alto gasto social estatal e pequeno Terceiro Setor</strong> (como Suécia e Noruega)?',
    options: [
      'Liberal e Social-democrata, respectivamente.',
      'Social-democrata e Liberal, respectivamente.',
      'Corporativista e Estatista, respectivamente.',
      'Estatista e Corporativista, respectivamente.',
      'Ambos pertencem ao modelo Corporativista.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Baixo Estado + Grande 3ºS = Liberal (EUA/UK); Alto Estado + Pequeno 3ºS = Social-democrata (Suécia/Noruega); Alto+Grande = Corporativista (Alemanha/França); Baixo+Pequeno = Estatista (Japão).',
      'Invertidos.',
      'Corporativista é Alto Estado + Grande 3ºS; Estatista é Baixo + Pequeno.',
      'Invertidos e incorretos.',
      'São quadrantes opostos.'
    ],
    explanation: 'Na matriz de Origens Sociais: Liberal (EUA/UK) combina Estado reduzido com 3º Setor amplo; Social-democrata (Suécia) combina alto gasto estatal com 3º Setor menor.'
  },
  {
    id: 'bq-neg-05',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Relacione corretamente as leis do marco regulatório brasileiro estudadas na Aula 1 de Negócios:',
    options: [
      'Lei 13.019/2014 é o MROSC (termos de colaboração e fomento); Lei 13.146/2015 é a LBI (define Tecnologia Assistiva); Lei 13.800/2019 trata de Fundos Patrimoniais (endowments).',
      'Lei 9.637/1998 criou os Fundos Patrimoniais.',
      'LC 187/2021 revogou a imunidade tributária da CF/88.',
      'A LBI não tem relação com tecnologia assistiva.',
      'MROSC proíbe parcerias entre Estado e OSCs.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Todos os três marcos legais estão corretos (além de OS 1998, OSCIP 1999, CEBAS LC 187/2021).',
      'Lei 9.637/1998 trata das Organizações Sociais (OS).',
      'LC 187/2021 regulamenta o CEBAS (certificação de beneficentes).',
      'LBI (Lei 13.146/2015) é o fundamento legal da TA no TAPI do projeto.',
      'MROSC justamente estrutura termos de fomento e colaboração Estado–OSC.'
    ],
    explanation: 'Marco legal em 7 passos: CF/88 → OS (9.637/98) → OSCIP (9.790/99) → MROSC (13.019/14) → LBI (13.146/15) → Endowments (13.800/19) → CEBAS (LC 187/21).'
  },
  {
    id: 'bq-neg-06',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Quais são as <strong>5 tensões críticas</strong> do Terceiro Setor apontadas na Aula 1, e como o Canvas da atividade ("Do protótipo ao impacto") organiza a sustentabilidade do dispositivo?',
    options: [
      'Apenas falta de código-fonte aberto.',
      'Dependência (captura pelo Estado), Accountability, Mercantilização (trocar missão por métricas de mercado), Desigualdade (periferias recebem menos) e Mensuração (difícil medir, fácil maquiar).',
      'Inversão do ônus da prova, panóptico e anomia.',
      'Confusão, difusão, efeito avalanche, padding e sal.',
      'Força, alcance, percentil P50, baud rate e deadlock.'
    ],
    correct: 1,
    optionNotes: [
      'Não corresponde às 5 tensões de Calegare & Silva Jr. / Ipea.',
      'Exato! Todas as 5 tensões da Aula 1 estão listadas corretamente.',
      'Esses conceitos são de Liderança (Foucault/Challenger).',
      'Esses são de Criptografia (Matemática).',
      'Esses são de Ergonomia/Embarcados/Computação.'
    ],
    explanation: 'As 5 tensões do 3º Setor são: Dependência, Accountability, Mercantilização, Desigualdade e Mensuração.'
  },
  {
    id: 'bq-neg-07',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Segundo os dados do IBGE (Censo/PNAD 2022) apresentados na Aula 2 de Negócios, qual afirmação descreve a realidade das Pessoas com Deficiência (PcDs) no Brasil?',
    options: [
      'Representam 2% da população e possuem renda média igual à de pessoas sem deficiência.',
      'São 14,4 milhões de pessoas (7,3% da população, chegando a 27,5% nos 70+ anos), com forte desigualdade de renda (R$ 1.860 vs. R$ 2.690), ocupação (26,6% vs. 60,7%) e escolaridade.',
      'A taxa de ocupação é idêntica (60%) nos dois grupos.',
      'Pessoas acima de 70 anos têm menos de 1% de deficiência.',
      'A taxa de analfabetismo é menor entre PcDs.'
    ],
    correct: 1,
    optionNotes: [
      'Subestima população e ignora desigualdade.',
      'Exato! Dados reais do slide 4 da Aula 2.',
      'Ocupação cai de 60,7% para 26,6%.',
      'Atinge 27,5% na população com 70+ anos.',
      'Analfabetismo é 19,5% (PcDs) vs. 4,1% (sem deficiência).'
    ],
    explanation: 'Censo/PNAD 2022 apontam 14,4M de PcDs (7,3%) com disparidades acentuadas em renda, trabalho e educação.'
  },
  {
    id: 'bq-neg-08',
    format: 'Estudo de Caso',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Um atendente de clínica dirige-se sempre à acompanhante ("O que ela quer?") ignorando a paciente adulta com deficiência, enquanto o aplicativo da clínica foi treinado apenas com padrões de voz típicos. Quais dimensões do <strong>capacitismo</strong> aparecem nessa cena?',
    options: [
      'Capacitismo Atitudinal (falar com acompanhante/infantilização) e Capacitismo Tecnológico (dados de treino que excluem corpos/falas diferentes).',
      'Apenas Capacitismo Linguístico.',
      'Apenas Desenho Universal.',
      'Adaptação Razoável e Tipo II de Yunus.',
      'Nenhuma, pois o acompanhante facilita o atendimento.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Ilustra perfeitamente duas das 4 dimensões do capacitismo da Aula 2 (Estrutural, Atitudinal, Linguístico, Tecnológico).',
      'Linguístico trata de expressões/metáforas pejorativas.',
      'Viola inclusão e acessibilidade.',
      'Conceitos distintos.',
      'Ignorar a pessoa e falar só com o acompanhante é exemplo clássico de capacitismo atitudinal.'
    ],
    explanation: 'Falar com o acompanhante em vez da pessoa é capacitismo atitudinal; sistemas treinados excluindo diversidade corporal/vocal são capacitismo tecnológico.'
  },
  {
    id: 'bq-neg-09',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Como a legislação brasileira (LBI + Decreto 10.645/2021) distingue <strong>Desenho Universal</strong>, <strong>Tecnologia Assistiva</strong> e <strong>Adaptação Razoável</strong>?',
    options: [
      'São sinônimos usados indistintamente.',
      'Desenho Universal: concebido para todos desde o início (ex.: rampas, alto contraste); TA: recurso específico para funcionalidade/autonomia (ex.: leitor de tela, dispositivo de rotina); Adaptação Razoável: ajuste individual caso a caso sem ônus desproporcional (ex.: prova ampliada).',
      'Adaptação Razoável proíbe ajustes individuais.',
      'Tecnologia Assistiva é apenas software pago.',
      'Desenho Universal exige que cada pessoa compre um add-on separado.'
    ],
    correct: 1,
    optionNotes: [
      'A Aula 2 enfatiza essa distinção legal precisa.',
      'Exato! E a recusa injustificada de adaptações razoáveis e TAs configura discriminação pela LBI art. 4º, § 1º.',
      'Adaptação Razoável é justamente o ajuste caso a caso.',
      'LBI inclui produtos, equipamentos, recursos, metodologias, práticas e serviços.',
      'DU busca dispensar adaptações separadas.'
    ],
    explanation: 'DU = projeto nativo para todos; TA = recurso funcional especializado; Adaptação Razoável = ajuste pontual sem ônus desproporcional.'
  },
  {
    id: 'bq-neg-10',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'No Plano Nacional de Tecnologia Assistiva (PNTA — Decreto 10.645/2021), quais são os 5 eixos estruturantes e qual a periodicidade de renovação prevista no art. 9º?',
    options: [
      'P&D/Inovação, Capacitação, Cadeia produtiva, Regulação/registro e Acesso (SUS/SUAS/crédito) | Renovação a cada 4 anos.',
      'Apenas importação isenta | Renovação anual.',
      'Marketing, Vendas, Lucro, Dividendos e Exportação | Sem renovação.',
      'Hardware, Firmware, Compilador, Rede e Nuvem | 2 anos.',
      'Apenas P&D e Acesso | 10 anos.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Cobre os 5 eixos e o prazo legal do art. 9º vistos na Aula 2.',
      'Faltam 4 eixos e o prazo é 4 anos.',
      'Eixos empresariais que não constam no Decreto 10.645/2021.',
      'Camadas técnicas do projeto, não os eixos do PNTA.',
      'São 5 eixos com revisão quadrienal.'
    ],
    explanation: 'O PNTA atua em P&D, Capacitação, Cadeia produtiva, Regulação e Acesso (SUS/SUAS), sendo renovado a cada 4 anos.'
  },
  {
    id: 'bq-neg-11',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Qual a diferença entre <strong>Negócio Social de Yunus</strong> e <strong>Negócio de Impacto (Setor 2.5)</strong>, e qual exemplo real ilustra o <strong>Tipo II</strong> de Yunus?',
    options: [
      'Negócio Social Yunus nunca vende produtos; Negócio de Impacto não visa impacto.',
      'Negócio Social Tipo I de Yunus cobre custos vendendo, devolve ao investidor só o capital nominal e reinveste 100% do lucro (ex.: Grameen Danone), enquanto o Tipo II distribui lucros porque pertence às próprias pessoas de baixa renda (ex.: Grameen Bank); já o Negócio de Impacto pode distribuir dividendos a investidores comuns.',
      'Grameen Danone é o exemplo de Tipo II.',
      'Em ambos o investidor recebe juros acima do mercado.',
      'Yunus Social Business doa dinheiro a fundo perdido sem cobrar retorno nominal.'
    ],
    correct: 1,
    optionNotes: [
      'Negócios sociais de Yunus vendem produtos/serviços para serem autossustentáveis.',
      'Exato! Reúne todas as distinções da Parte 4 da Aula 2.',
      'Grameen Danone = Tipo I; Grameen Bank = Tipo II.',
      'YSB empresta com juros abaixo do mercado e Tipo I não distribui dividendos.',
      'Justamente uma das críticas (Pires et al., 2019) é que a YSB capta doações, mas só EMPRESTA aos negócios!'
    ],
    explanation: 'Yunus Tipo I = sem dividendos, reinveste tudo (Grameen Danone); Tipo II = lucro vai para donos de baixa renda (Grameen Bank); Negócio de Impacto permite dividendos a investidores.'
  },
  {
    id: 'bq-neg-12',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Na Aula 3 (Economia da Inovação), por que o projeto acadêmico <strong>Safe Guide</strong> (colar ultrassônico com ESP8266 e buzzer a 60 cm) foi analisado criticamente?',
    options: [
      'Porque ESP8266 não suporta sensores ultrassônicos.',
      'Porque embora seja um protótipo funcional interessante, foi testado apenas pelos próprios autores sem usuários cegos reais, sem métricas claras e sem modelo de preço/custo — ilustrando que "um bom protótipo não é um bom produto".',
      'Porque já dominou 80% da maioria tardia no Brasil.',
      'Porque violava a Lei de Amdahl.',
      'Porque usava a Cifra Afim.'
    ],
    correct: 1,
    optionNotes: [
      'O hardware funcionava em bancada.',
      'Exato! Lição central da Atividade 2 (Leitura Crítica do Safe Guide).',
      'Não foi validado nem comercializado em escala.',
      'Não é tema da análise.',
      'Sem relação.'
    ],
    explanation: 'O estudo crítico do Safe Guide alerta os grupos do CC08 a validar com usuários reais, definir métricas, custos e caminho de adoção — não parar no protótipo de bancada.'
  },
  {
    id: 'bq-neg-13',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Sobre ciclos econômicos (HBR, 2021) e ondas longas da inovação (Kondratiev / Schumpeter / Carlota Perez), assinale a afirmação correta:',
    options: [
      'Choque externo (ex.: pandemia/guerra) pode ser previsto com exatidão 5 anos antes; risco endógeno nunca dá sinais.',
      'Choque externo é imprevisível e vem de fora (exige caixa e adaptação); risco endógeno acumula-se dentro do próprio ciclo (inflação, bolhas, dívida) e permite monitorar sinais; e as 5 ondas históricas (1771, 1829, 1875, 1908, 1971) precedem a candidata 6ª onda (IA/biotecnologia).',
      'Durante recessões e juros altos (Selic 13,75%), empresas privadas no Brasil aumentam fortemente os gastos em P&D.',
      'As quatro fases do ciclo são: Inovação, Lucro, Imitação e Abismo.',
      'A 5ª onda (1971) foi a Revolução Industrial de fábricas têxteis.'
    ],
    correct: 1,
    optionNotes: [
      'Exatamente o contrário: risco endógeno dá sinais acumulativos; choque externo é imprevisível.',
      'Exato! Síntese fiel dos slides 7 a 10 da Aula 3.',
      'P&D é pró-cíclico: recessão e juros altos cortam pesquisa.',
      'As 4 fases do ciclo econômico são Expansão, Pico, Recessão e Vale.',
      '1771 foi a 1ª onda; 1971 foi Informação e Telecom.'
    ],
    explanation: 'Ciclo econômico (Expansão → Pico → Recessão → Vale) envolve choques externos imprevisíveis e riscos endógenos monitoráveis, dentro de ondas longas de revoluções tecnológicas.'
  },
  {
    id: 'bq-neg-14',
    format: 'Análise Técnica',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Quais são as <strong>5 "novas combinações"</strong> definidas por Schumpeter para caracterizar inovação, e qual a distinção entre <em>inventor</em> e <em>empreendedor</em>?',
    options: [
      'Novo produto, novo método de produção/entrega, novo mercado, novos insumos e nova organização do setor | O inventor cria a ideia; o empreendedor a transforma em negócio.',
      'Apenas invenção de patente e marketing digital | Inventor e empreendedor são sempre a mesma pessoa.',
      'Vantagem relativa, compatibilidade, simplicidade, testabilidade e observabilidade.',
      'Expansão, pico, recessão, vale e retomada.',
      '1º Setor, 2º Setor, 3º Setor, MROSC e CEBAS.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Slide 13 da Aula 3 de Negócios.',
      'Schumpeter distingue claramente inventor (ideia) de empreendedor (coloca a nova combinação em prática no mercado).',
      'Esses são os 5 atributos de adoção de Rogers (1962).',
      'Fases do ciclo econômico.',
      'Conceitos do Terceiro Setor.'
    ],
    explanation: 'Schumpeter define inovação como 5 novas combinações (produto, método, mercado, insumo, organização), postas em prática pelo empreendedor.'
  },
  {
    id: 'bq-neg-15',
    format: 'Cálculo & Traçado',
    subjectId: 'negocios',
    subjectName: 'Negócios',
    subjectColor: '#f59e0b',
    prompt: 'Na Curva de Adoção de Rogers (1962), qual a soma percentual dos grupos que ficam <strong>ANTES</strong> do Abismo de Moore (Inovadores + Adotantes Iniciais) vs. os que ficam <strong>DEPOIS</strong> (Maioria Inicial + Tardia + Retardatários), e quanto os 5 atributos explicam da variação na velocidade de adoção?',
    options: [
      'Antes: 16% (2,5% + 13,5%) | Depois: 84% (34% + 34% + 16%) | 5 atributos explicam 49% a 87%.',
      'Antes: 50% | Depois: 50% | 5 atributos explicam 10%.',
      'Antes: 34% | Depois: 66% | 5 atributos explicam 100%.',
      'Antes: 2,5% | Depois: 97,5% | 5 atributos explicam 5%.',
      'Antes: 84% | Depois: 16% | 5 atributos explicam 20%.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Valores exatos dos slides 18–21 da Aula 3.',
      'Distribuição normal de Rogers é assimétrica em 2,5 / 13,5 / 34 / 34 / 16.',
      '34% é apenas a Maioria Inicial.',
      'Esqueceu os 13,5% de Adotantes Iniciais antes do abismo.',
      'Invertido!'
    ],
    explanation: 'Antes do Abismo estão Inovadores (2,5%) e Adotantes Iniciais (13,5%) = 16%; depois vêm Maioria Inicial (34%), Tardia (34%) e Retardatários (16%) = 84%. Os 5 atributos explicam 49%–87%.'
  }
];

export const BANCO_LIDERANCA = [
  {
    id: 'bq-lid-01',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Na véspera do lançamento do Ônibus Espacial Challenger (27/01/1986), quais pressões institucionais levaram os executivos da Morton Thiokol a excluir os engenheiros McDonald e Boisjoly da reunião das 23h e autorizar o voo a 0 °C?',
    options: [
      'Apenas falha nos sensores digitais de telemetria.',
      'Meta de 48 missões/ano para defender orçamento, visibilidade midiática ao vivo (professora Christa McAuliffe a bordo), menção planejada no discurso do Estado da União de Reagan e dependência de contratos futuros da NASA.',
      'Falta de conhecimento técnico sobre a existência dos O-rings.',
      'Excesso de segurança psicológica na NASA.',
      'O experimento de Richard Feynman na água gelada realizado antes do voo.'
    ],
    correct: 1,
    optionNotes: [
      'O problema físico dos O-rings a 0 °C já era conhecido e alertado às 18h!',
      'Exato! Quatro pressões institucionais listadas no slide 9 da Aula 1.',
      'Engenheiros haviam alertado detalhadamente.',
      'Havia cultura de intimidação ("Querem que eu lance em abril?"), o oposto de segurança psicológica.',
      'O experimento de Feynman ocorreu na Comissão Investigadora APÓS a tragédia.'
    ],
    explanation: 'Cronograma, mídia ao vivo, discurso presidencial e risco de perder contratos criaram pressão política que silenciou o alerta técnico dos engenheiros.'
  },
  {
    id: 'bq-lid-02',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Qual a frase célebre de Richard Feynman após demonstrar em água gelada a perda de elasticidade do O-ring da Challenger?',
    options: [
      '"O código aberto resolve todas as falhas de liderança."',
      '"Para que a tecnologia funcione com sucesso, a realidade deve ter precedência sobre as relações públicas — pois a Natureza não pode ser enganada."',
      '"Hierarquias devem ser sempre 100% horizontais."',
      '"Quem tem poder legítimo nunca precisa ouvir engenheiros."',
      '"Na dúvida, lance em produção e corrija depois."'
    ],
    correct: 1,
    optionNotes: [
      'Não é de Feynman.',
      'Exato! Citação literal no slide 11 da Aula 1.',
      'Feynman criticava priorizar relações públicas sobre a física real.',
      'Oposto da lição da Challenger.',
      'Essa é justamente a patologia da inversão do critério de segurança.'
    ],
    explanation: 'Feynman resumiu o desastre lembrando que pressões de relações públicas jamais dobram as leis físicas ("a Natureza não pode ser enganada").'
  },
  {
    id: 'bq-lid-03',
    format: 'Asserção-Razão',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: `Sobre o conceito de <strong>vigilância panóptica descentralizada</strong> em times ágeis (Foucault, slide 18 da Aula 1):<br><br>
    <strong>I.</strong> Mesmo em squads SCRUM que aboliram a figura explícita do "chefe fiscalizador", o controle disciplinar pode se intensificar por meio de métricas públicas de sprint e dailies.<br>
    <em>PORQUE</em><br>
    <strong>II.</strong> A visibilidade distribuída transfere o monitoramento para o próprio grupo, fazendo com que cada desenvolvedor vigie os colegas e ajuste sua própria conduta diante da pressão coletiva.<br><br>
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
      'Exato! Explica exatamente a "disciplina distribuída" e a leitura foucaultiana do SCRUM no slide 18.',
      'II explica o mecanismo exato da vigilância panóptica descentralizada.',
      'II é verdadeira.',
      'I é verdadeira.',
      'Ambas são verdadeiras.'
    ],
    explanation: 'Em Foucault, o poder circula capilarmente; métricas visíveis entre pares tornam a vigilância descentralizada e muitas vezes mais pesada que um chefe direto.'
  },
  {
    id: 'bq-lid-04',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Na lente sociológica de <strong>Pierre Bourdieu</strong> aplicada ao caso Challenger (slide 13), como se manifestou a <strong>Violência Simbólica</strong>?',
    options: [
      'Apenas com ameaça física aos engenheiros.',
      'Pelo capital simbólico da NASA que deslegitimou o habitus técnico e levou alguns engenheiros dominados a internalizarem a lógica gerencial dominante, cedendo ao lançamento para "não causar problemas".',
      'Pela criação de leis trabalhistas rígidas.',
      'Pela distribuição igualitária de bônus financeiros.',
      'Pela recusa de McDonald em assinar o documento.'
    ],
    correct: 1,
    optionNotes: [
      'Violência simbólica opera por adesão e naturalização da dominação, não violência física.',
      'Exato! Definição precisa do slide 13 (capital simbólico, habitus, campo e violência simbólica).',
      'Não tem relação.',
      'Não tem relação.',
      'A recusa de McDonald foi um ato de resistência ética.'
    ],
    explanation: 'Em Bourdieu, a violência simbólica ocorre quando os próprios dominados aceitam/internalizam os critérios do campo dominante como "naturais".'
  },
  {
    id: 'bq-lid-05',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Por que a Aula 1 afirma que <strong>Bourdieu e Foucault são complementares, e não concorrentes</strong>, na análise das organizações (slide 30)?',
    options: [
      'Porque ambos usam exatamente os mesmos três termos para descrever o Estado.',
      'Porque Bourdieu explica melhor a estabilidade e reprodução das estruturas institucionais (campos, habitus, capital simbólico), enquanto Foucault capta conflitos, micropoderes cotidianos e táticas locais de resistência.',
      'Porque Bourdieu estuda apenas startups de TI e Foucault apenas a NASA.',
      'Porque ambos defendem que o poder só existe no topo do organograma.',
      'Porque nenhum dos dois aceita a existência de resistência.'
    ],
    correct: 1,
    optionNotes: [
      'Eles usam aparelhos conceituais distintos e complementares (Cappelle et al., 2005).',
      'Exato! Síntese exata do slide 30.',
      'São teorias sociológicas gerais transpostas na aula.',
      'Foucault explicitamente diz que o poder está em toda parte (capilar), não só no topo.',
      'Foucault destaca justamente onde há poder há resistência (4 formas no slide 31!).'
    ],
    explanation: 'Bourdieu ilumina a estabilidade institucional (campo/habitus/capital simbólico) e Foucault revela os micropoderes, disciplinas e resistências cotidianas.'
  },
  {
    id: 'bq-lid-06',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Aplicando a <strong>Dialética Negativa de Theodor Adorno</strong> (Ferreira, 2024) ao discurso de "gestão horizontal" no universo Ágil e Pop Management (slides 15–17), quais três contradições críticas são reveladas?',
    options: [
      'Horizontalidade Híbrida (decisão tática de código é delegada, mas orçamento/estratégia seguem centralizados nos fundadores), Sobrecarga de Papéis (dev+SM+PO sem remuneração equivalente) e Fragilização dos Vínculos (estética de hoodie/puff coexistindo com pejotização).',
      'Falta de código-fonte, excesso de testes automatizados e uso de Python.',
      'Exclusão mútua, não preempção e espera circular.',
      'Anomia, hiperburocracia e violência física.',
      'Confiança, conflito e comprometimento.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! As três contradições exatas do slide 16 + análise do Pop Management ("vestir a camisa", "somos uma família").',
      'Sem relação com o estudo de Ferreira (2024).',
      'Condições de deadlock.',
      'Conceitos de regras e ambiente de trabalho (slide 21).',
      'Etapas de Lencioni.'
    ],
    explanation: 'A Dialética Negativa expõe autonomia seletiva (tática ≠ estratégica), acúmulo de papéis e precarização disfarçada sob estética informal (pop management).'
  },
  {
    id: 'bq-lid-07',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'De acordo com French & Raven / Soto (2002) no slide 20, o que é o <strong>Poder de Competência</strong> em equipes de tecnologia e de qual condição cultural ele depende para funcionar na prática?',
    options: [
      'É o poder derivado exclusivamente de ameaçar demitir colegas (coercitivo).',
      'É a autoridade que emerge do domínio técnico especializado reconhecido pelos pares independentemente do cargo formal — e só funciona quando existe segurança psicológica para apontar riscos sem medo de retaliação.',
      'É o poder exclusivo do CFO sobre o orçamento.',
      'Funciona melhor sob cultura do medo e assédio moral.',
      'Depende apenas de tempo de empresa, mesmo sem conhecimento técnico.'
    ],
    correct: 1,
    optionNotes: [
      'Isso é poder coercitivo.',
      'Exato! Quando um dev sênior alerta sobre travamento em produção e é ouvido antes do gerente, é poder de competência com segurança psicológica.',
      'Isso é poder legítimo/de recompensa.',
      'Cultura do medo destrói o exercício do poder de competência.',
      'Tempo de casa sem competência é criticado pelo Pilar 1 de Greer.'
    ],
    explanation: 'Poder de Competência nasce do saber técnico reconhecido pelos pares, mas depende de segurança psicológica para não ser silenciado.'
  },
  {
    id: 'bq-lid-08',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Qual a diferença entre <strong>Anomia</strong> e <strong>Hiperburocracia</strong> nas regras organizacionais (slide 21), e quais os 3 sinais sutis de assédio moral em TI identificados por Martiningo Filho & Siqueira (2008)?',
    options: [
      'Anomia = ausência de regras (favorece abuso arbitrário); Hiperburocracia = excesso rígido de regras (sufoca criatividade e gera medo) | Sinais: Silêncio estratégico, Desengajamento gradual e Normalização da sobrecarga.',
      'Anomia = excesso de regras; Hiperburocracia = ausência de regras | Sinais: entusiasmo excessivo e inovação.',
      'Ambos significam liderança participativa.',
      'Sinais sutis restringem-se apenas a agressão verbal pública.',
      'Hiperburocracia é o equilíbrio funcional ideal.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Reúne os slides 21 e 22 da Aula 1.',
      'Definições trocadas.',
      'O equilíbrio funcional fica ENTRE anomia e hiperburocracia (regras claras + canais seguros + diálogo aberto).',
      'Em TI manifestam-se de forma sutil: calar sobre riscos, burnout silencioso/turnover e naturalizar horas extras/prazos irreais.',
      'O equilíbrio funcional evita ambos os extremos.'
    ],
    explanation: 'Nem Anomia (sem regras, arbítrio) nem Hiperburocracia (regras asfixiantes). Assédio moral sutil em TI gera silêncio estratégico, desengajamento e normalização da sobrecarga.'
  },
  {
    id: 'bq-lid-09',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Nos 4 Pilares de Hierarquia Saudável de <strong>Lindred Greer (UC Berkeley)</strong>, qual par combina os Pilares 2 e 4 corretamente?',
    options: [
      'Pilar 2: Micromanager decide cada variável | Pilar 4: Aumentar a distância de poder.',
      'Pilar 2: Áreas de Domínio e Autonomia Real (cada dev decide sobre sua especialidade sem microgerenciamento) | Pilar 4: Reduzir Distância de Poder ("um passo atrás" na escuta ativa, "um passo à frente" assumindo responsabilidade).',
      'Pilar 2: Escada estreita | Pilar 4: Excluir técnicos da reunião.',
      'Pilar 2: Promoção por tempo de casa | Pilar 4: Transferir culpa de falhas para o júnior.',
      'Greer afirma que toda hierarquia é inevitavelmente opressiva.'
    ],
    correct: 1,
    optionNotes: [
      'Oposto dos pilares de Greer.',
      'Exato! Pilares 2 e 4 exatos dos slides 25 e 28 da Aula 1.',
      'Greer defende Pirâmide (Pilar 3), não escada.',
      'Pilar 1 exige especialização e Pilar 4 assume responsabilidade sem terceirizar risco.',
      'Greer diz textualmente: "Hierarquias não são o problema — hierarquias disfuncionais são o problema."'
    ],
    explanation: 'Os 4 pilares de Greer são: (1) Especialização; (2) Áreas de domínio/autonomia; (3) Pirâmide, não escada; (4) Reduzir distância de poder.'
  },
  {
    id: 'bq-lid-10',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Sobre <strong>Liderança Participativa</strong> (Ayesuwa & Okwuokei, 2023) e <strong>formas de resistência cotidiana</strong> em times de software (slides 29 e 31):',
    options: [
      'Liderança participativa exige consenso absoluto de 100% em todas as decisões orçamentárias.',
      'Liderança participativa separa decisão estratégica ("o quê/por quê" pelos gestores) de decisão técnica bottom-up ("como" por quem vive o código), apoiada em 1-on-1s e canais anti-retaliação; já a resistência aparece como Redes Informais, Adaptação Seletiva, Resistência Silenciosa ou Contestação Ativa.',
      'Adaptação Seletiva significa seguir 100% do processo formal ignorando as necessidades reais.',
      'Contestação Ativa é sinônimo de desengajamento passivo.',
      'Pesquisas mostram maior turnover com liderança participativa.'
    ],
    correct: 1,
    optionNotes: [
      'Slide 29 diz explicitamente: "não é sinônimo de consenso absoluto ou ausência de hierarquia".',
      'Exato! Cobre integralmente os slides 29 e 31.',
      'Adaptação seletiva é "fazemos a daily formal, mas decidimos no Slack" conforme a necessidade real.',
      'Desengajamento/turnover é Resistência Silenciosa; contestação ativa questiona prazos e documenta riscos.',
      'Mostra MAIOR engajamento e MENOR turnover.'
    ],
    explanation: 'Liderança participativa combina clareza estratégica com decisões técnicas bottom-up, 1-on-1s frequentes e canais seguros contra retaliação.'
  },
  {
    id: 'bq-lid-11',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'No caso prático <strong>FinTech PaySafe</strong> (slide 32), qual paralelo direto conecta a vulnerabilidade de <em>buffer overflow</em> descoberta 24h antes do go-live ao desastre da Challenger?',
    options: [
      'Ambos envolveram borracha sintética a 0 °C.',
      'A pressão de sobrevivência/investidores levando CFO e PO a exigir deploy imediato ("subam e corrigimos via patch depois") repete a inversão do ônus de prova da NASA ("prove que não é seguro") contra o alerta técnico da equipe de segurança.',
      'A desenvolvedora da PaySafe excluiu os diretores da reunião.',
      'Não há paralelo ético porque falhas de software nunca causam prejuízos graves.',
      'Em ambos os casos o problema foi resolvido com sucesso após ignorar os técnicos.'
    ],
    correct: 1,
    optionNotes: [
      'O-rings são da Challenger; buffer overflow é da PaySafe.',
      'Exato! Análise central do slide 33 ("Paralelo com a Challenger").',
      'Na Challenger foram os executivos que excluíram os engenheiros.',
      'Falha em gateway de pagamentos de grande porte causa impacto financeiro/legal massivo.',
      'Na Challenger custou 7 vidas.'
    ],
    explanation: 'Em ambos os casos, pressões comerciais/políticas invertem o critério de segurança e tentam forçar um lançamento inseguro sobre a objeção técnica fundamentada.'
  },
  {
    id: 'bq-lid-12',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Na Aula 2 de Liderança (<em>Team Building: desenhando rotinas colaborativas</em>), o que a competição prática <strong>"Bola no Copo"</strong> e a analogia do <em>scrum</em> no rugby demonstram?',
    options: [
      'Que times não precisam de valores nem de objetivo compartilhado, apenas de habilidade individual.',
      'Que construir relações eficazes durante a prática gera Confiança (a base de um time), aliada a objetivo comum ("sonho"), disciplina, guardião dos valores e resposta rápida a mudanças.',
      'Que a melhor estratégia é cada integrante jogar sem conversar com os colegas.',
      'Que o scrum no rugby simboliza competição interna entre membros do mesmo time.',
      'Que recompensas materiais substituem a confiança.'
    ],
    correct: 1,
    optionNotes: [
      'Cada grupo tinha de definir explicitamente objetivo comum, valores, disciplina, guardião e estratégia.',
      'Exato! Conclusão literal do slide de fechamento do Aquecimento da Aula 2.',
      'O objetivo era colaboração e ajuste tático conjunto.',
      'No rugby, blocos de jogadores se agrupam e empurram juntos por vantagem coletiva.',
      'A caixa de Bis foi só o estímulo lúdico; o aprendizado central foi a Confiança.'
    ],
    explanation: 'A atividade demonstra que confiança mútua e objetivos compartilhados aumentam a velocidade de resposta do time a mudanças e conflitos.'
  },
  {
    id: 'bq-lid-13',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Para combater a <strong>3ª Disfunção de Lencioni (Falta de Comprometimento)</strong> — marcada por demora em decisões, desorientação e mudanças frequentes de direção — quais práticas e papel do líder são ensinados na Aula 2?',
    options: [
      'Nunca definir prazos para manter a equipe flexível.',
      'Revisar decisões ao fim das reuniões para garantir alinhamento, estabelecer prazos claros e cenários de contingência, praticar "terapia de exposição ao baixo risco", enquanto o líder garante clareza de prioridades mostrando que todas as contribuições foram consideradas.',
      'Aplicar feedback 360º apenas para elogios e esconder discordâncias.',
      'Premiar apenas o desempenho individual acima do coletivo.',
      'Evitar analisar cenários de contingência.'
    ],
    correct: 1,
    optionNotes: [
      'Falta de prazos piora a falta de comprometimento.',
      'Exato! Conteúdo completo do slide sobre a 3ª Disfunção de Lencioni.',
      'Esconder discordâncias agrava o Medo do Conflito.',
      'Premiação individual alimenta a 5ª Disfunção (Falta de Atenção aos Resultados).',
      'Análise de contingência reduz o medo de decidir.'
    ],
    explanation: 'Comprometimento exige clareza de decisões (revisadas ao final das reuniões), prazos claros e segurança para assumir decisões mesmo sem consenso perfeito.'
  },
  {
    id: 'bq-lid-14',
    format: 'Estudo de Caso',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Em uma equipe, alguns membros priorizam construir seu próprio portfólio individual ou currículo às custas da entrega do módulo coletivo e não celebram nem aprendem juntos com os resultados do time. Qual é a disfunção de Lencioni e como remediá-la?',
    options: [
      '5ª Disfunção — Falta de Atenção aos Resultados (topo da pirâmide) | Melhorar com gestão à vista (declaração pública de metas) e recompensas baseadas em resultados coletivos, com o líder reconhecendo contribuições reais.',
      '1ª Disfunção — Ausência de Confiança apenas.',
      '2ª Disfunção — Excesso de conflito produtivo.',
      'Anomia organizacional pura.',
      'Nenhuma disfunção, pois foco individual sempre maximiza o grupo.'
    ],
    correct: 0,
    optionNotes: [
      'Exato! Sintomas e remédios exatos do slide da 5ª Disfunção de Lencioni.',
      'Focar em interesses pessoais acima das metas do grupo caracteriza especificamente a 5ª Disfunção.',
      'Conflito produtivo é saudável (combate a 2ª disfunção).',
      'Termo da Aula 1, não da pirâmide de Lencioni.',
      'Lencioni mostra justamente que status/ego individual destrói resultados da equipe.'
    ],
    explanation: 'Priorizar metas/egos pessoais sobre resultados coletivos é a 5ª Disfunção (topo), tratada com metas públicas (gestão à vista) e recompensas coletivas.'
  },
  {
    id: 'bq-lid-15',
    format: 'Análise Técnica',
    subjectId: 'lideranca',
    subjectName: 'Liderança',
    subjectColor: '#f43f5e',
    prompt: 'Comparando as práticas de Lencioni para a <strong>1ª Disfunção (Ausência de Confiança)</strong> e a <strong>2ª Disfunção (Medo do Conflito)</strong>, qual par de intervenções está correto?',
    options: [
      '1ª: Esconder erros para passar autoridade | 2ª: Proibir discussões.',
      '1ª: Histórias pessoais, perfis de personalidade, feedback 360º e líder demonstrando vulnerabilidade genuína | 2ª: "Mineradores" para trazer problemas à tona, "permissão em tempo real" e líder moderando conflitos de ideias sem suprimi-los.',
      '1ª: Gestão à vista | 2ª: Cobrança individual punitiva.',
      '1ª: Prazos claros | 2ª: Terapia de exposição ao baixo risco.',
      'Ambas se resolvem apenas aumentando o salário.'
    ],
    correct: 1,
    optionNotes: [
      'Esconder erros e proibir debates agrava exatamente as duas disfunções!',
      'Exato! Correspondência fiel aos slides das disfunções 1 e 2 da Aula 2.',
      'Gestão à vista pertence à 5ª disfunção.',
      'Prazos claros e exposição ao baixo risco pertencem à 3ª disfunção (Comprometimento).',
      'Dinheiro não constrói vulnerabilidade nem debate construtivo.'
    ],
    explanation: 'Confiança nasce de vulnerabilidade genuína e conhecimento mútuo; conflito construtivo nasce de mineradores e permissão em tempo real moderados pelo líder.'
  }
];
