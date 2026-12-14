---
titulo: Examen de Investigación de Operaciones EIN7937 (UDLA): programación lineal, árbol de decisión, método húngaro y Ford-Fulkerson
titulo_en: Operations Research exam EIN7937 (UDLA): linear programming, decision tree, Hungarian method and Ford-Fulkerson
slug_en: operations-research-exam-ein7937-linear-programming-decision-tree-hungarian-ford-fulkerson-udla
curso: Investigación de Operaciones
universidad: UDLA
tipo: Examen
archivo: examen-investigacion-de-operaciones-ein7937-udla.docx
fecha: 2026-12-13
palabras: investigación de operaciones, EIN7937, UDLA, Universidad de Las Américas, examen, programación lineal, consultores senior y analistas junior, NexaTech, método simplex, última tabla simplex, precio sombra, análisis de decisiones, árbol de decisión, valor monetario esperado, VME, valor de la información, plan de mantenimiento de flota, problema de asignación, método húngaro, flujo máximo, algoritmo de Ford-Fulkerson, red eléctrica
palabras_en: operations research, EIN7937, UDLA, Universidad de Las Américas, exam, linear programming, senior consultants and junior analysts, simplex method, final simplex tableau, shadow price, decision analysis, decision tree, expected monetary value, EMV, value of information, fleet maintenance plan, assignment problem, Hungarian method, maximum flow, Ford-Fulkerson algorithm, power network
descripcion: Examen de Investigación de Operaciones (EIN7937, Universidad de Las Américas, Chile): programación lineal con análisis de la última tabla simplex, árbol de decisión con VME, asignación por el método húngaro y flujo máximo con Ford-Fulkerson.
descripcion_en: Operations Research exam (EIN7937, Universidad de Las Américas, Chile): linear programming with final simplex tableau analysis, decision tree with EMV, assignment by the Hungarian method and maximum flow with Ford-Fulkerson.
---
## Problema 1: Programación lineal, planificación de un equipo de consultoría (25 puntos)

La consultora de transformación digital "NexaTech" está conformando un equipo para un nuevo proyecto con dos tipos de perfiles: Consultores Senior y Analistas Junior. Condiciones operativas:

- Proporción de mentoría: el número de Analistas Junior debe ser mayor o igual al número de Consultores Senior.
- Límite de carga de supervisión: el número de Analistas Junior no debe superar el triple del número de Consultores Senior.
- Disponibilidad de mercado: solo hay 25 Consultores Senior y 40 Analistas Junior disponibles.

La rentabilidad diaria es de $300 por cada Consultor Senior y $180 por cada Analista Junior. Se desea saber cuántos de cada perfil contratar para obtener el máximo beneficio diario.

- a) Formule el modelo de programación lineal: a.1) variables de decisión, a.2) función objetivo y a.3) restricciones.
- b) Resuelva el modelo en forma analítica o con software (R, Python, Excel-Solver, LINGO o POM-QM) e interprete el valor óptimo de cada variable y de la función objetivo.
- c) Con la última tabla del método simplex tabular (P1 = Consultores Senior, P2 = Analistas Junior; P3 a P6 holguras de mentoría, carga, disponibilidad de Senior y disponibilidad de Junior; solución P1 = 25, P2 = 40, Z = 14 700; Zj − Cj de P5 = 300 y de P6 = 180), indique sin resolver de nuevo qué sucede con el beneficio máximo si la disponibilidad de Analistas Junior aumenta de 40 a 41. Explique su respuesta.

## Problema 2: Análisis de decisiones, plan de mantenimiento de flota (25 puntos)

La empresa de delivery "RutaExpress" debe elegir un plan de mantenimiento para su flota de vehículos eléctricos durante 5 años:

- Plan Constante: implementación de US$4.000 y mantenimiento anual cerrado de US$150.
- Plan Flexible: costo inicial de US$3.200; mantenimiento anual de US$0 (35 %), US$150 (45 %) o US$400 (20 %).

Antes de decidir puede pagar US$130 a un especialista en baterías para auditar la flota del Plan Flexible; hay un 70 % de probabilidad de informe favorable. Con informe favorable: 55 % sin costo, 35 % US$150 y 10 % US$400. Con informe desfavorable: 5 % sin costo, 20 % US$150 y 75 % US$400.

- a) Dibuje el árbol de decisión e indique el Valor Monetario Esperado (VME) en cada nodo.
- b) Indique si se debe contratar al especialista y por qué.
- c) Indique qué plan recomendaría y por qué.
- d) Si el informe del Plan Flexible es desfavorable, ¿cuál es el costo monetario esperado?

## Problema 3: Problema de asignación, estudio de arquitectura (25 puntos)

El estudio "Andes Design" debe asignar tres tareas (Casa Costa, Edificio Central y Remodelación de Museo) a tres arquitectos (Carla, Diego y Elena), una tarea por arquitecto, minimizando el total de horas-hombre:

- Carla: 9, 11, 14.
- Diego: 6, 15, 13.
- Elena: 3, 8, 10.

- a) Aplicando el método húngaro, obtenga la asignación óptima y el costo mínimo total.
- b) Formule el problema de programación lineal del modelo de asignación (variables, función objetivo y todas las restricciones).

## Problema 4: Algoritmo de Ford-Fulkerson, red de distribución eléctrica (25 puntos)

Una compañía eléctrica transmite energía desde la central S hasta la subestación T a través de las subestaciones A, B, C y D. Capacidades en MW: S→A 12, S→B 9, A→C 6, A→D 8, B→A 5, B→D 7, C→T 11, D→C 9, D→T 10.

- a) Dibuje el grafo dirigido con nodos, arcos y capacidades.
- b) Con el algoritmo de Ford-Fulkerson, determine el flujo máximo de S a T mostrando cada iteración (camino de aumento, cuello de botella y flujo acumulado).

[en]

## Problem 1: Linear programming, consulting team planning (25 points)

The digital transformation consultancy "NexaTech" is building a project team with two profiles: Senior Consultants and Junior Analysts. Operating conditions:

- Mentoring ratio: the number of Junior Analysts must be at least the number of Senior Consultants.
- Supervision limit: the number of Junior Analysts must not exceed three times the number of Senior Consultants.
- Market availability: only 25 Senior Consultants and 40 Junior Analysts are available.

Daily profit is $300 per Senior Consultant and $180 per Junior Analyst. Find how many of each to hire to maximize daily profit.

- a) Formulate the linear programming model: a.1) decision variables, a.2) objective function, a.3) constraints.
- b) Solve the model analytically or with software (R, Python, Excel Solver, LINGO or POM-QM) and interpret the optimal values.
- c) Using the final simplex tableau (P1 = Senior, P2 = Junior; P3 to P6 slacks of mentoring, supervision, Senior availability and Junior availability; solution P1 = 25, P2 = 40, Z = 14,700; Zj − Cj of P5 = 300 and of P6 = 180), state without re-solving what happens to the maximum profit if Junior availability rises from 40 to 41. Explain.

## Problem 2: Decision analysis, fleet maintenance plan (25 points)

Delivery company "RutaExpress" must choose a maintenance plan for its electric fleet for 5 years:

- Fixed plan: US$4,000 setup and a closed annual maintenance contract of US$150.
- Flexible plan: US$3,200 setup; annual maintenance of US$0 (35%), US$150 (45%) or US$400 (20%).

Before deciding it can pay US$130 to a battery specialist to audit the Flexible-plan fleet; there is a 70% chance of a favorable report. Favorable: 55% no cost, 35% US$150, 10% US$400. Unfavorable: 5% no cost, 20% US$150, 75% US$400.

- a) Draw the decision tree with the expected monetary value (EMV) at each node.
- b) Should the specialist be hired? Why?
- c) Which plan do you recommend and why?
- d) If the report on the Flexible plan is unfavorable, what is the expected monetary cost?

## Problem 3: Assignment problem, architecture studio (25 points)

"Andes Design" must assign three tasks (Beach House, Central Building, Museum Remodel) to three architects (Carla, Diego, Elena), one task each, minimizing total man-hours:

- Carla: 9, 11, 14.
- Diego: 6, 15, 13.
- Elena: 3, 8, 10.

- a) Using the Hungarian method, find the optimal assignment and the minimum total cost.
- b) Formulate the assignment model as a linear program (variables, objective function and all constraints).

## Problem 4: Ford-Fulkerson algorithm, power distribution network (25 points)

A power company transmits energy from plant S to substation T through substations A, B, C and D. Capacities in MW: S→A 12, S→B 9, A→C 6, A→D 8, B→A 5, B→D 7, C→T 11, D→C 9, D→T 10.

- a) Draw the directed graph with nodes, arcs and capacities.
- b) Using the Ford-Fulkerson algorithm, find the maximum flow from S to T showing every iteration (augmenting path, bottleneck and cumulative flow).
