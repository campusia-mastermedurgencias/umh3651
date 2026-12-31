/* ══ Núcleo de umh3651: lógica pura, sin DOM. Se prueba en Node (tests/nucleo_test.cjs).
   Todo lo que la app afirma con números sale de aquí, no de la IA. Los casos son ficticios y los modelos, simplificaciones docentes. ══ */

/* PRNG reproducible (mulberry32): misma semilla → mismos datos, mismos ensayos, mismos retos */
function prng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const redondea = (x, d = 2) => { const f = 10 ** d; return Math.round(x * f) / f; };

/* ── 2. Descriptiva (cuantiles como el tipo 7 de R) ── */
const suma = a => a.reduce((x, y) => x + y, 0);
const media = a => a.length ? suma(a) / a.length : NaN;
function cuantil(a, p) { const b = a.slice().sort((x, y) => x - y), h = (b.length - 1) * p, i = Math.floor(h); return b[i] + (h - i) * ((i + 1 < b.length ? b[i + 1] : b[i]) - b[i]); }

/* ══ DOMINIO DE LA ASIGNATURA ══ */

/* ── 3. Equilibrio ácido-base (Berend et al., 2014): trastorno primario, anión gap y fórmula de Winter ── */
function trastornoPrimario(ph, pco2, hco3) {
  if (ph < 7.35) return hco3 < 22 ? 'acMet' : pco2 > 45 ? 'acResp' : 'otro';
  if (ph > 7.45) return hco3 > 26 ? 'alcMet' : pco2 < 35 ? 'alcResp' : 'otro';
  return 'normal';
}
const anionGap = (na, cl, hco3) => na - cl - hco3;
const agElevado = ag => ag > 12;
const winter = hco3 => 1.5 * hco3 + 8;                                     // pCO2 esperada en la acidosis metabólica (± 2)
const compWinter = (pco2, hco3) => pco2 > winter(hco3) + 2 ? 'acResp' : pco2 < winter(hco3) - 2 ? 'alcResp' : 'adecuada';

/* ── 4. Distrés respiratorio agudo: definición de Berlín (2012) y ventilación protectora (ARDS Network, 2000) ── */
const pafi = (pao2, fio2pct) => pao2 / (fio2pct / 100);
const berlin = pf => pf > 300 ? 'no' : pf > 200 ? 'leve' : pf > 100 ? 'moderado' : 'grave';
const pesoIdeal = (talla, mujer) => (mujer ? 45.5 : 50) + 0.91 * (talla - 152.4);
const vtProtector = (talla, mujer, mlkg = 6) => mlkg * pesoIdeal(talla, mujer);

/* ── 5. Shock: presión arterial media y perfil hemodinámico (Vincent y De Backer, 2013) ── */
const pam = (pas, pad) => (pas + 2 * pad) / 3;
function tipoShock(perfiles, p) { return Object.keys(perfiles).find(k => Object.keys(perfiles[k].s).every(x => perfiles[k].s[x] === p[x])) || 'ninguno'; }

/* ── 6. Soporte vital avanzado (ERC 2021): qué toca en cada ciclo de 2 minutos según el ritmo ──
   Descarga si el ritmo es desfibrilable; adrenalina cuanto antes en los no desfibrilables o tras la 3.ª descarga, y después cada 2 ciclos (3-5 min);
   amiodarona 300 mg tras la 3.ª descarga y 150 mg tras la 5.ª. */
const DESF = ['fv', 'tvsp'];
function accionesRCP(ritmos) {
  let choques = 0, ultAdr = null; const out = [];
  ritmos.forEach((r, i) => {
    const a = {choque: false, adrenalina: false, amio: 0};
    if (DESF.includes(r)) { a.choque = true; choques++; if (choques === 3) a.amio = 300; if (choques === 5) a.amio = 150; }
    if (ultAdr === null) { if (!DESF.includes(r) || choques >= 3) a.adrenalina = true; }
    else if (i - ultAdr >= 2) a.adrenalina = true;
    if (a.adrenalina) ultAdr = i;
    out.push(a);
  });
  return out;
}
const claveAccion = a => (a.choque ? 'D' : '') + (a.adrenalina ? 'A' : '') + (a.amio === 300 ? 'M3' : a.amio === 150 ? 'M1' : '') || 'R';

/* ── 7. Crisis hiperglucémicas (Kitabchi et al., 2009). Glucosa en mg/dL, bicarbonato en mEq/L ── */
const osmEfectiva = (na, gluc) => 2 * na + gluc / 18;
function crisisHiper(c) {                                                  // c = {gluc, ph, hco3, cetonas, na}
  if (c.gluc > 250 && c.ph <= 7.30 && c.hco3 <= 18 && c.cetonas) return c.ph < 7.0 || c.hco3 < 10 ? 'cadGrave' : c.ph < 7.25 || c.hco3 < 15 ? 'cadModerada' : 'cadLeve';
  if (c.gluc > 600 && c.ph > 7.30 && c.hco3 > 18 && osmEfectiva(c.na, c.gluc) > 320) return 'ehh';
  return 'ninguna';
}

/* ── 8. Paracetamol: línea de tratamiento del nomograma (150 mg/L a las 4 h, semivida de 4 h; Rumack y Matthew, 1975) ── */
const lineaParacetamol = (h, base = 150) => base * Math.pow(2, -(h - 4) / 4);
function decisionParacetamol(h, nivel, base = 150) {
  if (h < 4) return 'esperar';
  if (h > 24) return 'fuera';
  return nivel >= lineaParacetamol(h, base) ? 'nac' : 'no';
}

/* ── 10. Examen con las reglas de la guía: +1 acierto, −penal fallo, 0 en blanco; nota sobre 10 (mínimo 0) ── */
function notaExamen(oks, penal = 0.25) {                  // oks: true, false o null (en blanco)
  const bien = oks.filter(x => x === true).length, mal = oks.filter(x => x === false).length, puntos = bien - penal * mal;
  return {bien, mal, blanco: oks.length - bien - mal, puntos, nota: oks.length ? Math.max(0, puntos / oks.length * 10) : 0};
}

/* ── 11. Puntuación de los retos ──
   V/F: +1 acierto, −1 error, 0 sin responder. Opción múltiple con n opciones: +1, −1/(n−1), 0 (como los exámenes de opción múltiple con penalización).
   Emparejar: +1 / 0. «num» (respuesta numérica con tolerancia): +1 / 0. «pos»: +1 / 0. */
const nOpc = item => Array.isArray(item.opc) ? item.opc.length : item.opc && item.opc.es ? item.opc.es.length : 0;
function numOk(item, resp) {
  const v = typeof resp === 'number' ? resp : parseFloat(String(resp).replace(',', '.'));
  if (!isFinite(v)) return false;
  const tol = item.tolAbs !== undefined ? item.tolAbs : Math.abs(item.ok) * (item.tolRel !== undefined ? item.tolRel : 0.05);
  return Math.abs(v - item.ok) <= tol + 1e-9;
}
function puntuaItem(item, resp) {
  if (resp === null || resp === undefined || resp === '') return 0;
  if (item.tipo === 'vf') return resp === item.ok ? 1 : -1;
  if (item.tipo === 'om') return resp === item.ok ? 1 : -1 / (nOpc(item) - 1);
  if (item.tipo === 'emp') { const tot = item.pares.length, bien = item.pares.filter((p, i) => resp[i] === i).length; return bien === tot ? 1 : 0; }
  if (item.tipo === 'comp' || item.tipo === 'pos') return resp === item.ok ? 1 : 0;
  if (item.tipo === 'num') return numOk(item, resp) ? 1 : 0;
  return 0;
}
const esCorrecta = (item, resp) => puntuaItem(item, resp) === 1;

/* ── 12. Modelo de dominio por tema: BKT simplificado con olvido ──
   p = probabilidad de dominio. Acierto/fallo actualizan con deslizamiento (S) y adivinanza (G) del tipo de ítem; luego aprendizaje (T).
   Olvido: con el paso de los días p decae hacia el valor inicial (semivida de 14 días). */
const BKT = {p0: 0.2, T: 0.15, S: 0.1, semivida: 14};
const adivina = item => item.tipo === 'vf' ? 0.5 : item.tipo === 'om' ? 1 / nOpc(item) : item.tipo === 'pos' ? 1 / 8 : item.tipo === 'num' ? 0.02 : 0.1;
function bkt(p, ok, G) {
  const S = BKT.S, post = ok ? p * (1 - S) / (p * (1 - S) + (1 - p) * G) : p * S / (p * S + (1 - p) * (1 - G));
  return clamp(post + (1 - post) * BKT.T, 0.01, 0.99);
}
function conOlvido(p, dias) { if (!(dias > 0)) return p; const f = 0.5 ** (dias / BKT.semivida); return BKT.p0 + (p - BKT.p0) * f; }
/* dominio actual de cada tema a partir del historial de respuestas [{tema, ok, G, ts}] (ordenado por ts) */
function dominios(hist, temas, ahora = Date.now()) {
  const d = {}; temas.forEach(t => d[t] = {p: BKT.p0, n: 0, ultimo: 0});
  for (const h of hist) { const x = d[h.tema]; if (!x) continue; if (x.ultimo) x.p = conOlvido(x.p, (h.ts - x.ultimo) / 864e5); x.p = bkt(x.p, h.ok, h.G); x.n++; x.ultimo = h.ts; }
  for (const k in d) if (d[k].ultimo) d[k].p = conOlvido(d[k].p, (ahora - d[k].ultimo) / 864e5);
  return d;
}
/* siguiente misión: la del tema con menos dominio entre las no completadas; si todas están hechas, la de dominio más bajo (repaso espaciado).
   Devuelve el motivo para enseñárselo al estudiante. */
function siguienteMision(misiones, dom, hechas) {
  const pend = misiones.filter(m => !hechas.includes(m.id)), base = pend.length ? pend : misiones;
  const conP = base.map(m => ({m, p: Math.min(...m.temas.map(t => dom[t] ? dom[t].p : BKT.p0))})).sort((a, b) => a.p - b.p || misiones.indexOf(a.m) - misiones.indexOf(b.m));
  if (!conP.length) return null;
  return {id: conP[0].m.id, p: conP[0].p, motivo: pend.length ? 'pendiente_menor_dominio' : 'repaso_menor_dominio'};
}
/* reparto Leitner para el entrenador: caja 1..5, intervalos en días */
const LEITNER = [0, 1, 2, 4, 8, 16];
function cajaNueva(caja, ok) { return ok ? Math.min(5, (caja || 1) + 1) : 1; }
function tocaRepasar(c, ahora = Date.now()) { return !c || (ahora - c.ts) / 864e5 >= LEITNER[c.caja]; }

/* ── 13. Tutor: filtro de chivatazos. Se eliminan las frases que contengan la respuesta (término o cifra) ── */
const _n = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function filtraChivatazo(texto, prohibidos = [], numeros = []) {
  const frases = String(texto || '').split(/(?<=[.!?¿¡\n])\s+/);
  let quitadas = 0;
  const ok = frases.filter(f => {
    const nf = _n(f);
    const malT = prohibidos.some(p => p && _n(p).length > 2 && nf.includes(_n(p)));
    const malN = numeros.some(x => { const v = Number(x); if (!isFinite(v) || v === 0) return false; return (f.match(/\d+(?:[.,]\d+)?/g) || []).some(m => Math.abs(parseFloat(m.replace(',', '.')) - v) / Math.abs(v) < 0.02); });
    const malO = /\b(opci[oó]n|option|op[cç][aã]o)\s*[a-e1-5]\b|\b(la|the|a)\s+respuesta\s+(correcta\s+)?es\b|\bthe\s+(correct\s+)?answer\s+is\b|\ba\s+resposta\s+(correta\s+)?[eé]\b/i.test(f);
    if (malT || malN || malO) { quitadas++; return false; } return true;
  });
  return {texto: ok.join(' ').trim(), quitadas};
}

/* ── 14. Ganancia de aprendizaje normalizada (Hake): g = (post − pre) / (máx − pre) ── */
function gananciaNorm(pre, post, max) { if (max - pre <= 0) return null; return redondea((post - pre) / (max - pre), 2); }

if (typeof module !== 'undefined') module.exports = {prng, clamp, redondea, suma, media, cuantil, trastornoPrimario, anionGap, agElevado, winter, compWinter, pafi, berlin, pesoIdeal, vtProtector, pam, tipoShock, DESF, accionesRCP, claveAccion, osmEfectiva, crisisHiper, lineaParacetamol, decisionParacetamol, notaExamen, nOpc, numOk, puntuaItem, esCorrecta, BKT, adivina, bkt, conOlvido, dominios, siguienteMision, LEITNER, cajaNueva, tocaRepasar, filtraChivatazo, gananciaNorm};
