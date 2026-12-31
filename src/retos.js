/* ══ Retos de los 6 laboratorios de umh3651: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };

/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {acidobase: ['primario', 'ag', 'winter', 'comp', 'afirma'], sdra: ['pafi', 'berlin', 'vt', 'afirma'], shock: ['tipo', 'causa', 'pam', 'afirma'],
  rcp: ['ciclo', 'desf', 'adr', 'afirma'], endocrino: ['dx', 'osm', 'afirma'], paracetamol: ['linea', 'decision', 'dosis', 'afirma']};
/* tema del programa que trabaja cada plantilla */
const _T = (lab, tema) => Object.fromEntries(['pre', ...PLANTILLAS[lab]].map(p => [p, tema]));
const TEMA_PL = {acidobase: _T('acidobase', 'A1'), sdra: _T('sdra', 'R1'), shock: _T('shock', 'S1'), rcp: _T('rcp', 'V1'), endocrino: _T('endocrino', 'E1'), paracetamol: _T('paracetamol', 'T1')};

const tpl = (t, ...a) => ({t, a});                        // plantilla anidada: se rellena al pintar
const VF = v => v ? LABS.meta.vf.v : LABS.meta.vf.f;
const lista = (txts, vacio) => txts.length ? {j: txts} : vacio;
const minus1 = x => ({j: [x]});
function deBanco(r, banco, cats, n = 4, por = null) {
  const x = elige(r, banco), otras = mezcla(Object.keys(cats).filter(k => k !== x.k), r).slice(0, n - 1);
  return {tipo: 'om', ...om(r, cats[x.k], otras.map(k => cats[k])), a: [x.txt], solA: [x.txt, cats[x.k], por ? x[por] : ''], clave: [cats[x.k]], data: {i: banco.indexOf(x), k: x.k}};
}
const deAfirma = (r, lista) => { const x = elige(r, lista); return {tipo: 'vf', ok: x.v, a: [x.txt], solA: [x.txt, VF(x.v), x.por], clave: [], data: {i: lista.indexOf(x)}}; };
const dePre = (r, ops) => ({tipo: 'om', ...om(r, ops[0], ops.slice(1)), solA: [ops[0]], clave: [ops[0]]});
const deCats = (r, cats, k) => ({tipo: 'om', ...om(r, cats[k], Object.keys(cats).filter(x => x !== k).map(x => cats[x]).slice(0, 3)), solA: [cats[k]], clave: [cats[k]]});
const ph2 = x => num2(redondea(x, 2));

/* gasometría coherente con el trastorno pedido (pH con la ecuación de Henderson-Hasselbalch) */
const phHH = (pco2, hco3) => 6.1 + Math.log10(hco3 / (0.03 * pco2));
function gasometria(r) {
  const k = elige(r, ['acMet', 'acResp', 'alcMet', 'alcResp']);
  for (let i = 0; i < 300; i++) {
    let pco2, hco3;
    if (k === 'acMet') { hco3 = entre(r, 6, 19); pco2 = redondea(winter(hco3) + entre(r, -2, 2), 0); }
    if (k === 'acResp') { pco2 = entre(r, 50, 80); hco3 = entre(r, 23, 30); }
    if (k === 'alcMet') { hco3 = entre(r, 29, 40); pco2 = entre(r, 40, 50); }
    if (k === 'alcResp') { pco2 = entre(r, 22, 33); hco3 = entre(r, 18, 24); }
    const ph = redondea(phHH(pco2, hco3), 2);
    if (trastornoPrimario(ph, pco2, hco3) === k) return {k, ph, pco2, hco3};
  }
  return {k: 'acMet', ph: 7.21, pco2: 24, hco3: 10};
}
function secuenciaRCP(r, n) { const R = Object.keys(LABS.rcp.ritmos), w = r() < 0.7 ? ['fv', 'tvsp'] : ['asis', 'aesp']; const out = []; for (let i = 0; i < n; i++) out.push(r() < 0.75 ? elige(r, w) : elige(r, R)); return out; }

const GEN = {
  acidobase: {
    pre: r => dePre(r, LABS.acidobase.preOps),
    primario: r => { const g = gasometria(r); return {...deCats(r, LABS.acidobase.trastornos, g.k), a: [tpl(LABS.acidobase.gasTxt, ph2(g.ph), g.pco2, g.hco3)], data: g}; },
    ag: r => { const na = entre(r, 130, 148), hco3 = entre(r, 8, 26), cl = na - hco3 - entre(r, 6, 28), v = anionGap(na, cl, hco3); return {tipo: 'num', ok: v, tolAbs: 0, unidad: 'mEq/L', a: [tpl(LABS.acidobase.agTxt, na, cl, hco3)], solA: [na, cl, hco3, v], numeros: [v], data: {na, cl, hco3}}; },
    winter: r => { const h = entre(r, 5, 20), v = winter(h); return {tipo: 'num', ok: v, tolAbs: 0.5, unidad: 'mmHg', a: [tpl(LABS.acidobase.winterTxt, h)], solA: [h, num2(v)], numeros: [v], data: {h}}; },
    comp: r => { const h = entre(r, 6, 18), k = elige(r, ['adecuada', 'acResp', 'alcResp']), w = winter(h), p = k === 'adecuada' ? Math.round(w + entre(r, -1, 1)) : k === 'acResp' ? Math.round(w + entre(r, 5, 14)) : Math.round(w - entre(r, 5, 9));
      const kk = compWinter(p, h), C = LABS.acidobase.comp; return {...deCats(r, C, kk), a: [tpl(LABS.acidobase.compTxt, h, p)], data: {h, p, k: kk}}; },
    afirma: r => deAfirma(r, LABS.acidobase.afirma)
  },
  sdra: {
    pre: r => dePre(r, LABS.sdra.preOps),
    pafi: r => { const p = entre(r, 50, 120), f = elige(r, [30, 40, 50, 60, 70, 80, 100]), v = Math.round(pafi(p, f)); return {tipo: 'num', ok: v, tolAbs: 1, unidad: '', a: [tpl(LABS.sdra.pafiTxt, p, f)], solA: [p, num2(f / 100), v], numeros: [v], data: {p, f}}; },
    berlin: r => { const p = entre(r, 50, 140), f = elige(r, [30, 40, 50, 60, 80, 100]), v = Math.round(pafi(p, f)), k = berlin(pafi(p, f)), G = LABS.sdra.gravedades; return {...deCats(r, G, k), a: [tpl(LABS.sdra.berlinTxt, p, f)], solA: [v, G[k]], data: {p, f, k}}; },
    vt: r => { const m = r() < 0.5, h = entre(r, 150, 195), pbw = redondea(pesoIdeal(h, m), 1), v = Math.round(6 * pbw); return {tipo: 'num', ok: v, tolAbs: 5, unidad: 'mL', a: [tpl(LABS.sdra.vtTxt, LABS.sdra.sexos[m ? 'm' : 'h'], h)], solA: [num2(pbw), v], numeros: [v], data: {m, h}}; },
    afirma: r => deAfirma(r, LABS.sdra.afirma)
  },
  shock: {
    pre: r => dePre(r, LABS.shock.preOps),
    tipo: r => { const S = LABS.shock, k = elige(r, Object.keys(S.perfiles)), p = S.perfiles[k].s, V = S.variables;
      return {tipo: 'om', ...om(r, S.perfiles[k].t, Object.keys(S.perfiles).filter(x => x !== k).map(x => S.perfiles[x].t)), a: [tpl(S.perfilTxt, V.gc.v[p.gc], V.rvs.v[p.rvs], V.llenado.v[p.llenado], V.vi.v[p.vi])], solA: [S.perfiles[k].t], clave: [S.perfiles[k].t], data: {k}}; },
    causa: r => deBanco(r, LABS.shock.causas, Object.fromEntries(Object.keys(LABS.shock.perfiles).map(k => [k, LABS.shock.perfiles[k].t]))),
    pam: r => { const s = entre(r, 14, 30) * 5, d = entre(r, 7, 18) * 5, v = Math.round(pam(s, Math.min(d, s - 20))), dd = Math.min(d, s - 20); return {tipo: 'num', ok: v, tolAbs: 1, unidad: 'mmHg', a: [tpl(LABS.shock.pamTxt, s, dd)], solA: [s, dd, v], numeros: [v], data: {s, d: dd}}; },
    afirma: r => deAfirma(r, LABS.shock.afirma)
  },
  rcp: {
    pre: r => dePre(r, LABS.rcp.preOps),
    ciclo: r => { const R = LABS.rcp, n = entre(r, 2, 7), seq = secuenciaRCP(r, n), k = claveAccion(accionesRCP(seq)[n - 1]), A = R.acciones, otras = mezcla(Object.keys(A).filter(x => x !== k), r).slice(0, 3);
      return {tipo: 'om', ...om(r, A[k], otras.map(x => A[x])), a: [tpl(R.cicloTxt, lista(seq.map(x => R.ritmos[x])), n)], solA: [A[k]], clave: [A[k]], data: {seq, k}}; },
    desf: r => { const k = elige(r, Object.keys(LABS.rcp.ritmos)), ok = DESF.includes(k); return {tipo: 'vf', ok, a: [LABS.rcp.ritmos[k]], solA: [VF(ok)], clave: [], data: {k}}; },
    adr: r => { const R = LABS.rcp, seq = secuenciaRCP(r, entre(r, 3, 8)), v = accionesRCP(seq).filter(a => a.adrenalina).length; return {tipo: 'num', ok: v, tolAbs: 0, unidad: '', a: [tpl(R.adrTxt, lista(seq.map(x => R.ritmos[x])))], solA: [v], numeros: [v], data: {seq}}; },
    afirma: r => deAfirma(r, LABS.rcp.afirma)
  },
  endocrino: {
    pre: r => dePre(r, LABS.endocrino.preOps),
    dx: r => { const E = LABS.endocrino, k = elige(r, Object.keys(E.diagnosticos)); let c;
      for (let i = 0; i < 300; i++) {
        if (k === 'ehh') c = {gluc: entre(r, 62, 120) * 10, ph: entre(r, 731, 742) / 100, hco3: entre(r, 19, 26), cetonas: false, na: entre(r, 138, 160)};
        else c = {gluc: entre(r, 26, 60) * 10, ph: k === 'cadLeve' ? entre(r, 725, 730) / 100 : k === 'cadModerada' ? entre(r, 700, 724) / 100 : entre(r, 680, 699) / 100, hco3: k === 'cadLeve' ? entre(r, 15, 18) : k === 'cadModerada' ? entre(r, 10, 14) : entre(r, 4, 9), cetonas: true, na: entre(r, 128, 145)};
        if (crisisHiper(c) === k) break;
      }
      return {...deCats(r, E.diagnosticos, k), a: [tpl(E.caso, c.gluc, ph2(c.ph), c.hco3, c.na, c.cetonas ? E.cetonas.si : E.cetonas.no)], data: {...c, k}}; },
    osm: r => { const na = entre(r, 125, 160), g = entre(r, 10, 120) * 10, v = redondea(osmEfectiva(na, g), 1); return {tipo: 'num', ok: v, tolAbs: 1, unidad: 'mOsm/kg', a: [tpl(LABS.endocrino.osmTxt, na, g)], solA: [na, g, num2(v)], numeros: [v], data: {na, g}}; },
    afirma: r => deAfirma(r, LABS.endocrino.afirma)
  },
  paracetamol: {
    pre: r => dePre(r, LABS.paracetamol.preOps),
    linea: r => { const h = entre(r, 4, 24), v = redondea(lineaParacetamol(h), 1); return {tipo: 'num', ok: v, tolAbs: Math.max(1, redondea(v * 0.02, 1)), unidad: 'mg/L', a: [tpl(LABS.paracetamol.lineaTxt, h)], solA: [num2(v)], numeros: [v], data: {h}}; },
    decision: r => { const P = LABS.paracetamol, k = elige(r, ['esperar', 'nac', 'no', 'fuera']); let h, n;
      if (k === 'esperar') { h = entre(r, 1, 3); n = entre(r, 40, 250); } else if (k === 'fuera') { h = entre(r, 26, 40); n = entre(r, 5, 60); }
      else { h = entre(r, 4, 20); const L = lineaParacetamol(h); n = k === 'nac' ? Math.round(L * (1.1 + r())) : Math.max(5, Math.round(L * (0.3 + 0.55 * r()))); }
      const kk = decisionParacetamol(h, n); return {...deCats(r, P.decisiones, kk), a: [tpl(P.casoTxt, h, n)], data: {h, n, k: kk}}; },
    dosis: r => { const kg = entre(r, 10, 20) * 5, c = entre(r, 5, 30), v = Math.round(c * 1000 / kg); return {tipo: 'num', ok: v, tolAbs: 1, unidad: 'mg/kg', a: [tpl(LABS.paracetamol.dosisTxt, kg, c)], solA: [c * 1000, kg, v], numeros: [v], data: {kg, c}}; },
    afirma: r => deAfirma(r, LABS.paracetamol.afirma)
  }
};

/* ── Simulacro con el formato de la guía: n preguntas de 4 opciones, todas distintas y repartidas entre los temas ── */
const PL_EXAMEN = () => Object.keys(PLANTILLAS).flatMap(l => PLANTILLAS[l].map(p => [l, p])).filter(([l, p]) => { const g = nuevoReto(l, p, 1); return g.tipo === 'om' && g.opc.length === 4; });
function generaExamen(seed, n = 40) {
  const r = prng(seed), pls = PL_EXAMEN(), labs = [...new Set(pls.map(x => x[0]))], vistos = new Set(), out = []; let i = 0, fallos = 0;
  while (out.length < n && fallos < 4000) {
    const l = labs[i % labs.length], mias = pls.filter(x => x[0] === l), [, p] = elige(r, mias), q = nuevoReto(l, p, Math.floor(r() * 4294967295)), k = l + p + JSON.stringify(q.a) + (q.a.length ? '' : JSON.stringify(q.opc[q.ok]));
    if (vistos.has(k)) { fallos++; if (fallos % 25 === 0) i++; continue; } vistos.add(k); out.push({lab: l, pl: p, seed: q.seed}); i++;
  }
  return mezcla(out, r);
}

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh3651-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh3651-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh3651)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento, examen'],
  ['eventos[].lab', 'texto', 'Laboratorio (acidobase, sdra, shock, rcp, endocrino, paracetamol)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (A1, R1, S1, V1, E1, T1)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['eventos[].nota', 'número', 'Nota del simulacro sobre 10 (solo en «examen»)'], ['eventos[].n', 'entero', 'Preguntas del simulacro'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, gasometria, secuenciaRCP, generaExamen, PL_EXAMEN, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
