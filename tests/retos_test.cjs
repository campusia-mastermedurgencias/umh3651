/* Pruebas de los retos, del simulacro y del panel:  node tests/retos_test.cjs */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = ['curriculum.js', 'labs.js', 'nucleo.js', 'retos.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n;\n');
const ctx = vm.createContext({module: {exports: {}}, Math, Number, String, JSON, Object, Array, Set, Date, isFinite, Infinity, NaN, parseFloat, Error, console});
vm.runInContext(src + '\n;globalThis.X = {LABS, MISIONES, TEMAS, RA, CURSO, REFS, PLANTILLAS, TEMA_PL, nuevoReto, corrige, generaExamen, PL_EXAMEN, notaExamen, gasometria, secuenciaRCP, trastornoPrimario, anionGap, winter, compWinter, pafi, berlin, pesoIdeal, tipoShock, accionesRCP, claveAccion, crisisHiper, osmEfectiva, lineaParacetamol, decisionParacetamol, suma, prng, validaLabs, agrega, prePost, ESQUEMA};', ctx);
const X = ctx.X; let fallos = 0; const ok = (c, m) => { if (!c) fallos++; console.log(c ? '✓' : '✕', m); };
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ') : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const labs = Object.keys(X.PLANTILLAS), temas = new Set(X.TEMAS.map(t => t.id)), P = [], N = 300; let total = 0;
ok(labs.length === 6 && labs.every(l => X.MISIONES.some(m => m.id === l)), 'seis laboratorios, uno por misión');
for (const lab of labs) {
  ok(JSON.stringify(Object.keys(X.LABS[lab].retos).sort()) === JSON.stringify(['pre', ...X.PLANTILLAS[lab]].sort()), lab + ': cada plantilla tiene textos y viceversa');
  for (const pl of ['pre', ...X.PLANTILLAS[lab]]) for (let s = 1; s <= N; s++) {
    total++; const r = X.nuevoReto(lab, pl, s * 7919), T = X.LABS[lab].retos[pl], q = m => P.push(`${lab}.${pl}#${s} ${m}`);
    if (JSON.stringify(r) !== JSON.stringify(X.nuevoReto(lab, pl, s * 7919))) q('no determinista');
    if (!temas.has(r.tema) || !X.MISIONES.find(m => m.id === lab).temas.includes(r.tema)) q('tema ' + r.tema);
    for (const l of ['es', 'en', 'pt']) for (const tx of [fill(T.enun[l], r.a, l), fill(T.sol[l], r.solA, l), ...T.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))]) if (!tx || /\{\d\}|undefined|NaN|\[object/.test(tx)) q(l + ' hueco: ' + tx);
    if (r.tipo === 'om') { if (new Set(r.opc.map(o => rt(o, 'es'))).size !== r.opc.length) q('opciones repetidas'); if (r.opc.length < 3) q('pocas opciones'); if (!X.corrige(r, r.ok).ok) q('correcta no pasa'); r.opc.forEach((_o, i) => { if (i !== r.ok && X.corrige(r, i).ok) q('mala pasa'); }); }
    else if (r.tipo === 'vf') { if (!X.corrige(r, r.ok).ok || X.corrige(r, !r.ok).ok) q('vf'); }
    else if (!isFinite(r.ok) || !X.corrige(r, String(r.ok).replace('.', ',')).ok || X.corrige(r, r.ok * 1.2 + 3).ok) q('num ' + r.ok);
  }
}
ok(!P.length, `${total} retos generados: deterministas, sin huecos en 3 idiomas, la correcta pasa y las demás no`); P.slice(0, 12).forEach(x => console.log('   ', x));
/* la posición de la correcta no delata la respuesta */
const pos = [0, 0, 0, 0]; for (let s = 1; s < 800; s++) pos[X.nuevoReto('endocrino', 'dx', s * 31).ok]++; ok(Math.min(...pos) > 140, 'la correcta se reparte entre las cuatro posiciones: ' + pos);
/* reglas de dominio frente a los retos generados */
const tk = {}; let malA = 0; for (let s = 1; s < 3000; s++) { const g = X.gasometria(X.prng(s)); tk[g.k] = (tk[g.k] || 0) + 1; if (X.trastornoPrimario(g.ph, g.pco2, g.hco3) !== g.k) malA++; }
ok(!malA && Object.values(tk).every(n => n > 500), 'gasometrías coherentes con su trastorno primario ' + JSON.stringify(tk));
let malW = 0; for (let s = 1; s < 2000; s++) { const d = X.nuevoReto('acidobase', 'comp', s).data; if (X.compWinter(d.p, d.h) !== d.k) malW++; const a = X.nuevoReto('acidobase', 'ag', s); if (a.ok < 6 || a.ok > 28) malW++; } ok(!malW, 'Winter y anión gap: retos coherentes y en rango');
let malB = 0; const bk = {}; for (let s = 1; s < 2000; s++) { const d = X.nuevoReto('sdra', 'berlin', s).data; bk[d.k] = (bk[d.k] || 0) + 1; if (X.berlin(X.pafi(d.p, d.f)) !== d.k) malB++; } ok(!malB && Object.keys(bk).length === 4, 'Berlín: las cuatro categorías aparecen ' + JSON.stringify(bk));
const PF = X.LABS.shock.perfiles; ok(Object.keys(PF).every(k => X.tipoShock(PF, PF[k].s) === k) && new Set(Object.values(PF).map(p => JSON.stringify(p.s))).size === 4, 'shock: los cuatro perfiles son distintos y se reconocen');
let malR = 0; const ck = {}; for (let s = 1; s < 3000; s++) { const d = X.nuevoReto('rcp', 'ciclo', s).data; ck[d.k] = (ck[d.k] || 0) + 1; if (X.claveAccion(X.accionesRCP(d.seq)[d.seq.length - 1]) !== d.k || !X.LABS.rcp.acciones[d.k]) malR++; }
ok(!malR && Object.keys(ck).length >= 6, 'soporte vital: cada ciclo tiene etiqueta y aparecen ' + Object.keys(ck).length + ' combinaciones');
let malE = 0; const ek = {}; for (let s = 1; s < 2000; s++) { const d = X.nuevoReto('endocrino', 'dx', s).data; ek[d.k] = (ek[d.k] || 0) + 1; if (X.crisisHiper(d) !== d.k) malE++; } ok(!malE && Object.keys(ek).length === 4, 'crisis hiperglucémicas: los cuatro diagnósticos coherentes ' + JSON.stringify(ek));
let malP = 0; const pk = {}; for (let s = 1; s < 2000; s++) { const d = X.nuevoReto('paracetamol', 'decision', s).data; pk[d.k] = (pk[d.k] || 0) + 1; if (X.decisionParacetamol(d.h, d.n) !== d.k) malP++; } ok(!malP && Object.values(pk).every(n => n > 300), 'paracetamol: las cuatro decisiones coherentes ' + JSON.stringify(pk));
/* examen */
let malEx = 0; for (let s = 1; s <= 40; s++) { const e = X.generaExamen(s * 101, 30), q = e.map(x => X.nuevoReto(x.lab, x.pl, x.seed)), k = new Set(q.map(x => x.lab + x.pl + JSON.stringify(x.a) + (x.a.length ? '' : rt(x.opc[x.ok], 'es')))); if (e.length !== 30 || k.size !== 30 || q.some(x => x.opc.length !== 4) || new Set(q.map(x => x.lab)).size !== 6) malEx++; }
ok(!malEx, '40 simulacros: 30 preguntas distintas, de 4 opciones y de los 6 laboratorios'); 
ok(X.notaExamen(Array(30).fill(true)).nota === 10 && X.notaExamen([...Array(15).fill(true), ...Array(15).fill(false)]).nota === 3.75 && X.notaExamen(Array(30).fill(false)).nota === 0, 'nota con −0,25 por fallo');
/* panel */
ok(X.validaLabs(JSON.parse(JSON.stringify(X.LABS))).length === 0, 'labs.json original válido'); const roto = JSON.parse(JSON.stringify(X.LABS)); roto.paracetamol.retos.decision.enun.en = 'x'; ok(X.validaLabs(roto).length > 0, 'labs.json sin huecos se rechaza');
const reg = {esquema: X.ESQUEMA, pid: 'a', eventos: [{v: 'respuesta', lab: 'acidobase', pl: 'pre', ok: true}], resumen: {pre: 50, post: 80, g: 0.6, dominio: {A1: 0.5}}}; const A = X.agrega([reg, reg, {x: 1}]); ok(A.n === 2 && A.descartados === 1 && A.post === 80, 'agregación de registros');
ok(X.RA.length === 4 && X.TEMAS.every(t => t.ra.every(x => X.RA.some(r => r.id === x))), 'temas enlazados a los RA de la guía');
console.log(fallos ? fallos + ' FALLOS' : 'Todo correcto'); process.exit(fallos ? 1 : 0);
