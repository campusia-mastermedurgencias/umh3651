# umh3651 · Urgencias médicas en el área de urgencia hospitalaria II

Seis laboratorios interactivos y un simulacro de examen para la asignatura 3651 del Máster Universitario en Medicina de Urgencias-Emergencias (UMH). Un solo fichero (`index.html`) que funciona en el navegador, sin cuenta y sin clave de IA. En español, inglés y portugués.

**Usar la app:** https://campusia-mastermedurgencias.github.io/umh3651/

> **Para aprender, no para atender.** Los casos son ficticios y los modelos, simplificaciones docentes. No sirve para decidir sobre pacientes reales ni debe contener datos de pacientes. Es una iniciativa de innovación docente, no una web oficial del máster.

## Qué hace

Cada laboratorio sigue el mismo ciclo: **predice**, **experimenta**, **explica** y **practica** con retos que genera y corrige el código. Cubren seis de las treinta unidades de la guía.

| Laboratorio | Simulador | Fuente |
|---|---|---|
| Gasometría | pH por Henderson-Hasselbalch, trastorno primario, anión gap y fórmula de Winter | Berend et al. (2014) |
| Distrés respiratorio | PaO2/FiO2 con los cortes de Berlín; peso ideal y 6 mL/kg | ARDS Definition Task Force (2012); ARDS Network (2000) |
| Shock | Perfil hemodinámico de los cuatro tipos y presión arterial media | Vincent y De Backer (2013) |
| Soporte vital avanzado | Ciclos de 2 minutos: descargas, adrenalina y amiodarona | Soar et al. (2021, ERC) |
| Crisis hiperglucémicas | Cetoacidosis leve, moderada y grave; estado hiperosmolar y osmolalidad efectiva | Kitabchi et al. (2009) |
| Paracetamol | Nomograma de Rumack-Matthew (150 mg/L a las 4 h) | Rumack y Matthew (1975) |

El **simulacro** tiene 30 preguntas de cuatro opciones, −0,25 por fallo y 0 en blanco. La guía no detalla el formato del examen: estas reglas son una propuesta de la app. La evaluación teórica pesa el 60 % y la práctica, el 40 %. No es el examen oficial ni usa sus preguntas.

## Contenido y revisión

La guía de la UMH (curso 2026-27) no publica resultados de aprendizaje. La app usa como tales, copiados literalmente, cuatro de sus objetivos. **Temas, casos, retos, pistas y textos son propuestas pendientes de revisión por el profesorado.** El panel del profesorado permite descargar `labs.json`, corregirlo y volver a cargarlo.

## IA y privacidad

La IA es opcional. Con la clave del estudiante se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6); el código elimina las frases que revelan la respuesta. Todo se guarda en el navegador. Solo con el tutor sale hacia el proveedor el reto y lo que se escribe, con los datos personales enmascarados y tras un aviso.

## Límites

- El anión gap no se corrige por la albúmina y la gasometría no evalúa trastornos triples.
- Los perfiles del shock son los clásicos simplificados; en la práctica hay shocks mixtos.
- El algoritmo de soporte vital no recoge la vía aérea, la capnografía ni las causas reversibles.
- El nomograma vale solo para una ingesta única con hora conocida; algunos países usan una línea de 100 mg/L.
- No da dosis para pacientes reales. No se ha probado con estudiantes ni con claves de IA reales.

## Desarrollo

```bash
python3 build.py
node tests/nucleo_test.cjs && node tests/retos_test.cjs
python3 tests/smoke_test.py      # necesita Playwright; axe-core opcional
```

## Autoría

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- José Manuel Ramos Rincón ([0000-0002-6501-9867](https://orcid.org/0000-0002-6501-9867)), Universidad Miguel Hernández de Elche
- María Matilde González Tejera (ORCID pendiente), Universidad Miguel Hernández de Elche
- María Ángeles Carbonell Torregrosa ([0000-0002-4418-8442](https://orcid.org/0000-0002-4418-8442)), Universidad Miguel Hernández de Elche
- Adriana Gil Rodrigo (ORCID pendiente), Universidad Miguel Hernández de Elche
- María Elena Díaz Fernández (ORCID pendiente), Universidad Miguel Hernández de Elche
- Pablo Marco Rico ([0000-0002-7971-6591](https://orcid.org/0000-0002-7971-6591)), Universidad Miguel Hernández de Elche
- Pedro Llorens Soriano ([0000-0002-9291-7179](https://orcid.org/0000-0002-9291-7179)), Universidad Miguel Hernández de Elche (profesorado externo)

## Investigación

La app no produce por sí sola evidencia publicable. Para publicar resultados hacen falta la aprobación del OEP de la UMH, consentimiento informado y, idealmente, un prerregistro en OSF.

## Licencia

MIT. Véase `LICENSE`.
