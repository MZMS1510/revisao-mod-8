// Laboratorios interativos de Matematica (Modular/Euclides/Afim, Hash/XOR/Cadeia/HMAC/Aniversario, Feistel)
import { escapeHtml } from '../utils.js';

export function mod(a, n) {
  return ((a % n) + n) % n;
}

export function euclidesTrace(a, b) {
  const steps = [];
  let x = Math.abs(a), y = Math.abs(b);
  while (y !== 0) {
    const q = Math.floor(x / y);
    const r = x % y;
    steps.push({ a: x, b: y, q, r });
    x = y;
    y = r;
  }
  return { gcd: x, steps };
}

export function modInverse(a, n) {
  const m = mod(a, n);
  for (let x = 1; x < n; x++) {
    if ((m * x) % n === 1) return x;
  }
  return null;
}

export function affineEncryptWord(word, a, b) {
  const clean = word.toUpperCase().replace(/[^A-Z]/g, '');
  return clean.split('').map(ch => {
    const m = ch.charCodeAt(0) - 65;
    const c = mod(a * m + b, 26);
    return { plain: ch, m, c, cipher: String.fromCharCode(65 + c) };
  });
}

export function toyChainHash(digits, iv = 0) {
  let h = iv;
  const trace = [];
  for (const ch of String(digits)) {
    if (!/[0-9]/.test(ch)) continue;
    const m = Number(ch);
    const next = (3 * h + m) % 10;
    trace.push({ prev: h, m, calc: `(3·${h} + ${m}) mod 10 = ${3 * h + m} mod 10`, next });
    h = next;
  }
  return { hash: h, trace };
}

export function feistelTwoRounds(L0, R0, K1, K2) {
  const f1 = R0 & K1;
  const L1 = R0;
  const R1 = L0 ^ f1;

  const f2 = R1 & K2;
  const L2 = R1;
  const R2 = L1 ^ f2;

  // Decriptacao pelo mesmo circuito com troca de metades + K2 primeiro depois K1
  const dL0 = R2;
  const dR0 = L2;
  const df1 = dR0 & K2;
  const dL1 = dR0;
  const dR1 = dL0 ^ df1;

  const df2 = dR1 & K1;
  const dL2 = dR1;
  const dR2 = dL1 ^ df2;

  const recL = dR2;
  const recR = dL2;
  return {
    enc: { L0, R0, f1, L1, R1, f2, L2, R2 },
    dec: { dL0, dR0, df1, dL1, dR1, df2, dL2, dR2, recL, recR }
  };
}

export function mountCryptoModular(container) {
  container.innerHTML = `
    <div class="lab-panel stack-md">
      <div class="row-between">
        <div>
          <h3 style="margin:0">Cifra Afim, Algoritmo de Euclides &amp; Inverso em ℤ₂₆</h3>
          <small class="muted">Teste valores válidos (<code>mdc(a,26)=1</code>) e inválidos (ex.: <code>a=2</code> ou <code>a=13</code>) para observar colisões.</small>
        </div>
        <div class="row-gap-sm">
          <button class="btn btn-secondary btn-xs" id="af-p1">César K=3 (PAO)</button>
          <button class="btn btn-secondary btn-xs" id="af-p2">Afim K=(7,3)</button>
          <button class="btn btn-secondary btn-xs" id="af-p3">Colisão a=2</button>
        </div>
      </div>
      <div class="lab-controls">
        <div class="field"><label>Multiplicador a</label><input type="number" id="af-a" value="7" min="0" max="25"></div>
        <div class="field"><label>Deslocamento b</label><input type="number" id="af-b" value="3" min="0" max="25"></div>
        <div class="field" style="flex:1"><label>Texto claro (A-Z)</label><input type="text" id="af-word" value="CASA"></div>
      </div>
      <div id="af-out" class="stack-sm"></div>
    </div>
  `;
  const $ = id => container.querySelector('#' + id);

  function render() {
    const a = mod(Number($('af-a').value) || 0, 26);
    const b = mod(Number($('af-b').value) || 0, 26);
    const word = $('af-word').value || 'CASA';
    const euc = euclidesTrace(26, a);
    const inv = euc.gcd === 1 ? modInverse(a, 26) : null;
    const enc = affineEncryptWord(word, a, b);
    const eucStr = euc.steps.map(s => `${s.a} = ${s.q}·${s.b} + ${s.r}`).join(' → ');

    let statusHtml = '';
    if (inv !== null) {
      const dec = enc.map(item => {
        const right = mod(inv * (item.c - b), 26);
        const wrong = mod(inv * item.c - b, 26);
        return `<tr><td>${item.plain} (${item.m})</td><td>${item.cipher} (${item.c})</td><td><code>${inv}·(${item.c}−${b}) mod 26 = ${right}</code> (<strong>${String.fromCharCode(65 + right)}</strong>)</td><td>${String.fromCharCode(65 + wrong)} (${wrong})</td></tr>`;
      }).join('');
      statusHtml = `
        <div class="callout intuition"><div class="callout-title">Bijetora! mdc(${a}, 26) = 1 → a⁻¹ = ${inv} mod 26</div><p>Euclides: <code>${eucStr}</code> | Conferência: <code>${a} · ${inv} = ${a * inv} ≡ 1 (mod 26)</code></p></div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Claro</th><th>Cifrado</th><th>Volta Correta a⁻¹(C−b)</th><th>Ordem Errada a⁻¹C−b</th></tr></thead><tbody>${dec}</tbody></table></div>
      `;
    } else {
      // Acha colisao explicita
      const seen = new Map();
      let colPair = null;
      for (let m = 0; m < 26; m++) {
        const c = mod(a * m + b, 26);
        if (seen.has(c)) { colPair = [seen.get(c), m, c]; break; }
        seen.set(c, m);
      }
      statusHtml = `
        <div class="callout trap">
          <div class="callout-title">NÃO é bijetora! mdc(${a}, 26) = ${euc.gcd} ≠ 1 → Sem inverso</div>
          <p>Euclides: <code>${eucStr}</code>. ${colPair ? `Contraexemplo automático de colisão: <strong>${String.fromCharCode(65 + colPair[0])} (${colPair[0]})</strong> e <strong>${String.fromCharCode(65 + colPair[1])} (${colPair[1]})</strong> vão ambos para <strong>${String.fromCharCode(65 + colPair[2])} (${colPair[2]})</strong>!` : ''}</p>
        </div>
      `;
    }
    $('af-out').innerHTML = statusHtml;
  }

  $('af-p1').onclick = () => { $('af-a').value = 1; $('af-b').value = 3; $('af-word').value = 'PAO'; render(); };
  $('af-p2').onclick = () => { $('af-a').value = 7; $('af-b').value = 3; $('af-word').value = 'CASA'; render(); };
  $('af-p3').onclick = () => { $('af-a').value = 2; $('af-b').value = 3; $('af-word').value = 'AN'; render(); };
  ['af-a', 'af-b', 'af-word'].forEach(id => $(id).addEventListener('input', render));
  render();
}

export function mountCryptoHash(container) {
  container.innerHTML = `
    <div class="lab-panel stack-md">
      <h3 style="margin:0">Laboratório de Hash: Brinquedo/XOR, Cadeia vs. HMAC &amp; Aniversário</h3>
      <div class="grid-3">
        <div class="card stack-sm">
          <strong>1. Hash de Brinquedo &amp; Forja XOR</strong>
          <div class="field"><label>Palavra (soma A=0..Z=25 mod 10)</label><input type="text" id="hb-word" value="SIM"></div>
          <div id="hb-out" class="math-block"></div>
          <div class="field"><label>Forja XOR (4 bits: b0, b1 orig)</label><input type="text" id="hx-orig" value="1011, 0110, 1100"></div>
          <div class="field"><label>Mallory troca b0, b1 para:</label><input type="text" id="hx-mal" value="1111, 0000"></div>
          <div id="hx-out" class="math-block"></div>
        </div>

        <div class="card stack-sm">
          <strong>2. Cadeia f(h,m)=(3h+m)%10 vs. HMAC</strong>
          <div class="field"><label>Mensagem M (dígitos) + Bloco extra</label><input type="text" id="hc-msg" value="25"></div>
          <div class="field"><label>Bloco extra de Mallory (extensão)</label><input type="text" id="hc-ext" value="7"></div>
          <div id="hc-out" class="stack-sm"></div>
        </div>

        <div class="card stack-sm">
          <strong>3. Paradoxo do Aniversário</strong>
          <div class="field"><label>Bits do resumo n: <span id="an-n-val">8</span></label><input type="range" id="an-n" min="4" max="32" value="8"></div>
          <div class="field"><label>Arquivos/Pessoas q: <span id="an-q-val">23</span></label><input type="range" id="an-q" min="2" max="100" value="23"></div>
          <div id="an-out" class="math-block"></div>
        </div>
      </div>
    </div>
  `;
  const $ = id => container.querySelector('#' + id);

  function update() {
    const w = $('hb-word').value.toUpperCase().replace(/[^A-Z]/g, '');
    const vals = w.split('').map(c => c.charCodeAt(0) - 65);
    const sum = vals.reduce((s, v) => s + v, 0);
    $('hb-out').innerHTML = `${w || '—'}: [${vals.join('+')}] = ${sum} → <strong>${sum % 10}</strong>`;

    const parseBin = s => s.split(/[\s,]+/).filter(Boolean).map(b => parseInt(b, 2) & 15);
    const orig = parseBin($('hx-orig').value);
    const mal = parseBin($('hx-mal').value);
    const hOrig = orig.reduce((a, b) => a ^ b, 0);
    const forged = mal.reduce((a, b) => a ^ b, 0) ^ hOrig;
    const bin4 = v => v.toString(2).padStart(4, '0');
    $('hx-out').innerHTML = `H(orig) = <strong>${bin4(hOrig)}</strong><br>3º bloco forjado = <strong>${bin4(forged)}</strong> (dá ${bin4(hOrig)}!)`;

    // Cadeia K=4 + Extensao vs HMAC (K1=4, K2=6)
    const msg = $('hc-msg').value.replace(/[^0-9]/g, '') || '25';
    const ext = $('hc-ext').value.replace(/[^0-9]/g, '').slice(0, 1) || '7';
    const naive = toyChainHash('4' + msg);
    const forgedNaive = toyChainHash(ext, naive.hash);
    const realNaiveExt = toyChainHash('4' + msg + ext);
    const hmacInner = toyChainHash('4' + msg);
    const hmacOut = toyChainHash('6' + hmacInner.hash);
    const hmacAfterExt = toyChainHash(ext, hmacOut.hash);
    const hmacRealExt = toyChainHash('6' + toyChainHash('4' + msg + ext).hash);
    $('hc-out').innerHTML = `
      <div class="callout trap" style="margin:0"><div class="callout-title">H(K||M) quebrada!</div><p>Tag publicada: <strong>${naive.hash}</strong>. Mallory calcula f(${naive.hash},${ext})=<strong>${forgedNaive.hash}</strong> == real H(4${msg}${ext})=<strong>${realNaiveExt.hash}</strong>!</p></div>
      <div class="callout intuition" style="margin:0"><div class="callout-title">HMAC(K,M) bloqueia!</div><p>Tag HMAC: <strong>${hmacOut.hash}</strong>. Extensão de Mallory dá <strong>${hmacAfterExt.hash}</strong> ≠ real <strong>${hmacRealExt.hash}</strong>!</p></div>
    `;

    // Aniversario
    const n = Number($('an-n').value);
    const q = Number($('an-q').value);
    $('an-n-val').textContent = n;
    $('an-q-val').textContent = q;
    const pairs = (q * (q - 1)) / 2;
    const N = Math.pow(2, n);
    let pNoCol = 1;
    for (let i = 0; i < Math.min(q, N); i++) pNoCol *= (N - i) / N;
    if (q > N) pNoCol = 0;
    const pCol = 1 - pNoCol;
    $('an-out').innerHTML = `N = 2<sup>${n}</sup> = ${N.toLocaleString('pt-BR')} resumos<br>Pares q(q−1)/2 = <strong>${pairs}</strong><br>Chance de colisão = <strong>${(pCol * 100).toFixed(2)}%</strong><br>Custo colisão ≈ 2<sup>${n / 2}</sup> | Pré-imagem ≈ 2<sup>${n - 1}</sup>`;
  }

  container.querySelectorAll('input').forEach(el => el.addEventListener('input', update));
  update();
}

export function mountCryptoFeistel(container) {
  container.innerHTML = `
    <div class="lab-panel stack-md">
      <div class="row-between">
        <div>
          <h3 style="margin:0">Circuito de Feistel (2 Rodadas, F(R,K) = R AND K)</h3>
          <small class="muted">Prova prática de que F não precisa ter inversa: a volta calcula F de novo e desfaz com XOR!</small>
        </div>
        <button class="btn btn-secondary btn-sm" id="fe-preset">Restaurar Exemplo da Aula (0110 | 1011)</button>
      </div>
      <div class="lab-controls">
        <div class="field"><label>L₀ (4 bits)</label><input type="text" id="fe-l0" value="0110" maxlength="4"></div>
        <div class="field"><label>R₀ (4 bits)</label><input type="text" id="fe-r0" value="1011" maxlength="4"></div>
        <div class="field"><label>K₁ (4 bits)</label><input type="text" id="fe-k1" value="1110" maxlength="4"></div>
        <div class="field"><label>K₂ (4 bits)</label><input type="text" id="fe-k2" value="0111" maxlength="4"></div>
      </div>
      <div id="fe-out"></div>
    </div>
  `;
  const $ = id => container.querySelector('#' + id);
  const b4 = x => (x & 15).toString(2).padStart(4, '0');
  const parse4 = s => {
    const clean = s.replace(/[^01]/g, '');
    return clean ? parseInt(clean, 2) & 15 : 0;
  };

  function update() {
    const L0 = parse4($('fe-l0').value);
    const R0 = parse4($('fe-r0').value);
    const K1 = parse4($('fe-k1').value);
    const K2 = parse4($('fe-k2').value);
    const r = feistelTwoRounds(L0, R0, K1, K2);
    $('fe-out').innerHTML = `
      <div class="grid-2">
        <div class="card stack-sm">
          <strong>Encriptação (K₁ → K₂)</strong>
          <div class="math-block">
            Entrada: L₀=${b4(r.enc.L0)} | R₀=${b4(r.enc.R0)}<br>
            Rodada 1 (K₁=${b4(K1)}): F=${b4(r.enc.f1)} → L₁=${b4(r.enc.L1)} | R₁=${b4(r.enc.R1)}<br>
            Rodada 2 (K₂=${b4(K2)}): F=${b4(r.enc.f2)} → <strong>Cifrado: ${b4(r.enc.L2)} | ${b4(r.enc.R2)}</strong>
          </div>
        </div>
        <div class="card stack-sm">
          <strong>Decriptação — Mesmo Circuito! (K₂ → K₁)</strong>
          <div class="math-block">
            Troca metades: ${b4(r.dec.dL0)} | ${b4(r.dec.dR0)}<br>
            Rodada 1 (K₂=${b4(K2)}): F=${b4(r.dec.df1)} → ${b4(r.dec.dL1)} | ${b4(r.dec.dR1)}<br>
            Rodada 2 (K₁=${b4(K1)}): F=${b4(r.dec.df2)} → Troca final: <strong>${b4(r.dec.recL)} | ${b4(r.dec.recR)} ✅</strong>
          </div>
        </div>
      </div>
    `;
  }

  $('fe-preset').onclick = () => { $('fe-l0').value = '0110'; $('fe-r0').value = '1011'; $('fe-k1').value = '1110'; $('fe-k2').value = '0111'; update(); };
  container.querySelectorAll('input').forEach(el => el.addEventListener('input', update));
  update();
}
