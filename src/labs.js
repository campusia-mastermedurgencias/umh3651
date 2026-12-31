/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 6 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Los casos son FICTICIOS. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Los casos son ficticios.', 'Teaching content proposed by the development team, pending review by the teaching staff. Cases are fictional.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. Os casos são fictícios.'),
    modelo: _('Para aprender, no para atender: no sustituye a los protocolos de tu servicio ni al juicio clínico.', 'For learning, not for patient care: it does not replace your service’s protocols or clinical judgement.', 'Para aprender, não para atender: não substitui os protocolos do seu serviço nem o juízo clínico.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },

  /* ── 1 · Gasometría ── */
  acidobase: {
    ciclo: {
      experimenta: _('Baja el bicarbonato con la pCO2 fija y mira el pH; después ajusta la pCO2 hasta la que predice Winter. Cambia el cloro y mira el anión gap.', 'Lower bicarbonate with fixed pCO2 and watch the pH; then adjust pCO2 to the one predicted by Winter. Change chloride and watch the anion gap.', 'Baixe o bicarbonato com a pCO2 fixa e veja o pH; depois ajuste a pCO2 à prevista por Winter. Mude o cloro e veja o anion gap.'),
      explica: _('Explica cómo identificas el trastorno primario, qué aporta el anión gap y cómo sabes con la fórmula de Winter si la compensación respiratoria es adecuada.', 'Explain how you identify the primary disorder, what the anion gap adds and how Winter’s formula tells you whether respiratory compensation is adequate.', 'Explique como identifica o distúrbio primário, o que acrescenta o anion gap e como sabe com a fórmula de Winter se a compensação respiratória é adequada.'),
      conceptos: [
        {id: 'ph', txt: _('el pH marca acidemia o alcalemia', 'pH marks acidaemia or alkalaemia', 'o pH marca acidemia ou alcalemia'), sin: _(['ph', 'acidemia', 'alcalemia', '7,35', '7.35'], ['ph', 'acidaemia', 'acidemia', 'alkal', '7.35'], ['ph', 'acidemia', 'alcalemia', '7,35'])},
        {id: 'ag', txt: _('anión gap = Na − (Cl + HCO3)', 'anion gap = Na − (Cl + HCO3)', 'anion gap = Na − (Cl + HCO3)'), sin: _(['anion', 'anión', 'gap', 'cloro'], ['anion', 'gap', 'chloride'], ['anião', 'anion', 'gap', 'cloro'])},
        {id: 'winter', txt: _('Winter: 1,5 × HCO3 + 8', 'Winter: 1.5 × HCO3 + 8', 'Winter: 1,5 × HCO3 + 8'), sin: _(['winter', '1,5', '1.5', 'esperada'], ['winter', '1.5', 'expected'], ['winter', '1,5', 'esperada'])},
        {id: 'mixto', txt: _('si no encaja, trastorno mixto', 'if it does not fit, mixed disorder', 'se não encaixa, distúrbio misto'), sin: _(['mixto', 'asociad', 'añadid'], ['mixed', 'additional', 'concomitant'], ['misto', 'associad'])}
      ]
    },
    trastornos: {
      acMet: _('Acidosis metabólica', 'Metabolic acidosis', 'Acidose metabólica'), acResp: _('Acidosis respiratoria', 'Respiratory acidosis', 'Acidose respiratória'),
      alcMet: _('Alcalosis metabólica', 'Metabolic alkalosis', 'Alcalose metabólica'), alcResp: _('Alcalosis respiratoria', 'Respiratory alkalosis', 'Alcalose respiratória')
    },
    otros: {normal: _('pH normal', 'Normal pH', 'pH normal'), otro: _('Patrón no típico: revisa los valores', 'Atypical pattern: check the values', 'Padrão atípico: reveja os valores')},
    comp: {adecuada: _('Compensación respiratoria adecuada', 'Adequate respiratory compensation', 'Compensação respiratória adequada'), acResp: _('pCO2 más alta de lo esperado: acidosis respiratoria asociada', 'pCO2 higher than expected: concomitant respiratory acidosis', 'pCO2 mais alta do que o esperado: acidose respiratória associada'), alcResp: _('pCO2 más baja de lo esperado: alcalosis respiratoria asociada', 'pCO2 lower than expected: concomitant respiratory alkalosis', 'pCO2 mais baixa do que o esperado: alcalose respiratória associada')},
    gasTxt: _('Gasometría arterial: pH {0}, pCO2 {1} mmHg, bicarbonato {2} mEq/L. ¿Cuál es el trastorno primario?', 'Arterial blood gas: pH {0}, pCO2 {1} mmHg, bicarbonate {2} mEq/L. What is the primary disorder?', 'Gasometria arterial: pH {0}, pCO2 {1} mmHg, bicarbonato {2} mEq/L. Qual é o distúrbio primário?'),
    agTxt: _('Sodio {0}, cloro {1} y bicarbonato {2} mEq/L. ¿Cuánto vale el anión gap?', 'Sodium {0}, chloride {1} and bicarbonate {2} mEq/L. What is the anion gap?', 'Sódio {0}, cloro {1} e bicarbonato {2} mEq/L. Quanto vale o anion gap?'),
    winterTxt: _('Acidosis metabólica con bicarbonato de {0} mEq/L. ¿Qué pCO2 predice la fórmula de Winter, en mmHg?', 'Metabolic acidosis with bicarbonate of {0} mEq/L. What pCO2 does Winter’s formula predict, in mmHg?', 'Acidose metabólica com bicarbonato de {0} mEq/L. Que pCO2 prevê a fórmula de Winter, em mmHg?'),
    compTxt: _('Acidosis metabólica con bicarbonato de {0} mEq/L y pCO2 de {1} mmHg. ¿Cómo es la respuesta respiratoria?', 'Metabolic acidosis with bicarbonate of {0} mEq/L and pCO2 of {1} mmHg. What is the respiratory response?', 'Acidose metabólica com bicarbonato de {0} mEq/L e pCO2 de {1} mmHg. Como é a resposta respiratória?'),
    afirma: [
      {v: true, txt: _('Un anión gap elevado en una acidosis metabólica orienta a la acumulación de ácidos como el láctico o los cetoácidos.', 'A raised anion gap in metabolic acidosis points to accumulation of acids such as lactate or ketoacids.', 'Um anion gap elevado numa acidose metabólica orienta para a acumulação de ácidos como o lático ou os cetoácidos.'), por: _('Son aniones que no se miden en el ionograma.', 'They are anions not measured in the electrolyte panel.', 'São aniões que não se medem no ionograma.')},
      {v: false, txt: _('En la acidosis metabólica, una pCO2 normal indica una compensación adecuada.', 'In metabolic acidosis, a normal pCO2 indicates adequate compensation.', 'Na acidose metabólica, uma pCO2 normal indica uma compensação adequada.'), por: _('Debería bajar: una pCO2 normal sugiere una acidosis respiratoria asociada.', 'It should fall: a normal pCO2 suggests concomitant respiratory acidosis.', 'Deveria baixar: uma pCO2 normal sugere uma acidose respiratória associada.')},
      {v: true, txt: _('La fórmula de Winter predice la pCO2 esperada como 1,5 × bicarbonato + 8, con un margen de ± 2.', 'Winter’s formula predicts the expected pCO2 as 1.5 × bicarbonate + 8, with a margin of ± 2.', 'A fórmula de Winter prevê a pCO2 esperada como 1,5 × bicarbonato + 8, com margem de ± 2.'), por: _('Sirve solo en la acidosis metabólica.', 'It is only valid in metabolic acidosis.', 'Só serve na acidose metabólica.')},
      {v: false, txt: _('Un pH normal descarta cualquier trastorno ácido-base.', 'A normal pH rules out any acid-base disorder.', 'Um pH normal exclui qualquer distúrbio ácido-base.'), por: _('Dos trastornos opuestos pueden dar un pH normal.', 'Two opposing disorders can give a normal pH.', 'Dois distúrbios opostos podem dar um pH normal.')},
      {v: true, txt: _('Con hipoalbuminemia, el anión gap medido infravalora el real.', 'With hypoalbuminaemia, the measured anion gap underestimates the true one.', 'Com hipoalbuminemia, o anion gap medido subestima o real.'), por: _('La albúmina es el principal anión no medido.', 'Albumin is the main unmeasured anion.', 'A albumina é o principal anião não medido.')}
    ],
    preOps: [_('Acidosis metabólica con alcalosis respiratoria asociada', 'Metabolic acidosis with concomitant respiratory alkalosis', 'Acidose metabólica com alcalose respiratória associada'), _('Acidosis metabólica bien compensada', 'Well-compensated metabolic acidosis', 'Acidose metabólica bem compensada'), _('Alcalosis respiratoria pura', 'Pure respiratory alkalosis', 'Alcalose respiratória pura')],
    retos: {
      pre: {enun: _('pH 7,38, bicarbonato 10 mEq/L y pCO2 de 16 mmHg en una intoxicación por salicilatos. ¿Qué tiene?', 'pH 7.38, bicarbonate 10 mEq/L and pCO2 16 mmHg in salicylate poisoning. What does the patient have?', 'pH 7,38, bicarbonato 10 mEq/L e pCO2 de 16 mmHg numa intoxicação por salicilatos. O que tem?'),
        pistas: [_('Winter predice 1,5 × 10 + 8 = 23 ± 2.', 'Winter predicts 1.5 × 10 + 8 = 23 ± 2.', 'Winter prevê 1,5 × 10 + 8 = 23 ± 2.')], sol: _('{0}: la pCO2 está muy por debajo de la esperada.', '{0}: the pCO2 is far below the expected value.', '{0}: a pCO2 está muito abaixo da esperada.')},
      primario: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Primero el pH; después, qué valor explica su dirección.', 'First the pH; then which value explains its direction.', 'Primeiro o pH; depois, que valor explica a sua direção.')], sol: _('{0}.', '{0}.', '{0}.')},
      ag: {enun: _('{0}', '{0}', '{0}'), pistas: [_('AG = Na − (Cl + HCO3).', 'AG = Na − (Cl + HCO3).', 'AG = Na − (Cl + HCO3).')], sol: _('{0} − ({1} + {2}) = {3} mEq/L.', '{0} − ({1} + {2}) = {3} mEq/L.', '{0} − ({1} + {2}) = {3} mEq/L.')},
      winter: {enun: _('{0}', '{0}', '{0}'), pistas: [_('1,5 × bicarbonato + 8.', '1.5 × bicarbonate + 8.', '1,5 × bicarbonato + 8.')], sol: _('1,5 × {0} + 8 = {1} mmHg.', '1.5 × {0} + 8 = {1} mmHg.', '1,5 × {0} + 8 = {1} mmHg.')},
      comp: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Compara la pCO2 con la de Winter ± 2.', 'Compare the pCO2 with Winter’s ± 2.', 'Compare a pCO2 com a de Winter ± 2.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa el pH, el anión gap y la compensación.', 'Go over pH, anion gap and compensation.', 'Reveja o pH, o anion gap e a compensação.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 2 · Distrés respiratorio agudo ── */
  sdra: {
    ciclo: {
      experimenta: _('Sube la FiO2 con la misma PaO2 y mira cómo baja el cociente. Después cambia la talla y el sexo y mira el volumen corriente.', 'Raise the FiO2 with the same PaO2 and watch the ratio fall. Then change height and sex and watch the tidal volume.', 'Suba a FiO2 com a mesma PaO2 e veja como desce a razão. Depois mude a altura e o sexo e veja o volume corrente.'),
      explica: _('Explica cómo se clasifica la gravedad del distrés por la PaO2/FiO2 y por qué el volumen corriente se calcula con el peso ideal y no con el real.', 'Explain how ARDS severity is classified by PaO2/FiO2 and why the tidal volume is calculated with predicted rather than actual weight.', 'Explique como se classifica a gravidade pela PaO2/FiO2 e porque o volume corrente se calcula com o peso ideal e não com o real.'),
      conceptos: [
        {id: 'pafi', txt: _('PaO2 ÷ FiO2', 'PaO2 ÷ FiO2', 'PaO2 ÷ FiO2'), sin: _(['pao2', 'fio2', 'cociente', 'pafi'], ['pao2', 'fio2', 'ratio', 'p/f'], ['pao2', 'fio2', 'razão', 'pafi'])},
        {id: 'cortes', txt: _('cortes 300, 200 y 100', 'cut-offs 300, 200 and 100', 'cortes 300, 200 e 100'), sin: _(['300', '200', '100'], ['300', '200', '100'], ['300', '200', '100'])},
        {id: 'ideal', txt: _('peso ideal según talla y sexo', 'predicted weight from height and sex', 'peso ideal segundo altura e sexo'), sin: _(['ideal', 'talla', 'altura', 'sexo'], ['predicted', 'ideal', 'height', 'sex'], ['ideal', 'altura', 'sexo'])},
        {id: 'seis', txt: _('6 mL/kg y presión meseta ≤ 30', '6 mL/kg and plateau ≤ 30', '6 mL/kg e pressão de planalto ≤ 30'), sin: _(['6 ml', 'meseta', '30', 'protect'], ['6 ml', 'plateau', '30', 'protect'], ['6 ml', 'planalto', '30', 'protet'])}
      ]
    },
    gravedades: {no: _('No cumple el criterio de oxigenación (más de 300)', 'Does not meet the oxygenation criterion (above 300)', 'Não cumpre o critério de oxigenação (mais de 300)'), leve: _('Leve (200 a 300)', 'Mild (200 to 300)', 'Ligeira (200 a 300)'), moderado: _('Moderado (100 a 200)', 'Moderate (100 to 200)', 'Moderada (100 a 200)'), grave: _('Grave (100 o menos)', 'Severe (100 or less)', 'Grave (100 ou menos)')},
    sexos: {h: _('Hombre', 'Man', 'Homem'), m: _('Mujer', 'Woman', 'Mulher')},
    pafiTxt: _('Paciente ventilado con PEEP de 8 cmH2O, PaO2 de {0} mmHg y FiO2 del {1} %. ¿Cuánto vale la PaO2/FiO2?', 'Ventilated patient with PEEP 8 cmH2O, PaO2 {0} mmHg and FiO2 {1} %. What is the PaO2/FiO2?', 'Doente ventilado com PEEP de 8 cmH2O, PaO2 de {0} mmHg e FiO2 de {1} %. Quanto vale a PaO2/FiO2?'),
    berlinTxt: _('Distrés respiratorio con PEEP de 8 cmH2O, PaO2 de {0} mmHg y FiO2 del {1} %. ¿Qué gravedad tiene según Berlín?', 'ARDS with PEEP 8 cmH2O, PaO2 {0} mmHg and FiO2 {1} %. What severity is it according to Berlin?', 'Dificuldade respiratória com PEEP de 8 cmH2O, PaO2 de {0} mmHg e FiO2 de {1} %. Que gravidade tem segundo Berlim?'),
    vtTxt: _('{0} de {1} cm de talla. ¿Qué volumen corriente corresponde a 6 mL/kg de peso ideal, en mL?', '{0}, {1} cm tall. What tidal volume corresponds to 6 mL/kg of predicted body weight, in mL?', '{0} com {1} cm de altura. Que volume corrente corresponde a 6 mL/kg de peso ideal, em mL?'),
    afirma: [
      {v: true, txt: _('La definición de Berlín exige una PEEP o CPAP de al menos 5 cmH2O para clasificar la gravedad.', 'The Berlin definition requires PEEP or CPAP of at least 5 cmH2O to classify severity.', 'A definição de Berlim exige PEEP ou CPAP de pelo menos 5 cmH2O para classificar a gravidade.'), por: _('El cociente cambia mucho con la PEEP.', 'The ratio changes a lot with PEEP.', 'A razão muda muito com a PEEP.')},
      {v: true, txt: _('El volumen corriente protector se calcula con el peso ideal, que depende de la talla y el sexo.', 'The protective tidal volume is calculated from predicted body weight, which depends on height and sex.', 'O volume corrente protetor calcula-se com o peso ideal, que depende da altura e do sexo.'), por: _('El tamaño del pulmón depende de la talla, no del peso real.', 'Lung size depends on height, not actual weight.', 'O tamanho do pulmão depende da altura, não do peso real.')},
      {v: false, txt: _('En el distrés conviene un volumen corriente de 10 a 12 mL/kg para oxigenar mejor.', 'In ARDS a tidal volume of 10 to 12 mL/kg is advisable to improve oxygenation.', 'Na dificuldade respiratória convém um volume corrente de 10 a 12 mL/kg para oxigenar melhor.'), por: _('El ensayo de ARDS Network redujo la mortalidad con 6 mL/kg.', 'The ARDS Network trial reduced mortality with 6 mL/kg.', 'O ensaio da ARDS Network reduziu a mortalidade com 6 mL/kg.')},
      {v: false, txt: _('Una PaO2/FiO2 de 150 corresponde a un distrés leve.', 'A PaO2/FiO2 of 150 corresponds to mild ARDS.', 'Uma PaO2/FiO2 de 150 corresponde a uma dificuldade respiratória ligeira.'), por: _('Entre 100 y 200 es moderado.', 'Between 100 and 200 is moderate.', 'Entre 100 e 200 é moderada.')},
      {v: true, txt: _('En la ventilación protectora se busca una presión meseta de 30 cmH2O o menos.', 'Protective ventilation aims for a plateau pressure of 30 cmH2O or less.', 'Na ventilação protetora procura-se uma pressão de planalto de 30 cmH2O ou menos.'), por: _('Es el límite del protocolo de ARDS Network.', 'It is the limit of the ARDS Network protocol.', 'É o limite do protocolo da ARDS Network.')}
    ],
    preOps: [_('150: distrés moderado', '150: moderate ARDS', '150: dificuldade respiratória moderada'), _('90: distrés grave', '90: severe ARDS', '90: dificuldade respiratória grave'), _('250: distrés leve', '250: mild ARDS', '250: dificuldade respiratória ligeira')],
    retos: {
      pre: {enun: _('Paciente con PEEP de 10, PaO2 de 90 mmHg y FiO2 del 60 %. ¿Qué PaO2/FiO2 tiene y qué gravedad?', 'Patient with PEEP 10, PaO2 90 mmHg and FiO2 60 %. What is the PaO2/FiO2 and the severity?', 'Doente com PEEP de 10, PaO2 de 90 mmHg e FiO2 de 60 %. Que PaO2/FiO2 tem e que gravidade?'),
        pistas: [_('La FiO2 va en tanto por uno: 0,6.', 'FiO2 goes as a fraction: 0.6.', 'A FiO2 vai em fração: 0,6.')], sol: _('{0}: 90 ÷ 0,6 = 150.', '{0}: 90 ÷ 0.6 = 150.', '{0}: 90 ÷ 0,6 = 150.')},
      pafi: {enun: _('{0}', '{0}', '{0}'), pistas: [_('PaO2 ÷ (FiO2 ÷ 100).', 'PaO2 ÷ (FiO2 ÷ 100).', 'PaO2 ÷ (FiO2 ÷ 100).')], sol: _('{0} ÷ {1} = {2}.', '{0} ÷ {1} = {2}.', '{0} ÷ {1} = {2}.')},
      berlin: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Calcula el cociente y busca el tramo: > 300, 200-300, 100-200, ≤ 100.', 'Calculate the ratio and find the band: > 300, 200-300, 100-200, ≤ 100.', 'Calcule a razão e procure a faixa: > 300, 200-300, 100-200, ≤ 100.')], sol: _('PaO2/FiO2 = {0}: {1}.', 'PaO2/FiO2 = {0}: {1}.', 'PaO2/FiO2 = {0}: {1}.')},
      vt: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Peso ideal: 50 (hombres) o 45,5 (mujeres) + 0,91 × (talla − 152,4).', 'Predicted weight: 50 (men) or 45.5 (women) + 0.91 × (height − 152.4).', 'Peso ideal: 50 (homens) ou 45,5 (mulheres) + 0,91 × (altura − 152,4).')], sol: _('Peso ideal {0} kg × 6 = {1} mL.', 'Predicted weight {0} kg × 6 = {1} mL.', 'Peso ideal {0} kg × 6 = {1} mL.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa los cortes de Berlín y la ventilación protectora.', 'Go over the Berlin cut-offs and protective ventilation.', 'Reveja os cortes de Berlim e a ventilação protetora.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 3 · Shock: perfil hemodinámico ── */
  shock: {
    ciclo: {
      experimenta: _('Monta el perfil de un shock séptico y cámbialo hasta convertirlo en cardiogénico. Busca qué dato separa el cardiogénico del obstructivo.', 'Build the profile of septic shock and change it into cardiogenic shock. Find which item separates cardiogenic from obstructive shock.', 'Monte o perfil de um choque sético e mude-o até o converter em cardiogénico. Procure que dado separa o cardiogénico do obstrutivo.'),
      explica: _('Explica qué tienen en común y en qué se diferencian los cuatro tipos de shock en gasto cardiaco, resistencias y presiones de llenado.', 'Explain what the four types of shock have in common and how they differ in cardiac output, resistance and filling pressures.', 'Explique o que têm em comum e em que se diferenciam os quatro tipos de choque em débito cardíaco, resistências e pressões de enchimento.'),
      conceptos: [
        {id: 'gc', txt: _('gasto cardiaco', 'cardiac output', 'débito cardíaco'), sin: _(['gasto', 'cardiaco', 'cardíaco'], ['output', 'cardiac'], ['débito', 'cardíaco'])},
        {id: 'rvs', txt: _('resistencias vasculares', 'vascular resistance', 'resistências vasculares'), sin: _(['resistencia', 'vasodilat', 'vasoconst'], ['resistance', 'vasodilat', 'vasoconst'], ['resistência', 'vasodilat', 'vasoconst'])},
        {id: 'llenado', txt: _('presiones de llenado', 'filling pressures', 'pressões de enchimento'), sin: _(['llenado', 'pvc', 'precarga', 'volemia'], ['filling', 'cvp', 'preload', 'volume'], ['enchimento', 'pvc', 'pré-carga', 'volemia'])},
        {id: 'causa', txt: _('tratar la causa', 'treating the cause', 'tratar a causa'), sin: _(['causa', 'drenar', 'pericardio', 'trombol'], ['cause', 'drain', 'pericard', 'thrombol'], ['causa', 'drenar', 'pericárd', 'tromból'])}
      ]
    },
    variables: {
      gc: {t: _('Gasto cardiaco', 'Cardiac output', 'Débito cardíaco'), v: {bajo: _('bajo', 'low', 'baixo'), alto: _('normal o alto', 'normal or high', 'normal ou alto')}},
      rvs: {t: _('Resistencias vasculares sistémicas', 'Systemic vascular resistance', 'Resistências vasculares sistémicas'), v: {alta: _('altas', 'high', 'altas'), baja: _('bajas', 'low', 'baixas')}},
      llenado: {t: _('Presiones de llenado', 'Filling pressures', 'Pressões de enchimento'), v: {bajo: _('bajas', 'low', 'baixas'), alto: _('altas', 'high', 'altas')}},
      vi: {t: _('Contractilidad del ventrículo izquierdo', 'Left ventricular contractility', 'Contratilidade do ventrículo esquerdo'), v: {normal: _('conservada', 'preserved', 'conservada'), reducida: _('reducida', 'reduced', 'reduzida')}}
    },
    perfiles: {
      hipovolemico: {s: {gc: 'bajo', rvs: 'alta', llenado: 'bajo', vi: 'normal'}, t: _('Hipovolémico', 'Hypovolaemic', 'Hipovolémico'), d: _('Hemorragia o pérdida de líquidos: reponer volumen y controlar la pérdida.', 'Bleeding or fluid loss: replace volume and stop the loss.', 'Hemorragia ou perda de líquidos: repor volume e controlar a perda.')},
      cardiogenico: {s: {gc: 'bajo', rvs: 'alta', llenado: 'alto', vi: 'reducida'}, t: _('Cardiogénico', 'Cardiogenic', 'Cardiogénico'), d: _('Fallo de bomba, como un infarto extenso: inotropos y revascularización.', 'Pump failure, such as an extensive infarction: inotropes and revascularisation.', 'Falha de bomba, como um enfarte extenso: inotrópicos e revascularização.')},
      obstructivo: {s: {gc: 'bajo', rvs: 'alta', llenado: 'alto', vi: 'normal'}, t: _('Obstructivo', 'Obstructive', 'Obstrutivo'), d: _('Taponamiento, neumotórax a tensión o embolia pulmonar masiva: resolver la obstrucción.', 'Tamponade, tension pneumothorax or massive pulmonary embolism: relieve the obstruction.', 'Tamponamento, pneumotórax hipertensivo ou embolia pulmonar maciça: resolver a obstrução.')},
      distributivo: {s: {gc: 'alto', rvs: 'baja', llenado: 'bajo', vi: 'normal'}, t: _('Distributivo', 'Distributive', 'Distributivo'), d: _('Sepsis, anafilaxia o causa neurogénica: volumen, vasopresor y tratar la causa.', 'Sepsis, anaphylaxis or a neurogenic cause: fluids, vasopressor and treat the cause.', 'Sépsis, anafilaxia ou causa neurogénica: volume, vasopressor e tratar a causa.')}
    },
    ninguno: _('El perfil no coincide con ninguno de los cuatro tipos clásicos: puede ser un shock mixto.', 'The profile does not match any of the four classic types: it may be mixed shock.', 'O perfil não coincide com nenhum dos quatro tipos clássicos: pode ser um choque misto.'),
    causas: [
      {k: 'hipovolemico', txt: _('Fractura de pelvis con sangrado activo.', 'Pelvic fracture with active bleeding.', 'Fratura da pélvis com hemorragia ativa.')},
      {k: 'hipovolemico', txt: _('Gastroenteritis grave con vómitos y diarrea durante días.', 'Severe gastroenteritis with vomiting and diarrhoea for days.', 'Gastroenterite grave com vómitos e diarreia durante dias.')},
      {k: 'cardiogenico', txt: _('Infarto anterior extenso con edema de pulmón.', 'Extensive anterior infarction with pulmonary oedema.', 'Enfarte anterior extenso com edema pulmonar.')},
      {k: 'obstructivo', txt: _('Taponamiento cardiaco tras una herida por arma blanca.', 'Cardiac tamponade after a stab wound.', 'Tamponamento cardíaco após uma ferida por arma branca.')},
      {k: 'obstructivo', txt: _('Neumotórax a tensión en un politraumatizado.', 'Tension pneumothorax in a polytrauma patient.', 'Pneumotórax hipertensivo num politraumatizado.')},
      {k: 'distributivo', txt: _('Anafilaxia tras una picadura de avispa.', 'Anaphylaxis after a wasp sting.', 'Anafilaxia após uma picada de vespa.')},
      {k: 'distributivo', txt: _('Neumonía con hipotensión que no responde a fluidos.', 'Pneumonia with hypotension unresponsive to fluids.', 'Pneumonia com hipotensão que não responde a fluidos.')}
    ],
    perfilTxt: _('Paciente en shock: gasto cardiaco {0}, resistencias {1}, presiones de llenado {2} y contractilidad {3}. ¿Qué tipo de shock es?', 'Patient in shock: cardiac output {0}, resistance {1}, filling pressures {2} and contractility {3}. Which type of shock is it?', 'Doente em choque: débito cardíaco {0}, resistências {1}, pressões de enchimento {2} e contratilidade {3}. Que tipo de choque é?'),
    pamTxt: _('Presión arterial de {0}/{1} mmHg. ¿Cuánto vale la presión arterial media?', 'Blood pressure {0}/{1} mmHg. What is the mean arterial pressure?', 'Pressão arterial de {0}/{1} mmHg. Quanto vale a pressão arterial média?'),
    afirma: [
      {v: true, txt: _('El shock distributivo suele tener gasto cardiaco normal o alto y resistencias bajas.', 'Distributive shock usually has normal or high cardiac output and low resistance.', 'O choque distributivo costuma ter débito cardíaco normal ou alto e resistências baixas.'), por: _('La vasodilatación es el problema principal.', 'Vasodilation is the main problem.', 'A vasodilatação é o problema principal.')},
      {v: true, txt: _('En el shock obstructivo, el tratamiento clave es resolver la obstrucción.', 'In obstructive shock the key treatment is relieving the obstruction.', 'No choque obstrutivo, o tratamento-chave é resolver a obstrução.'), por: _('Drenar el taponamiento o el neumotórax, o tratar la embolia.', 'Drain the tamponade or pneumothorax, or treat the embolism.', 'Drenar o tamponamento ou o pneumotórax, ou tratar a embolia.')},
      {v: false, txt: _('En el shock hipovolémico las presiones de llenado están altas.', 'In hypovolaemic shock filling pressures are high.', 'No choque hipovolémico as pressões de enchimento estão altas.'), por: _('Están bajas: falta volumen.', 'They are low: volume is lacking.', 'Estão baixas: falta volume.')},
      {v: true, txt: _('La presión arterial media se puede estimar como (sistólica + 2 × diastólica) ÷ 3.', 'Mean arterial pressure can be estimated as (systolic + 2 × diastolic) ÷ 3.', 'A pressão arterial média pode estimar-se como (sistólica + 2 × diastólica) ÷ 3.'), por: _('La diastólica pesa más porque dura más.', 'Diastole weighs more because it lasts longer.', 'A diastólica pesa mais porque dura mais.')},
      {v: false, txt: _('Un paciente en shock siempre está hipotenso.', 'A patient in shock is always hypotensive.', 'Um doente em choque está sempre hipotenso.'), por: _('El shock es hipoperfusión: puede haber shock con presión todavía conservada.', 'Shock is hypoperfusion: shock can exist with blood pressure still preserved.', 'O choque é hipoperfusão: pode haver choque com pressão ainda conservada.')}
    ],
    preOps: [_('Obstructivo', 'Obstructive', 'Obstrutivo'), _('Cardiogénico', 'Cardiogenic', 'Cardiogénico'), _('Distributivo', 'Distributive', 'Distributivo')],
    retos: {
      pre: {enun: _('Politraumatizado hipotenso con ingurgitación yugular, ventrículo izquierdo que se contrae bien y gasto cardiaco bajo. ¿Qué tipo de shock sospechas?', 'Hypotensive polytrauma patient with jugular venous distension, a well-contracting left ventricle and low cardiac output. Which type of shock do you suspect?', 'Politraumatizado hipotenso com ingurgitamento jugular, ventrículo esquerdo que contrai bem e débito cardíaco baixo. Que tipo de choque suspeita?'),
        pistas: [_('Presiones de llenado altas con un corazón que se contrae bien.', 'High filling pressures with a well-contracting heart.', 'Pressões de enchimento altas com um coração que contrai bem.')], sol: _('{0}.', '{0}.', '{0}.')},
      tipo: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Resistencias bajas: distributivo. Llenado bajo con resistencias altas: hipovolémico. Llenado alto: mira la contractilidad.', 'Low resistance: distributive. Low filling with high resistance: hypovolaemic. High filling: look at contractility.', 'Resistências baixas: distributivo. Enchimento baixo com resistências altas: hipovolémico. Enchimento alto: veja a contratilidade.')], sol: _('{0}.', '{0}.', '{0}.')},
      causa: {enun: _('¿Qué tipo de shock produce típicamente esta situación? {0}', 'Which type of shock does this situation typically cause? {0}', 'Que tipo de choque provoca tipicamente esta situação? {0}'), pistas: [_('Piensa en qué falla: volumen, bomba, obstrucción o tono vascular.', 'Think about what fails: volume, pump, obstruction or vascular tone.', 'Pense no que falha: volume, bomba, obstrução ou tónus vascular.')], sol: _('{1}.', '{1}.', '{1}.')},
      pam: {enun: _('{0}', '{0}', '{0}'), pistas: [_('(Sistólica + 2 × diastólica) ÷ 3.', '(Systolic + 2 × diastolic) ÷ 3.', '(Sistólica + 2 × diastólica) ÷ 3.')], sol: _('({0} + 2 × {1}) ÷ 3 = {2} mmHg.', '({0} + 2 × {1}) ÷ 3 = {2} mmHg.', '({0} + 2 × {1}) ÷ 3 = {2} mmHg.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa los cuatro perfiles.', 'Go over the four profiles.', 'Reveja os quatro perfis.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 4 · Soporte vital avanzado (ERC 2021) ── */
  rcp: {
    ciclo: {
      experimenta: _('Pon tres ciclos de fibrilación ventricular y mira qué pasa en el tercero. Después empieza con asistolia y compara cuándo llega la adrenalina.', 'Set three cycles of ventricular fibrillation and see what happens in the third. Then start with asystole and compare when adrenaline arrives.', 'Ponha três ciclos de fibrilhação ventricular e veja o que acontece no terceiro. Depois comece com assistolia e compare quando chega a adrenalina.'),
      explica: _('Explica cuándo se da la primera adrenalina en un ritmo desfibrilable y en uno no desfibrilable, cada cuánto se repite y cuándo se da la amiodarona.', 'Explain when the first adrenaline is given in a shockable and a non-shockable rhythm, how often it is repeated and when amiodarone is given.', 'Explique quando se dá a primeira adrenalina num ritmo desfibrilhável e num não desfibrilhável, de quanto em quanto tempo se repete e quando se dá a amiodarona.'),
      conceptos: [
        {id: 'desf', txt: _('desfibrilable: FV y TV sin pulso', 'shockable: VF and pulseless VT', 'desfibrilhável: FV e TV sem pulso'), sin: _(['fibrilaci', 'fv', 'sin pulso', 'desfibril'], ['fibrillation', 'vf', 'pulseless', 'shockable'], ['fibrilha', 'fv', 'sem pulso', 'desfibrilh'])},
        {id: 'adr', txt: _('adrenalina tras la 3.ª descarga o cuanto antes en no desfibrilables', 'adrenaline after the 3rd shock or as soon as possible in non-shockable', 'adrenalina após o 3.º choque ou o quanto antes nos não desfibrilháveis'), sin: _(['adrenalina', 'tercer', '3.ª', 'cuanto antes'], ['adrenaline', 'epinephrine', 'third', '3rd', 'as soon'], ['adrenalina', 'terceir', '3.º', 'quanto antes'])},
        {id: 'cada', txt: _('cada 3 a 5 minutos', 'every 3 to 5 minutes', 'a cada 3 a 5 minutos'), sin: _(['3 a 5', '3-5', 'cada', 'alterno'], ['3 to 5', '3-5', 'every', 'alternate'], ['3 a 5', '3-5', 'cada'])},
        {id: 'amio', txt: _('amiodarona 300 y 150 mg', 'amiodarone 300 and 150 mg', 'amiodarona 300 e 150 mg'), sin: _(['amiodarona', '300', '150'], ['amiodarone', '300', '150'], ['amiodarona', '300', '150'])}
      ]
    },
    ritmos: {fv: _('Fibrilación ventricular', 'Ventricular fibrillation', 'Fibrilhação ventricular'), tvsp: _('Taquicardia ventricular sin pulso', 'Pulseless ventricular tachycardia', 'Taquicardia ventricular sem pulso'), asis: _('Asistolia', 'Asystole', 'Assistolia'), aesp: _('Actividad eléctrica sin pulso', 'Pulseless electrical activity', 'Atividade elétrica sem pulso')},
    acciones: {
      R: _('Solo RCP 2 minutos', '2 minutes of CPR only', 'Só RCP 2 minutos'), D: _('Descarga y RCP', 'Shock and CPR', 'Choque e RCP'), A: _('Adrenalina 1 mg y RCP', 'Adrenaline 1 mg and CPR', 'Adrenalina 1 mg e RCP'),
      DA: _('Descarga y adrenalina 1 mg', 'Shock and adrenaline 1 mg', 'Choque e adrenalina 1 mg'), DM3: _('Descarga y amiodarona 300 mg', 'Shock and amiodarone 300 mg', 'Choque e amiodarona 300 mg'),
      DAM3: _('Descarga, adrenalina 1 mg y amiodarona 300 mg', 'Shock, adrenaline 1 mg and amiodarone 300 mg', 'Choque, adrenalina 1 mg e amiodarona 300 mg'), DM1: _('Descarga y amiodarona 150 mg', 'Shock and amiodarone 150 mg', 'Choque e amiodarona 150 mg'),
      DAM1: _('Descarga, adrenalina 1 mg y amiodarona 150 mg', 'Shock, adrenaline 1 mg and amiodarone 150 mg', 'Choque, adrenalina 1 mg e amiodarona 150 mg')
    },
    cicloTxt: _('Parada cardiaca. Ritmos en cada comprobación de 2 minutos: {0}. ¿Qué toca en el ciclo {1}?', 'Cardiac arrest. Rhythm at each 2-minute check: {0}. What is due in cycle {1}?', 'Paragem cardíaca. Ritmos em cada verificação de 2 minutos: {0}. O que cabe no ciclo {1}?'),
    desfTxt: _('¿Es un ritmo desfibrilable? {0}', 'Is this a shockable rhythm? {0}', 'É um ritmo desfibrilhável? {0}'),
    adrTxt: _('Parada cardiaca con estos ritmos en cada ciclo: {0}. ¿Cuántas dosis de adrenalina se han dado al terminar el último ciclo?', 'Cardiac arrest with these rhythms in each cycle: {0}. How many doses of adrenaline have been given by the end of the last cycle?', 'Paragem cardíaca com estes ritmos em cada ciclo: {0}. Quantas doses de adrenalina se deram no fim do último ciclo?'),
    afirma: [
      {v: true, txt: _('En la asistolia, la adrenalina se da cuanto antes.', 'In asystole, adrenaline is given as soon as possible.', 'Na assistolia, a adrenalina dá-se o quanto antes.'), por: _('Es la recomendación del ERC 2021 para ritmos no desfibrilables.', 'It is the ERC 2021 recommendation for non-shockable rhythms.', 'É a recomendação do ERC 2021 para ritmos não desfibrilháveis.')},
      {v: true, txt: _('En la fibrilación ventricular, la primera adrenalina se da tras la tercera descarga.', 'In ventricular fibrillation, the first adrenaline is given after the third shock.', 'Na fibrilhação ventricular, a primeira adrenalina dá-se após o terceiro choque.'), por: _('Junto con la amiodarona 300 mg.', 'Together with amiodarone 300 mg.', 'Juntamente com a amiodarona 300 mg.')},
      {v: false, txt: _('La actividad eléctrica sin pulso se trata con descargas.', 'Pulseless electrical activity is treated with shocks.', 'A atividade elétrica sem pulso trata-se com choques.'), por: _('No es desfibrilable: RCP, adrenalina y buscar causas reversibles.', 'It is not shockable: CPR, adrenaline and look for reversible causes.', 'Não é desfibrilhável: RCP, adrenalina e procurar causas reversíveis.')},
      {v: true, txt: _('Tras la descarga se reanudan las compresiones sin comprobar el pulso.', 'After the shock compressions resume without checking the pulse.', 'Após o choque retomam-se as compressões sem verificar o pulso.'), por: _('Se reduce el tiempo sin compresiones.', 'It reduces time without compressions.', 'Reduz-se o tempo sem compressões.')},
      {v: false, txt: _('La adrenalina se repite cada ciclo de 2 minutos.', 'Adrenaline is repeated every 2-minute cycle.', 'A adrenalina repete-se a cada ciclo de 2 minutos.'), por: _('Se repite cada 3 a 5 minutos, es decir, en ciclos alternos.', 'It is repeated every 3 to 5 minutes, that is, in alternate cycles.', 'Repete-se a cada 3 a 5 minutos, isto é, em ciclos alternados.')}
    ],
    preOps: [_('Descarga, adrenalina 1 mg y amiodarona 300 mg', 'Shock, adrenaline 1 mg and amiodarone 300 mg', 'Choque, adrenalina 1 mg e amiodarona 300 mg'), _('Solo descarga', 'Shock only', 'Só choque'), _('Adrenalina sin descarga', 'Adrenaline without a shock', 'Adrenalina sem choque')],
    retos: {
      pre: {enun: _('Fibrilación ventricular que persiste en la tercera comprobación del ritmo. ¿Qué toca en ese ciclo?', 'Ventricular fibrillation persisting at the third rhythm check. What is due in that cycle?', 'Fibrilhação ventricular que persiste na terceira verificação do ritmo. O que cabe nesse ciclo?'),
        pistas: [_('Es la tercera descarga.', 'It is the third shock.', 'É o terceiro choque.')], sol: _('{0}.', '{0}.', '{0}.')},
      ciclo: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Cuenta descargas y mira cuándo fue la última adrenalina.', 'Count shocks and check when the last adrenaline was given.', 'Conte os choques e veja quando foi a última adrenalina.')], sol: _('{0}.', '{0}.', '{0}.')},
      desf: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Solo la FV y la TV sin pulso.', 'Only VF and pulseless VT.', 'Só a FV e a TV sem pulso.')], sol: _('{0}.', '{0}.', '{0}.')},
      adr: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Primera dosis cuanto antes si no es desfibrilable o tras la 3.ª descarga; después, en ciclos alternos.', 'First dose as soon as possible if non-shockable or after the 3rd shock; then in alternate cycles.', 'Primeira dose o quanto antes se não for desfibrilhável ou após o 3.º choque; depois, em ciclos alternados.')], sol: _('{0} dosis.', '{0} doses.', '{0} doses.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa el algoritmo del ERC.', 'Go over the ERC algorithm.', 'Reveja o algoritmo do ERC.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 5 · Crisis hiperglucémicas ── */
  endocrino: {
    ciclo: {
      experimenta: _('Sube la glucosa por encima de 600 con pH normal y mira la osmolalidad. Después baja el pH y el bicarbonato y recorre las tres gravedades de la cetoacidosis.', 'Raise glucose above 600 with normal pH and watch osmolality. Then lower pH and bicarbonate and go through the three severities of ketoacidosis.', 'Suba a glicose acima de 600 com pH normal e veja a osmolalidade. Depois baixe o pH e o bicarbonato e percorra as três gravidades da cetoacidose.'),
      explica: _('Explica qué criterios definen la cetoacidosis diabética, cómo se gradúa y qué la distingue del estado hiperglucémico hiperosmolar.', 'Explain which criteria define diabetic ketoacidosis, how it is graded and what distinguishes it from the hyperosmolar hyperglycaemic state.', 'Explique que critérios definem a cetoacidose diabética, como se gradua e o que a distingue do estado hiperglicémico hiperosmolar.'),
      conceptos: [
        {id: 'criterios', txt: _('glucosa, acidosis y cetonas', 'glucose, acidosis and ketones', 'glicose, acidose e cetonas'), sin: _(['cetona', 'acidosis', 'glucosa', '250'], ['ketone', 'acidosis', 'glucose', '250'], ['cetona', 'acidose', 'glicose', '250'])},
        {id: 'grado', txt: _('gravedad por pH y bicarbonato', 'severity by pH and bicarbonate', 'gravidade por pH e bicarbonato'), sin: _(['7,25', '7,00', '15', '10', 'bicarbonato'], ['7.25', '7.00', '15', '10', 'bicarbonate'], ['7,25', '7,00', '15', '10', 'bicarbonato'])},
        {id: 'osm', txt: _('osmolalidad = 2 × Na + glucosa ÷ 18', 'osmolality = 2 × Na + glucose ÷ 18', 'osmolalidade = 2 × Na + glicose ÷ 18'), sin: _(['osmol', '2 ×', '18'], ['osmol', '2 ×', '18'], ['osmol', '2 ×', '18'])},
        {id: 'ehh', txt: _('hiperosmolar: glucosa > 600 sin acidosis', 'hyperosmolar: glucose > 600 without acidosis', 'hiperosmolar: glicose > 600 sem acidose'), sin: _(['hiperosmolar', '600', '320'], ['hyperosmolar', '600', '320'], ['hiperosmolar', '600', '320'])}
      ]
    },
    diagnosticos: {
      cadLeve: _('Cetoacidosis diabética leve', 'Mild diabetic ketoacidosis', 'Cetoacidose diabética ligeira'), cadModerada: _('Cetoacidosis diabética moderada', 'Moderate diabetic ketoacidosis', 'Cetoacidose diabética moderada'),
      cadGrave: _('Cetoacidosis diabética grave', 'Severe diabetic ketoacidosis', 'Cetoacidose diabética grave'), ehh: _('Estado hiperglucémico hiperosmolar', 'Hyperosmolar hyperglycaemic state', 'Estado hiperglicémico hiperosmolar')
    },
    ninguna: _('No cumple los criterios de cetoacidosis ni de estado hiperosmolar', 'Meets the criteria for neither ketoacidosis nor hyperosmolar state', 'Não cumpre os critérios de cetoacidose nem de estado hiperosmolar'),
    caso: _('Diabético con glucosa de {0} mg/dL, pH {1}, bicarbonato {2} mEq/L, sodio {3} mEq/L y cetonemia {4}. ¿Qué tiene?', 'Diabetic with glucose {0} mg/dL, pH {1}, bicarbonate {2} mEq/L, sodium {3} mEq/L and ketonaemia {4}. What does he have?', 'Diabético com glicose de {0} mg/dL, pH {1}, bicarbonato {2} mEq/L, sódio {3} mEq/L e cetonemia {4}. O que tem?'),
    cetonas: {si: _('positiva', 'positive', 'positiva'), no: _('negativa o mínima', 'negative or minimal', 'negativa ou mínima')},
    osmTxt: _('Sodio de {0} mEq/L y glucosa de {1} mg/dL. ¿Cuánto vale la osmolalidad efectiva, en mOsm/kg?', 'Sodium {0} mEq/L and glucose {1} mg/dL. What is the effective osmolality, in mOsm/kg?', 'Sódio de {0} mEq/L e glicose de {1} mg/dL. Quanto vale a osmolalidade efetiva, em mOsm/kg?'),
    afirma: [
      {v: true, txt: _('En la cetoacidosis grave el pH es menor de 7,00 o el bicarbonato menor de 10 mEq/L.', 'In severe ketoacidosis the pH is below 7.00 or the bicarbonate below 10 mEq/L.', 'Na cetoacidose grave o pH é inferior a 7,00 ou o bicarbonato inferior a 10 mEq/L.'), por: _('Son los cortes de la ADA (Kitabchi et al., 2009).', 'They are the ADA cut-offs (Kitabchi et al., 2009).', 'São os cortes da ADA (Kitabchi et al., 2009).')},
      {v: true, txt: _('El estado hiperosmolar suele tener glucosas más altas que la cetoacidosis y poca o ninguna cetosis.', 'The hyperosmolar state usually has higher glucose than ketoacidosis and little or no ketosis.', 'O estado hiperosmolar costuma ter glicoses mais altas do que a cetoacidose e pouca ou nenhuma cetose.'), por: _('La glucosa suele superar los 600 mg/dL.', 'Glucose usually exceeds 600 mg/dL.', 'A glicose costuma ultrapassar os 600 mg/dL.')},
      {v: false, txt: _('En la cetoacidosis diabética la glucosa siempre supera los 600 mg/dL.', 'In diabetic ketoacidosis glucose always exceeds 600 mg/dL.', 'Na cetoacidose diabética a glicose ultrapassa sempre os 600 mg/dL.'), por: _('El criterio es más de 250 mg/dL.', 'The criterion is more than 250 mg/dL.', 'O critério é mais de 250 mg/dL.')},
      {v: true, txt: _('La osmolalidad efectiva no incluye la urea.', 'Effective osmolality does not include urea.', 'A osmolalidade efetiva não inclui a ureia.'), por: _('La urea atraviesa las membranas y no arrastra agua.', 'Urea crosses membranes and does not draw water.', 'A ureia atravessa as membranas e não arrasta água.')},
      {v: false, txt: _('La cetoacidosis diabética cursa con anión gap normal.', 'Diabetic ketoacidosis has a normal anion gap.', 'A cetoacidose diabética cursa com anion gap normal.'), por: _('Los cetoácidos elevan el anión gap.', 'Ketoacids raise the anion gap.', 'Os cetoácidos elevam o anion gap.')}
    ],
    preOps: [_('Cetoacidosis diabética moderada', 'Moderate diabetic ketoacidosis', 'Cetoacidose diabética moderada'), _('Cetoacidosis diabética leve', 'Mild diabetic ketoacidosis', 'Cetoacidose diabética ligeira'), _('Estado hiperosmolar', 'Hyperosmolar state', 'Estado hiperosmolar')],
    retos: {
      pre: {enun: _('Diabético tipo 1 con glucosa de 420 mg/dL, pH 7,15, bicarbonato de 12 mEq/L y cetonemia positiva. ¿Qué tiene?', 'Type 1 diabetic with glucose 420 mg/dL, pH 7.15, bicarbonate 12 mEq/L and positive ketonaemia. What does he have?', 'Diabético tipo 1 com glicose de 420 mg/dL, pH 7,15, bicarbonato de 12 mEq/L e cetonemia positiva. O que tem?'),
        pistas: [_('pH entre 7,00 y 7,24 y bicarbonato entre 10 y 15.', 'pH between 7.00 and 7.24 and bicarbonate between 10 and 15.', 'pH entre 7,00 e 7,24 e bicarbonato entre 10 e 15.')], sol: _('{0}.', '{0}.', '{0}.')},
      dx: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Cetoacidosis: glucosa > 250, pH ≤ 7,30, bicarbonato ≤ 18 y cetonas. Hiperosmolar: glucosa > 600, sin acidosis y osmolalidad > 320.', 'Ketoacidosis: glucose > 250, pH ≤ 7.30, bicarbonate ≤ 18 and ketones. Hyperosmolar: glucose > 600, no acidosis and osmolality > 320.', 'Cetoacidose: glicose > 250, pH ≤ 7,30, bicarbonato ≤ 18 e cetonas. Hiperosmolar: glicose > 600, sem acidose e osmolalidade > 320.')], sol: _('{0}.', '{0}.', '{0}.')},
      osm: {enun: _('{0}', '{0}', '{0}'), pistas: [_('2 × Na + glucosa ÷ 18.', '2 × Na + glucose ÷ 18.', '2 × Na + glicose ÷ 18.')], sol: _('2 × {0} + {1} ÷ 18 = {2} mOsm/kg.', '2 × {0} + {1} ÷ 18 = {2} mOsm/kg.', '2 × {0} + {1} ÷ 18 = {2} mOsm/kg.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa los criterios de la ADA.', 'Go over the ADA criteria.', 'Reveja os critérios da ADA.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 6 · Paracetamol ── */
  paracetamol: {
    ciclo: {
      experimenta: _('Deja el nivel fijo y avanza las horas: mira cuándo cruza la línea. Prueba también a medirlo antes de las 4 horas.', 'Keep the level fixed and move the hours forward: see when it crosses the line. Also try measuring it before 4 hours.', 'Deixe o nível fixo e avance as horas: veja quando cruza a linha. Experimente também medi-lo antes das 4 horas.'),
      explica: _('Explica por qué el nivel no se interpreta antes de las 4 horas, cómo baja la línea de tratamiento con el tiempo y qué hacer si no se sabe la hora de la ingesta.', 'Explain why the level is not interpreted before 4 hours, how the treatment line falls over time and what to do if the time of ingestion is unknown.', 'Explique porque o nível não se interpreta antes das 4 horas, como desce a linha de tratamento com o tempo e o que fazer se não se souber a hora da ingestão.'),
      conceptos: [
        {id: 'cuatro', txt: _('a partir de las 4 horas', 'from 4 hours', 'a partir das 4 horas'), sin: _(['4 h', 'cuatro', 'absorci'], ['4 h', 'four', 'absorption'], ['4 h', 'quatro', 'absorç'])},
        {id: 'linea', txt: _('la línea baja a la mitad cada 4 horas', 'the line halves every 4 hours', 'a linha desce para metade a cada 4 horas'), sin: _(['mitad', 'semivida', 'línea', 'linea'], ['half', 'half-life', 'line'], ['metade', 'semivida', 'linha'])},
        {id: 'nac', txt: _('acetilcisteína por encima de la línea', 'acetylcysteine above the line', 'acetilcisteína acima da linha'), sin: _(['acetilciste', 'nac', 'antídoto'], ['acetylcyst', 'nac', 'antidote'], ['acetilciste', 'nac', 'antídoto'])},
        {id: 'hora', txt: _('sin hora conocida, tratar', 'unknown time: treat', 'sem hora conhecida, tratar'), sin: _(['hora desconocida', 'no se sabe', 'dudas', 'escalonada'], ['unknown', 'staggered', 'doubt'], ['hora desconhecida', 'não se sabe', 'dúvida', 'escalonada'])}
      ]
    },
    decisiones: {
      esperar: _('Esperar a las 4 horas para medir e interpretar el nivel', 'Wait until 4 hours to measure and interpret the level', 'Esperar pelas 4 horas para medir e interpretar o nível'),
      nac: _('Acetilcisteína: el nivel está en la línea de tratamiento o por encima', 'Acetylcysteine: the level is on or above the treatment line', 'Acetilcisteína: o nível está na linha de tratamento ou acima'),
      no: _('Por debajo de la línea: no precisa acetilcisteína por el nomograma', 'Below the line: no acetylcysteine needed by the nomogram', 'Abaixo da linha: não precisa de acetilcisteína pelo nomograma'),
      fuera: _('Fuera del nomograma (más de 24 horas): seguir el protocolo', 'Outside the nomogram (over 24 hours): follow the protocol', 'Fora do nomograma (mais de 24 horas): seguir o protocolo')
    },
    lineaTxt: _('¿Cuánto vale la línea de tratamiento del nomograma (150 mg/L a las 4 horas) a las {0} horas de la ingesta, en mg/L?', 'What is the nomogram treatment line (150 mg/L at 4 hours) at {0} hours after ingestion, in mg/L?', 'Quanto vale a linha de tratamento do nomograma (150 mg/L às 4 horas) às {0} horas da ingestão, em mg/L?'),
    casoTxt: _('Ingesta única de paracetamol hace {0} horas; nivel en sangre de {1} mg/L. ¿Qué haces?', 'Single paracetamol ingestion {0} hours ago; blood level {1} mg/L. What do you do?', 'Ingestão única de paracetamol há {0} horas; nível no sangue de {1} mg/L. O que faz?'),
    dosisTxt: _('Paciente de {0} kg que ha tomado {1} comprimidos de 1 g de paracetamol. ¿Cuántos mg/kg ha ingerido?', 'A patient weighing {0} kg has taken {1} tablets of 1 g paracetamol. How many mg/kg have been ingested?', 'Doente de {0} kg que tomou {1} comprimidos de 1 g de paracetamol. Quantos mg/kg ingeriu?'),
    afirma: [
      {v: true, txt: _('El nivel de paracetamol no se interpreta con el nomograma antes de las 4 horas de la ingesta.', 'The paracetamol level is not interpreted on the nomogram before 4 hours after ingestion.', 'O nível de paracetamol não se interpreta com o nomograma antes das 4 horas da ingestão.'), por: _('La absorción puede no haber terminado.', 'Absorption may not be complete.', 'A absorção pode não ter terminado.')},
      {v: true, txt: _('La línea de tratamiento baja a la mitad cada 4 horas.', 'The treatment line halves every 4 hours.', 'A linha de tratamento desce para metade a cada 4 horas.'), por: _('Refleja una semivida de unas 4 horas.', 'It reflects a half-life of about 4 hours.', 'Reflete uma semivida de cerca de 4 horas.')},
      {v: false, txt: _('El nomograma sirve también para las ingestas escalonadas en varias tomas.', 'The nomogram also applies to staggered ingestions over several doses.', 'O nomograma serve também para as ingestões escalonadas em várias tomas.'), por: _('Solo vale para una ingesta única con hora conocida.', 'It only applies to a single ingestion with a known time.', 'Só vale para uma ingestão única com hora conhecida.')},
      {v: true, txt: _('Algunos países usan una línea más baja, de 100 mg/L a las 4 horas.', 'Some countries use a lower line, of 100 mg/L at 4 hours.', 'Alguns países usam uma linha mais baixa, de 100 mg/L às 4 horas.'), por: _('El Reino Unido la adoptó en 2012; la app usa 150 mg/L.', 'The United Kingdom adopted it in 2012; the app uses 150 mg/L.', 'O Reino Unido adotou-a em 2012; a app usa 150 mg/L.')},
      {v: false, txt: _('Si el nivel está por debajo de la línea a las 2 horas, se puede dar el alta.', 'If the level is below the line at 2 hours, the patient can be discharged.', 'Se o nível estiver abaixo da linha às 2 horas, pode dar-se alta.'), por: _('Antes de las 4 horas el nivel no se puede interpretar.', 'Before 4 hours the level cannot be interpreted.', 'Antes das 4 horas o nível não se pode interpretar.')}
    ],
    preOps: [_('Sí: la línea a las 8 h es de 75 mg/L', 'Yes: the line at 8 h is 75 mg/L', 'Sim: a linha às 8 h é de 75 mg/L'), _('No: 90 está por debajo de 150', 'No: 90 is below 150', 'Não: 90 está abaixo de 150'), _('No hace falta medirlo a las 8 horas', 'No need to measure it at 8 hours', 'Não é preciso medi-lo às 8 horas')],
    retos: {
      pre: {enun: _('Ingesta única de paracetamol hace 8 horas con un nivel de 90 mg/L. ¿Necesita acetilcisteína según la línea de 150 mg/L a las 4 horas?', 'Single paracetamol ingestion 8 hours ago with a level of 90 mg/L. Does it need acetylcysteine according to the 150 mg/L at 4 hours line?', 'Ingestão única de paracetamol há 8 horas com nível de 90 mg/L. Precisa de acetilcisteína segundo a linha de 150 mg/L às 4 horas?'),
        pistas: [_('La línea baja a la mitad cada 4 horas.', 'The line halves every 4 hours.', 'A linha desce para metade a cada 4 horas.')], sol: _('{0}.', '{0}.', '{0}.')},
      linea: {enun: _('{0}', '{0}', '{0}'), pistas: [_('150 × 2 elevado a −(horas − 4) ÷ 4.', '150 × 2 to the power −(hours − 4) ÷ 4.', '150 × 2 elevado a −(horas − 4) ÷ 4.')], sol: _('{0} mg/L.', '{0} mg/L.', '{0} mg/L.')},
      decision: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Primero la hora: antes de 4 o después de 24, el nomograma no se usa.', 'First the time: before 4 or after 24, the nomogram is not used.', 'Primeiro a hora: antes de 4 ou depois de 24, o nomograma não se usa.')], sol: _('{0}.', '{0}.', '{0}.')},
      dosis: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Gramos × 1000 ÷ kg.', 'Grams × 1000 ÷ kg.', 'Gramas × 1000 ÷ kg.')], sol: _('{0} mg ÷ {1} kg = {2} mg/kg.', '{0} mg ÷ {1} kg = {2} mg/kg.', '{0} mg ÷ {1} kg = {2} mg/kg.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa cuándo vale el nomograma.', 'Go over when the nomogram applies.', 'Reveja quando vale o nomograma.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  }
};
