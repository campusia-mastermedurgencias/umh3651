/* Pruebas del núcleo contra valores conocidos:  node tests/nucleo_test.cjs */
const N = require('../src/nucleo.js'); let f = 0; const ok = (c, m) => { if (!c) f++; console.log(c ? '✓' : '✕', m); };
const cerca = (a, b, t = 1e-6) => Math.abs(a - b) <= t;
/* ácido-base */
ok(N.trastornoPrimario(7.21, 24, 10) === 'acMet' && N.trastornoPrimario(7.25, 60, 26) === 'acResp' && N.trastornoPrimario(7.52, 45, 36) === 'alcMet' && N.trastornoPrimario(7.50, 28, 22) === 'alcResp' && N.trastornoPrimario(7.40, 40, 24) === 'normal', 'trastorno primario en los cuatro casos y pH normal');
ok(N.anionGap(140, 104, 12) === 24 && N.agElevado(13) && !N.agElevado(12), 'anión gap 140 − (104 + 12) = 24');
ok(N.winter(10) === 23 && N.compWinter(23, 10) === 'adecuada' && N.compWinter(30, 10) === 'acResp' && N.compWinter(16, 10) === 'alcResp', 'Winter: 23 ± 2 con bicarbonato 10');
/* distrés */
ok(N.pafi(90, 60) === 150 && N.berlin(301) === 'no' && N.berlin(300) === 'leve' && N.berlin(200) === 'moderado' && N.berlin(100) === 'grave', 'PaO2/FiO2 y cortes de Berlín');
ok(cerca(N.pesoIdeal(175, false), 70.566, 1e-3) && cerca(N.pesoIdeal(165, true), 56.966, 1e-3) && Math.round(N.vtProtector(175, false)) === 423, 'peso ideal y 6 mL/kg: 423 mL para un hombre de 175 cm');
/* shock */
ok(N.pam(120, 60) === 80 && N.tipoShock({a: {s: {x: 1}}}, {x: 1}) === 'a' && N.tipoShock({a: {s: {x: 1}}}, {x: 2}) === 'ninguno', 'PAM y reconocimiento de perfiles');
/* soporte vital */
const fv = N.accionesRCP(['fv', 'fv', 'fv', 'fv', 'fv', 'fv', 'fv']).map(N.claveAccion);
ok(fv.join() === 'D,D,DAM3,D,DAM1,D,DA', 'FV persistente: adrenalina y amiodarona tras la 3.ª descarga, 150 mg tras la 5.ª, adrenalina en ciclos alternos');
const as = N.accionesRCP(['asis', 'asis', 'asis', 'fv', 'fv', 'fv']).map(N.claveAccion);
ok(as.join() === 'A,R,A,D,DA,DM3', 'asistolia: adrenalina cuanto antes; al pasar a FV se cuentan las descargas: ' + as.join());
/* crisis hiperglucémicas */
const C = (o = {}) => ({gluc: 420, ph: 7.15, hco3: 12, cetonas: true, na: 135, ...o});
ok(N.crisisHiper(C()) === 'cadModerada' && N.crisisHiper(C({ph: 7.28, hco3: 16})) === 'cadLeve' && N.crisisHiper(C({ph: 6.95})) === 'cadGrave' && N.crisisHiper(C({hco3: 9, ph: 7.1})) === 'cadGrave', 'cetoacidosis leve, moderada y grave');
ok(N.crisisHiper({gluc: 900, ph: 7.38, hco3: 22, cetonas: false, na: 150}) === 'ehh' && Math.round(N.osmEfectiva(150, 900)) === 350 && N.crisisHiper(C({cetonas: false})) === 'ninguna', 'estado hiperosmolar: osmolalidad 350 y sin cetonas no hay cetoacidosis');
/* paracetamol */
ok(N.lineaParacetamol(4) === 150 && N.lineaParacetamol(8) === 75 && cerca(N.lineaParacetamol(12), 37.5) && N.decisionParacetamol(8, 90) === 'nac' && N.decisionParacetamol(8, 60) === 'no' && N.decisionParacetamol(2, 300) === 'esperar' && N.decisionParacetamol(30, 20) === 'fuera', 'nomograma: 150, 75 y 37,5 mg/L; decisiones');
/* comunes */
ok(Math.abs(N.notaExamen([true, true, false, null]).nota - 10 * 1.75 / 4) < 1e-9, 'nota del simulacro: +1, −0,25 y 0');
const ev = N.bkt(0.2, true, 0.25); ok(ev > 0.2 && N.bkt(0.2, false, 0.25) < ev && N.conOlvido(0.9, 14) < 0.9, 'dominio: sube al acertar y baja con el tiempo');
const fi = N.filtraChivatazo('Piensa en la fórmula. La respuesta es 423 mL. ¿Qué harías tú?', [], [423]); ok(fi.quitadas === 1 && !/423/.test(fi.texto), 'el filtro quita la frase que revela la respuesta');
console.log(f ? f + ' FALLOS' : 'Todo correcto'); process.exit(f ? 1 : 0);
