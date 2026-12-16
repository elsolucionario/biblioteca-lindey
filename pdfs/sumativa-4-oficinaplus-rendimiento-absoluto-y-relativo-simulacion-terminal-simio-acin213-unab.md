---
titulo: Sumativa 4 de Simulación de Sistemas Industriales (ACIN213, UNAB): rendimiento absoluto y relativo del caso OficinaPlus en SIMIO
titulo_en: Industrial Systems Simulation summative 4 (ACIN213, UNAB): absolute and relative performance of the OficinaPlus case in SIMIO
slug_en: industrial-systems-simulation-summative-4-oficinaplus-absolute-relative-performance-simio-unab
curso: Simulación de Sistemas Industriales
universidad: UNAB
tipo: Evaluación sumativa
archivo: sumativa-4-simulacion-de-sistemas-industriales-acin213-unab.pdf
fecha: 2026-12-15
palabras: ACIN213, acin213, simulación de sistemas industriales, sumativa 4, semana 11, caso OficinaPlus, fabricación de escritorios, SIMIO, simulación terminal, simulación estable, warm-up, método de Welch, medias por lotes, réplicas, intervalo de confianza 95 %, half-width, número de réplicas, rendimiento absoluto, rendimiento relativo, números aleatorios comunes, Combiner, Reliability Logic, cuello de botella, Universidad Andrés Bello
palabras_en: ACIN213, industrial systems simulation, summative 4, OficinaPlus case, desk manufacturing, SIMIO, terminating simulation, steady-state simulation, warm-up, Welch method, batch means, replications, 95% confidence interval, half-width, number of replications, absolute performance, relative performance, common random numbers, bottleneck, Universidad Andrés Bello
descripcion: Sumativa 4 de Simulación de Sistemas Industriales (ACIN213, Universidad Andrés Bello): modelo SIMIO del caso OficinaPlus, simulación terminal, intervalos de confianza, comparación de escenarios y cuello de botella.
descripcion_en: Summative 4 in Industrial Systems Simulation (ACIN213, Universidad Andrés Bello, Chile): SIMIO model of the OficinaPlus case, terminating simulation, confidence intervals, scenario comparison and bottleneck.
---
## Caso: OficinaPlus

La empresa OficinaPlus fabrica escritorios. Desde una estación anterior llegan carros con cubiertas (6 unidades, cada 12 minutos, exponencial) y con patas (24 unidades, cada 16 minutos, exponencial). Todas las piezas pasan por barnizado con 4 máquinas: cada cubierta demora Normal (2,5; 0,5) minutos y cada pata exactamente 1,2 minutos. En el ensamble cada escritorio requiere 1 cubierta y 4 patas, con tiempo Uniforme (4, 7) minutos; la ensambladora falla en promedio cada 90 minutos (exponencial) y su reparación demora 6 minutos. Cada escritorio es llevado por una grúa a la empacadora con menor cola, entre dos disponibles, con tiempo Triangular (4, 8, 11) minutos. La jornada es de 10 horas diarias.

## Parte 1: construcción del modelo y experimento

Construya el modelo en SIMIO (dos Source con llegadas por lotes, tabla de tiempos de barnizado por tipo de pieza, Combiner para el ensamble, falla en Reliability Logic, grúa con ruteo a la empacadora de menor cola) y configure un experimento con 30 réplicas de una jornada para el escenario base y para el Escenario B (una segunda ensambladora idéntica, con sus fallas).

## Parte 2: tipo de simulación y naturaleza estocástica del output

- a) Indique si el estudio es una simulación terminal o estable (evento de término, condiciones iniciales, unidad de observación) y si corresponde aplicar warm-up.
- b) Describa qué cambiaría si la planta operara 24/7 (warm-up, método de Welch o medias por lotes).
- c) Reporte la media y el intervalo de confianza al 95 % de la producción diaria, del tiempo promedio en el sistema y de la utilización de la ensambladora y las empacadoras, e interprete el half-width.
- d) Determine cuántas réplicas se necesitan para estimar la producción diaria con un error de ±1 escritorio al 95 % (n ≈ (t·s/h)²).

## Parte 3: medidas de rendimiento absoluto y relativo

- a) Tabla de medidas absolutas del escenario base: producción, tiempo en el sistema, utilización de cada recurso y escritorios en espera.
- b) Las mismas medidas para el Escenario B y comparación con intervalos de confianza al 95 % (traslape o no).
- c) Papel de los números aleatorios comunes y por qué comparar solo medias es insuficiente.

## Parte 4: descomposición del sistema de manufactura

- a) Identifique cómo se presentan en OficinaPlus el flujo y layout, la capacidad, la variabilidad, las fallas, los buffers y las políticas de operación.
- b) Para cada elemento, indique qué medida de rendimiento afecta y en qué sentido.
- c) Identifique el elemento limitante en el escenario base y en el Escenario B con datos de utilización.

[en]

## Case: OficinaPlus

OficinaPlus manufactures desks. Carts arrive from a previous station with tops (6 units, every 12 minutes, exponential) and legs (24 units, every 16 minutes, exponential). All parts go through varnishing with 4 machines: each top takes Normal (2.5, 0.5) minutes and each leg exactly 1.2 minutes. Assembly needs 1 top and 4 legs per desk, Uniform (4, 7) minutes; the assembler fails on average every 90 minutes (exponential) and repair takes 6 minutes. A crane carries each desk to the packer with the shorter queue (two available), Triangular (4, 8, 11) minutes. The shift is 10 hours a day.

## Part 1: model and experiment

Build the model in SIMIO (two batch Sources, varnishing time table by part type, Combiner for assembly, failure in Reliability Logic, crane routing to the shortest-queue packer) and run 30 replications of one shift for the base scenario and Scenario B (a second identical assembler, with its failures).

## Part 2: type of simulation and stochastic output

- a) Is the study a terminating or steady-state simulation (end event, initial conditions, observation unit)? Is a warm-up needed?
- b) What would change if the plant ran 24/7 (warm-up, Welch's method or batch means)?
- c) Report the mean and 95% confidence interval of daily output, time in system and utilization of the assembler and packers, and interpret the half-width.
- d) How many replications are needed to estimate daily output within ±1 desk at 95% (n ≈ (t·s/h)²)?

## Part 3: absolute and relative performance

- a) Table of absolute measures for the base scenario: output, time in system, utilization of each resource and desks waiting.
- b) Same measures for Scenario B and comparison with 95% confidence intervals (overlap or not).
- c) Role of common random numbers and why comparing means alone is not enough.

## Part 4: decomposition of the manufacturing system

- a) Describe how flow and layout, capacity, variability, failures, buffers and operating policies appear in OficinaPlus.
- b) For each element, state which performance measure it affects and in which direction.
- c) Identify the limiting element in the base scenario and in Scenario B, backed by utilization data.
