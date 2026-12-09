// Indice central das 7 materias, busca, agregadores e Folha de Revisao de Vespera

import { computacaoSubject } from './computacao.js';
import { programacaoSubject } from './programacao.js';
import { matematicaSubject } from './matematica.js';
import { embarcadosSubject } from './embarcados.js';
import { designSubject } from './design.js';
import { negociosSubject } from './negocios.js';
import { liderancaSubject } from './lideranca.js';
import { ENADE_OBJECTIVES } from './enade.js';

export const SUBJECTS = [
  computacaoSubject,
  programacaoSubject,
  matematicaSubject,
  embarcadosSubject,
  designSubject,
  negociosSubject,
  liderancaSubject
];

export function getSubject(subjectId) {
  return SUBJECTS.find(s => s.id === subjectId) || null;
}

export function getLesson(subjectId, lessonId) {
  const subj = getSubject(subjectId);
  if (!subj) return null;
  const lesson = subj.lessons.find(l => l.id === lessonId);
  return lesson ? { subject: subj, lesson } : null;
}

export function getAllLessons() {
  const out = [];
  for (const subject of SUBJECTS) {
    for (const lesson of subject.lessons) {
      out.push({ subject, lesson });
    }
  }
  return out;
}

export function getAllFlashcards() {
  const out = [];
  for (const subject of SUBJECTS) {
    for (const lesson of subject.lessons) {
      for (const card of lesson.flashcards || []) {
        out.push({ ...card, subjectId: subject.id, subjectName: subject.name, subjectColor: subject.color, lessonId: lesson.id, lessonTitle: lesson.title });
      }
    }
  }
  return out;
}

export function getAllQuestions() {
  const out = [];
  for (const subject of SUBJECTS) {
    for (const lesson of subject.lessons) {
      for (const q of lesson.questions || []) {
        out.push({ ...q, subjectId: subject.id, subjectName: subject.name, subjectColor: subject.color, lessonId: lesson.id, lessonTitle: lesson.title });
      }
    }
  }
  for (const eq of ENADE_OBJECTIVES) {
    out.push({ ...eq, lessonTitle: `ENADE (${eq.format})` });
  }
  return out;
}

export function getAllMaterials() {
  const out = [];
  for (const subject of SUBJECTS) {
    for (const lesson of subject.lessons) {
      for (const m of lesson.materials || []) {
        out.push({ ...m, subjectId: subject.id, subjectName: subject.name, subjectColor: subject.color, lessonId: lesson.id, lessonTitle: lesson.title, week: lesson.week });
      }
    }
  }
  return out;
}

export function searchCatalog(query) {
  const q = String(query || '').trim().toLowerCase();
  if (q.length < 2) return [];
  const hits = [];

  for (const subject of SUBJECTS) {
    for (const lesson of subject.lessons) {
      const lessonBlob = `${lesson.title} ${lesson.summary} ${lesson.week}`.toLowerCase();
      if (lessonBlob.includes(q)) {
        hits.push({
          kind: 'Aula',
          title: lesson.title,
          subtitle: `${subject.name} · ${lesson.week}`,
          route: `#/lesson/${subject.id}/${lesson.id}`
        });
      }
      for (const sec of lesson.sections || []) {
        const plain = (sec.title + ' ' + (sec.blocks || []).map(b => b.html || b.code || b.prompt || '').join(' ')).replace(/<[^>]+>/g, ' ').toLowerCase();
        if (plain.includes(q)) {
          hits.push({
            kind: 'Seção',
            title: sec.title,
            subtitle: `${subject.name} · ${lesson.title}`,
            route: `#/lesson/${subject.id}/${lesson.id}?sec=${sec.id}`
          });
        }
      }
      for (const m of lesson.materials || []) {
        if (`${m.title} ${m.path}`.toLowerCase().includes(q)) {
          hits.push({
            kind: m.type.toUpperCase(),
            title: m.title,
            subtitle: `${subject.name} · ${lesson.week}`,
            route: `#/materiais`,
            material: m
          });
        }
      }
    }
  }
  return hits.slice(0, 35);
}

export const FORMULA_SHEET = [
  {
    subject: 'Computação (Prof. João Luisi)',
    color: '#3b82f6',
    items: [
      '<strong>Desempenho CPU:</strong> Tempo = IC × CPI × T_clock = (IC × CPI) / f. Nunca compare CPUs só pelo clock!',
      '<strong>Lei de Amdahl:</strong> Speedup = 1 / ((1 − F) + F / S). Teto quando S → ∞ é 1 / (1 − F).',
      '<strong>AMAT:</strong> t_acerto + m × penalidade. Se o enunciado der tempo TOTAL da falta, penalidade = t_total − t_acerto!',
      '<strong>Pipeline 5 estágios (IF, ID, EX, MEM, WB):</strong> ULA→ULA = 0 bolhas c/ forwarding; Load→Uso = 1 bolha c/ forwarding. Renomeação resolve WAR e WAW, nunca RAW.',
      '<strong>Previsor:</strong> CPI = 1 + f_desvio × erro × penalidade. Especulação desfaz estado arquitetural no ROB, mas altera cache/TLB (Spectre/Meltdown).',
      '<strong>SO & Sincronização:</strong> Mutex tem dono; Semáforo não tem dono (1=mutex, 0=evento/ISR, N=recursos). Peterson sem barreira falha em multicore.',
      '<strong>Deadlock (Coffman):</strong> Exclusão mútua + Hold & Wait + Não preempção + Espera circular. Ciclo com múltiplas instâncias ≠ deadlock automático; Estado inseguro ≠ deadlock imediato.',
      '<strong>Paginação:</strong> Belady ocorre em FIFO; Working Set > RAM gera Thrashing (>1000× mais lento). Tempo Real (SCHED_FIFO) garante pior caso (p99), não média.'
    ]
  },
  {
    subject: 'Programação — Compiladores (Prof. Fillipe Resina)',
    color: '#8b5cf6',
    items: [
      '<strong>Chomsky → Compilador:</strong> Regular (AFD/AFN) → Léxico; LLC (AP/GLC) → Sintático; Sensível ao Contexto ({ww}, {aⁿbⁿcⁿ}) → Semântico.',
      '<strong>5-uplas / 6-upla:</strong> AFD δ: Q×Σ → Q | AFN δ: Q×Σε → P(Q) (AFN ≡ AFD) | AP δ: Q×Σε×Γε → P(Q×Γε) (AP não-det > AP det).',
      '<strong>Léxico:</strong> Token(tipo, valor, linha); L₂ ⊆ L₁ (ex.: "x = if" passa no léxico!). Case-sensitive: "IF" e "whiles" são IDENTIFICADOR.',
      '<strong>AST (Aula 06):</strong> NoInterno(op, **kwargs) + NoFolha(op, valor, linha). Esq-associativo (+,−): passar nó acumulado em expr2(esq). Dir-associativo (^): montar nó na volta em powTerm().',
      '<strong>RPN & 3 Endereços:</strong> Percurso Pós-Ordem (Esq → Dir → Raiz). Em transpilador_qjo_python.py: contador_temp zera a cada comando; "/" vira int(esq/dir); mostre() de lógico checa tipo_inferido.'
    ]
  },
  {
    subject: 'Matemática — Criptografia (Prof. Leandro Mundim)',
    color: '#10b981',
    items: [
      '<strong>Resto negativo:</strong> 0 ≤ r < n sempre! Ex.: −11 mod 7 = 3 pois −11 = (−2)·7 + 3.',
      '<strong>Inverso mod n:</strong> existe ⟺ mdc(a, n) = 1. Em ℤ₂₆ há 12 invertíveis (ímpares ≠ 13).',
      '<strong>Cifra Afim:</strong> C = (aM + b) mod 26 (312 chaves). Volta na ordem contrária: M = a⁻¹(C − b) mod 26.',
      '<strong>Hash H:{0,1}* → {0,1}ⁿ:</strong> Casa dos Pombos → colisões certas com 2ⁿ + 1 arquivos; hex = n/4 dígitos; bytes = n/8.',
      '<strong>Ataques:</strong> Pré-imagem média = 2ⁿ⁻¹ | Colisão (Aniversário) ≈ 2ⁿ/² (q=23, N=365 → 50,73%). Segurança s bits exige n = 2s bits.',
      '<strong>HMAC(K, M) = H(K₂ || H(K₁ || M)):</strong> barra extensão de comprimento de H(K||M), mas NÃO cifra e NÃO dá irretratabilidade perante juiz!',
      '<strong>Feistel × DES × AES:</strong> Feistel é bijetora para QUALQUER F (mesmo não injetora!). DES: 64b bloco, 56b efetivos (PC-1), 16 rodadas Feistel. AES: 128b bloco, 128/192/256b (10/12/14 rodadas), rede SPN (decripta com estágios inversos!).'
    ]
  },
  {
    subject: 'Embarcados (Prof. Tomaz)',
    color: '#06b6d4',
    items: [
      '<strong>Nano (Instr. 1):</strong> D9 + 220Ω → LED; D2 → GND (INPUT_PULLUP: solto=HIGH, apertado=LOW); D13 vida; 115200 baud; auto-reset envia READY.',
      '<strong>Não-Bloqueante:</strong> Use subtração <code>(agora - ultimo >= intervalo)</code> (seguro no rollover de 49,7 dias!), bufferSerial.reserve(32), debounce 30 ms e EVT BTN DOWN/UP.',
      '<strong>Q?JO! + RF24 (Instr. 3):</strong> INDICAR ("1:p10") não bloqueia; PARAR_INDICACAO ("1:p0"); AGUARDAR_OBJETO(ms) retorna Promise (objeto ou null) e exige clearTimeout ao responder.'
    ]
  },
  {
    subject: 'Design (Prof. Bruno Rodilha)',
    color: '#ec4899',
    items: [
      '<strong>WCAG 2.2 POUR:</strong> Perceptível, Operável, Compreensível, Robusto (4 princípios, 13 diretrizes, 86 critérios). AA = 4.5:1 + zoom 200%; AAA = 7:1.',
      '<strong>Ability-Based Design (Wobbrock):</strong> Stance obrigatórios = Ability + Accountability; Interface = Adaptation + Transparency; System = Performance + Context + Commodity.',
      '<strong>Ergonomia & Fitts:</strong> MT = A + B·log₂(2D/W) (mesmas unidades!). P5 para alcance. Condição cognitiva + motricidade preservada → barreira sensorial/sequência.',
      '<strong>Usabilidade Moderada:</strong> Formativo (3–5 usuários: lista problemas, NÃO sustenta SUS). Técnicas: Eco, Bumerangue, Columbo. Observar ≠ Interpretar. Enunciado: Realista, Pede ação, Sem pistas.'
    ]
  },
  {
    subject: 'Negócios (Prof. Rafael Jacomossi) & Liderança (Prof. Marcelo)',
    color: '#f59e0b',
    items: [
      '<strong>Terceiro Setor:</strong> 4,27% PIB; 5 critérios OSC; 4 teorias (Mercado, Governo/Weisbrod, Contratual/Hansmann, Interdependência/Salamon).',
      '<strong>Yunus:</strong> Tipo I (sem dividendos, investidor recupera só valor nominal) vs. Tipo II (pertence aos pobres). Riscos capacitistas da TA: consertar, paternalismo, vigilância, estigma.',
      '<strong>Inovação:</strong> Schumpeter (destruição criativa, 5 combinações); Rogers (2,5% / 13,5% / 34% / 34% / 16% + 5 atributos); Abismo de Moore (produto inteiro em 1 nicho).',
      '<strong>Liderança:</strong> Challenger (inversão do ônus da prova); Foucault (panóptico) & Bourdieu (violência simbólica); Greer (4 pilares: Especialização, Domínios, Pirâmide, Distância de poder); Lencioni (Confiança → Conflito → Comprometimento → Responsabilidade → Resultados).'
    ]
  }
];
