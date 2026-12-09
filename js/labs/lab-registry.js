// Registro central de todos os laboratorios interativos
import { mountAmatAmdahl, mountPipelineHazards, mountOsConcurrency, mountOsResources } from './lab-computacao.js';
import { mountAutomataLab, mountCompilerLab } from './lab-programacao.js';
import { mountCryptoModular, mountCryptoHash, mountCryptoFeistel } from './lab-matematica.js';
import { mountArduinoSerial } from './lab-embarcados.js';
import { mountDesignFittsPour, mountNegociosRogers, mountLiderancaTechlead } from './lab-humanas.js';

export const LABS = [
  {
    id: 'amat-amdahl',
    subjectId: 'computacao',
    title: 'AMAT (Cache) & Lei de Amdahl',
    description: 'Calcule tempo médio de acesso em 1 ou 2 níveis e visualize o teto assintótico da Lei de Amdahl.',
    mount: mountAmatAmdahl
  },
  {
    id: 'pipeline-hazards',
    subjectId: 'computacao',
    title: 'Pipeline 5 Estágios, Hazards & Previsor',
    description: 'Veja bolhas Load-Use desaparecerem com forwarding e reordenação, mais CPI de desvios.',
    mount: mountPipelineHazards
  },
  {
    id: 'os-concurrency',
    subjectId: 'computacao',
    title: 'Condição de Corrida & Algoritmo do Banqueiro',
    description: 'Intercale LOAD/SUB/STORE passo a passo e teste estados seguros vs. inseguros no Banqueiro.',
    mount: mountOsConcurrency
  },
  {
    id: 'os-resources',
    subjectId: 'computacao',
    title: 'Escalonamento (FIFO/SJF/RR) & Paginação (FIFO vs. LRU)',
    description: 'Gere diagramas de Gantt e compare page faults de FIFO e LRU na sequência clássica da aula.',
    mount: mountOsResources
  },
  {
    id: 'automata-afd',
    subjectId: 'programacao',
    title: 'Simulador AFD & AFN (com ε-fecho)',
    description: 'Percorra cadeias caractere por caractere vendo múltiplos estados ativos e trap states.',
    mount: mountAutomataLab
  },
  {
    id: 'compiler-pipeline',
    subjectId: 'programacao',
    title: 'Compilador ao Vivo: Léxico → AST → RPN → Python TAC',
    description: 'Digite expressões ou use presets para gerar Tokens, AST em SVG, RPN e 3 Endereços.',
    mount: mountCompilerLab
  },
  {
    id: 'crypto-modular',
    subjectId: 'matematica',
    title: 'César, Cifra Afim, Euclides & Colisões em ℤ₂₆',
    description: 'Veja Euclides calcular mdc(a,26), inversa na ordem certa e colisões quando mdc > 1.',
    mount: mountCryptoModular
  },
  {
    id: 'crypto-hash',
    subjectId: 'matematica',
    title: 'Hash de Brinquedo, Forja XOR, Extensão vs. HMAC & Aniversário',
    description: 'Execute ataque de extensão de comprimento em H(K||M) e comprove a proteção do HMAC.',
    mount: mountCryptoHash
  },
  {
    id: 'crypto-feistel',
    subjectId: 'matematica',
    title: 'Circuito de Feistel (2 Rodadas, F = AND)',
    description: 'Encripte e decripte com o mesmo circuito usando uma função F não injetora.',
    mount: mountCryptoFeistel
  },
  {
    id: 'arduino-serial',
    subjectId: 'embarcados',
    title: 'Arduino Nano (Bloqueante vs. Não-Bloqueante) & Q?JO! RF24',
    description: 'Teste delay() travando o botão D2 e rode a rotina assíncrona Meias → Sapatos com timeout.',
    mount: mountArduinoSerial
  },
  {
    id: 'design-fitts-pour',
    subjectId: 'design',
    title: 'Experimento Lei de Fitts & Oficina POUR/Moderação',
    description: 'Meça seu tempo real de movimento entre alvos variando D e W e classifique casos POUR.',
    mount: mountDesignFittsPour
  },
  {
    id: 'negocios-rogers',
    subjectId: 'negocios',
    title: 'Curva de Rogers & Travessia do Abismo de Moore',
    description: 'Avalie os 5 atributos da inovação no dispositivo FMUSP e descubra o gargalo da sprint.',
    mount: mountNegociosRogers
  },
  {
    id: 'lideranca-techlead',
    subjectId: 'lideranca',
    title: 'Simulador Tech Lead Ético & Lencioni',
    description: 'Tome decisões nos casos PaySafe e Lencioni analisando consequências sob Greer e Foucault.',
    mount: mountLiderancaTechlead
  }
];

export function getLab(labId) {
  return LABS.find(l => l.id === labId) || null;
}
