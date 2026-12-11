---
curso: Investigación de Operaciones
universidad: UNMSM
tema: PERT/CPM de 9 actividades: tiempo esperado, varianza, ruta crítica, probabilidad de terminar en 22 semanas y compresión (crashing)
etiqueta: Pregunta 3
imagen: Lindey_InvOperaciones_UNMSM_Pregunta3.jpg
fecha: 2026-12-11
palabras: investigación de operaciones, gestión de proyectos, PERT, CPM, UNMSM, tiempo esperado, varianza, red AON, red AOA, rutas, ruta crítica, duración esperada, distribución normal, probabilidad de culminación, crashing, compresión de actividades, costo de aceleración, costo mínimo
tema_en: PERT/CPM with 9 activities: expected time, variance, critical path, probability of finishing in 22 weeks and crashing
palabras_en: operations research, project management, PERT, CPM, UNMSM, expected time, variance, AON network, AOA network, paths, critical path, expected duration, normal distribution, completion probability, crashing, crash cost, minimum cost
---
La gerencia de operaciones está planificando la construcción e implementación de una nueva planta automatizada. El proyecto tiene 9 actividades (tiempos en semanas: optimista a, más probable m, pesimista b; costo normal; tiempo tope y costo tope):

- A (sin predecesor): 2, 4, 6; $2,000; tope 3 semanas, $2,600.
- B (sin predecesor): 3, 5, 7; $3,000; tope 3, $4,200.
- C (A): 4, 6, 14; $4,500; tope 5, $5,700.
- D (A, B): 2, 3, 4; $1,800; tope 2, $2,300.
- E (B): 3, 5, 7; $2,400; tope 4, $3,100.
- F (C, D): 3, 4, 5; $2,500; tope 2, $3,400.
- G (D, E): 5, 7, 9; $3,200; tope 5, $4,000.
- H (F): 1, 2, 3; $1,500; tope 1, $2,100.
- I (G, H): 2, 3, 10; $2,800; tope 2, $3,700.

a) Calcule el tiempo esperado (te) y la varianza (σ²) de cada actividad. Dibuje el diagrama de red (AON o AOA), identifique todas las rutas posibles, determine la ruta crítica y la duración esperada total del proyecto.

b) Calcule la probabilidad de que el proyecto culmine en un plazo máximo de 22 semanas.

c) Asumiendo los tiempos esperados (te) como tiempos normales determinísticos, el directorio exige reducir la duración total del proyecto en 2 semanas. Determine paso a paso qué actividades deben comprimirse para lograr este objetivo al mínimo costo adicional posible, e indique el costo total final del proyecto.

[en]
Operations management is planning the construction and start-up of a new automated plant. The project has 9 activities (times in weeks: optimistic a, most likely m, pessimistic b; normal cost; crash time and crash cost):

- A (none): 2, 4, 6; $2,000; crash 3 weeks, $2,600.
- B (none): 3, 5, 7; $3,000; crash 3, $4,200.
- C (A): 4, 6, 14; $4,500; crash 5, $5,700.
- D (A, B): 2, 3, 4; $1,800; crash 2, $2,300.
- E (B): 3, 5, 7; $2,400; crash 4, $3,100.
- F (C, D): 3, 4, 5; $2,500; crash 2, $3,400.
- G (D, E): 5, 7, 9; $3,200; crash 5, $4,000.
- H (F): 1, 2, 3; $1,500; crash 1, $2,100.
- I (G, H): 2, 3, 10; $2,800; crash 2, $3,700.

a) Compute the expected time (te) and variance (σ²) of each activity, draw the network (AON or AOA), list all paths, and find the critical path and the expected project duration.

b) Compute the probability that the project finishes within 22 weeks.

c) Treating te as deterministic normal times, management requires cutting the project duration by 2 weeks. Determine step by step which activities to crash at minimum extra cost and state the final total project cost.
