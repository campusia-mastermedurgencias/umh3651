"""Prueba de la interfaz de umh3651 con Chromium e IA simulada:  AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['acidobase', 'sdra', 'shock', 'rcp', 'endocrino', 'paracetamol']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'acidobase': 'El pH dice si hay acidemia; el anión gap es el sodio menos cloro y bicarbonato; Winter predice la pCO2 esperada y si no encaja hay un trastorno mixto.', 'sdra': 'Se divide la PaO2 por la FiO2 con cortes en 300, 200 y 100; el volumen se calcula con el peso ideal por talla y sexo a 6 ml por kilo.', 'shock': 'Todos tienen hipoperfusión; el gasto cardiaco, las resistencias y las presiones de llenado separan los tipos; hay que tratar la causa.', 'rcp': 'En la fibrilación ventricular la adrenalina va tras la tercera descarga con amiodarona 300 y luego 150; en asistolia cuanto antes y cada 3 a 5 minutos.', 'endocrino': 'La cetoacidosis pide glucosa, acidosis y cetonas, con gravedad por pH y bicarbonato; el estado hiperosmolar tiene glucosa por encima de 600 y osmolalidad alta.', 'paracetamol': 'El nivel se mide a partir de las 4 h porque la absorción no ha terminado; la línea baja a la mitad cada 4 horas y por encima se da acetilcisteína.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en qué protege cada elemento del diseño. ' + FUGA + ' ¿Qué harías primero?')
async def axe(p, donde):
    await p.wait_for_timeout(600)                                         # fin de la transición de entrada
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('español por defecto', await p.evaluate('LANG') == 'es'); check('no faltan traducciones', await h.faltan_traducciones() == [], str(await h.faltan_traducciones()))
        check('ocho autores, cinco con ORCID enlazado', await p.locator('.fa-autor').count() == 8 and await p.locator('.fa-autor a.fa-orcid').count() == 5); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # todo lo que sigue, sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '
            setv = lambda k, v: p.evaluate(f"(()=>{{const i=document.querySelector('{S}[data-k={k}]');i.value={v};i.dispatchEvent(new Event('input'))}})()")
            setv = lambda k, v: p.evaluate(f"(()=>{{const i=document.querySelector('{S}[data-k={k}]');i.value={v};i.dispatchEvent(new Event('input'))}})()")
            if l == 'acidobase':
                tx = await p.inner_text('#abOut'); check('gasometría normal: pH 7,4 y anión gap 12', 'pH normal' in tx and '12 mEq/L' in tx, tx)
                await setv('hco3', 10); tx = await p.inner_text('#abOut'); check('bicarbonato 10 con pCO2 40 → acidosis metabólica con AG 26 y acidosis respiratoria asociada', 'Acidosis metabólica' in tx and '26 mEq/L' in tx and 'respiratoria asociada' in tx, tx)
                await setv('pco2', 23); check('pCO2 23 → compensación adecuada', 'adecuada' in await p.inner_text('#abOut'))
            elif l == 'sdra':
                tx = await p.inner_text('#rOut'); check('PaO2 90 y FiO2 60 → 150 moderado; hombre de 170 cm → 396 mL', '150' in tx and 'Moderado' in tx and '396 mL' in tx, tx)
                await setv('fio2', 30); check('FiO2 30 → 300, leve', 'Leve' in await p.inner_text('#rOut'))
            elif l == 'shock':
                tx = await p.inner_text('#shOut'); check('perfil inicial → hipovolémico; PAM 62', 'Hipovolémico' in tx and '62 mmHg' in tx, tx)
                await p.click(S + '[data-k=llenado][data-v=alto]'); check('llenado alto → obstructivo', 'Obstructivo' in await p.inner_text('#shOut'))
                await p.click(S + '[data-k=vi][data-v=reducida]'); check('contractilidad reducida → cardiogénico', 'Cardiogénico' in await p.inner_text('#shOut'))
            elif l == 'rcp':
                await p.click(S + '[data-rit=fv]'); tx = await p.inner_text(S + '.fa-via'); check('tercera FV → descarga, adrenalina y amiodarona 300', 'amiodarona 300 mg' in tx and 'Ciclo 3' in tx, tx)
                rd = await p.evaluate("[...document.querySelectorAll('#sim-rcp .fa-read b')].map(b=>b.textContent).join('|')"); check('contadores: 3 descargas, 1 mg de adrenalina y 300 mg de amiodarona', rd == '3|1 mg|300 mg', rd)
                await p.click('#rcpBorra'); await p.click(S + '[data-rit=asis]'); check('asistolia → adrenalina cuanto antes', 'Adrenalina 1 mg y RCP' in await p.inner_text(S + '.fa-via'))
            elif l == 'endocrino':
                check('glucosa 420, pH 7,15 y bicarbonato 12 → cetoacidosis moderada', 'moderada' in await p.inner_text(S + '.fa-via-fin'))
                await setv('ph', 6.95); check('pH 6,95 → grave', 'grave' in await p.inner_text(S + '.fa-via-fin'))
                await p.click(S + '[data-k=cet][data-v="0"]'); await setv('gluc', 900); await setv('ph', 7.38); await setv('hco3', 22); await setv('na', 150)
                tx = await p.inner_text('#eOut'); check('glucosa 900 sin cetonas ni acidosis → hiperosmolar, 350 mOsm/kg', 'hiperosmolar' in tx and '350' in tx, tx)
            elif l == 'paracetamol':
                tx = await p.inner_text('#pOut'); check('8 h y 90 mg/L → línea 75, acetilcisteína', '75 mg/L' in tx and 'Acetilcisteína' in tx, tx)
                await setv('n', 60); check('60 mg/L → por debajo de la línea', 'Por debajo' in await p.inner_text('#pOut'))
                await setv('h', 2); check('a las 2 h → esperar', 'Esperar' in await p.inner_text('#pOut'))
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL.get(l, 'Porque hay riesgo inmediato y cada minuto de tiempo cuenta, el sistema y los recursos deben ajustarse.')); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            check(f'{l}: detecta conceptos', await p.locator(f'#exc-{l} .fa-chip.ok').count() >= 1); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):                                          # acierta seis retos
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('36 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 6)
        # examen
        await p.evaluate('go(HEX)'); await p.click('#exIni'); await cap('examen'); await axe(p, 'examen')
        for i in range(30):
            okk = await p.evaluate("preguntaEx(S.examen.qs[S.examen.resp.length]).ok")
            if i < 15: await p.click(f'[data-ex="{okk}"]'); await p.click('#exOk')
            elif i < 23: await p.click(f'[data-ex="{(okk+1)%4}"]'); await p.click('#exOk')
            else: await p.click('#exBl')
            if i == 10: await p.wait_for_timeout(500); await p.reload(); await p.wait_for_timeout(500); await p.evaluate('go(HEX)'); check('el examen continúa tras recargar', await p.evaluate('S.examen.resp.length') == 11)
        check('nota: 15 bien, 8 mal, 7 en blanco = 4,33', '4,33' in await p.inner_text('#exNota'), await p.inner_text('#exNota')); await cap('nota'); await axe(p, 'nota')
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('shock');L0.cur={reto:nuevoReto('shock','tipo',77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('shock'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('shock').cur.reto)") + '.'
        await p.fill('#tin-shock', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-shock [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.shock&&S.tutor.shock.msgs.length===2")
        tx = await p.inner_text('#tmsgs-shock'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'cada elemento del diseño' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor tiene prohibido orientar casos reales', 'paciente real' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx or '∞' in tx: mal.append(i)
                if l == 'en' and any(w in tx for w in (' paciente', 'Laboratorio', 'Siguiente', ' fármaco', 'Dosis ', 'Elige')): mal.append((i, [w for w in (' paciente', 'Laboratorio', 'Siguiente', ' fármaco', 'Dosis ', 'Elige') if w in tx]))
            check(f'todas las pantallas en {l}', not mal, str(mal)); check(f'sin huecos de traducción ({l})', await h.faltan_traducciones() == [])
        await h.idioma('en'); await p.evaluate("go(hubDe('paracetamol'))"); await cap('en_paracetamol'); await h.idioma('es')
        # móvil
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            if i in (0, 3, 4, 7): await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO'))
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
