---
titulo: Tarea S6 Set C de Análisis e Interpretación de Datos en Minería (IACC): mina Santa Fe, normalización en Excel, BUSCARV e ÍNDICE-COINCIDIR, tabla dinámica, TMEF-TMPR y dashboard
titulo_en: Mining Data Analysis and Interpretation week 6 task, Set C (IACC): Santa Fe mine, Excel normalization, VLOOKUP and INDEX-MATCH, pivot table, MTBF-MTTR and dashboard
slug_en: mining-data-analysis-week-6-set-c-santa-fe-mine-excel-vlookup-index-match-pivot-table-mtbf-mttr-dashboard-iacc
curso: Análisis e Interpretación de Datos en Minería
universidad: IACC
tipo: Tarea
archivo: s6-tarea-set-c-analisis-e-interpretacion-de-datos-en-mineria-iacc.pdf
fecha: 2027-01-01
palabras: análisis e interpretación de datos en minería, IACC, Chile, tarea semana 6, set C, ANIDM1201, mina subterránea Santa Fe, Excel, normalización de bases de datos, tabla de Excel, validación de datos, BUSCARV, ÍNDICE y COINCIDIR, tabla dinámica, toneladas, costo operativo, operación unitaria, TMEF, TMPR, confiabilidad, mantenibilidad, ASARCO, cumplimiento del plan, costo unitario USD/t, dashboard, KPI, formato condicional, jumbo Sandvik DD422, LHD CAT R1700, camión Toro 40D
palabras_en: mining data analysis and interpretation, IACC, Chile, week 6 task, set C, ANIDM1201, Santa Fe underground mine, Excel, database normalization, Excel table, data validation, VLOOKUP, INDEX and MATCH, pivot table, tonnes, operating cost, unit operation, MTBF, MTTR, reliability, maintainability, ASARCO, plan compliance, unit cost USD/t, dashboard, KPI, conditional formatting, Sandvik DD422 jumbo, CAT R1700 LHD, Toro 40D truck
descripcion: Tarea semana 6 (Set C) de Análisis e Interpretación de Datos en Minería del IACC: datos de la mina Santa Fe en Excel; normalización y validación, BUSCARV e ÍNDICE-COINCIDIR, tabla dinámica de costos, TMEF y TMPR, cumplimiento del plan y dashboard de KPI.
descripcion_en: Week 6 task (Set C) in Mining Data Analysis and Interpretation at IACC (Chile): Santa Fe mine data in Excel; normalization and validation, VLOOKUP and INDEX-MATCH, cost pivot table, MTBF and MTTR, plan compliance and KPI dashboard.
---
## Caso: mina subterránea Santa Fe

La mina subterránea Santa Fe opera con un jumbo de perforación JUM-01 (Jumbo Sandvik DD422), una pala LHD-05 (Pala LHD CAT R1700) para la extracción del mineral y un camión de bajo perfil CAM-03 (Camión bajo perfil Toro 40D) para el transporte interior mina. El área de planificación gestiona la información operacional de estos equipos en Microsoft Excel, consolidando diariamente los reportes de turno y mensualmente la base de datos de producción y costos de extracción y transporte.

Con el propósito de estandarizar el procesamiento de esta información, la mina dispone de una tabla maestra de equipos (BaseEquipos), que registra el código, el área, la capacidad nominal y el estado de mantención de cada equipo, y que debe relacionarse con los reportes diarios de producción mediante funciones de búsqueda y referencia. Asimismo, el área de mantención registra los eventos de falla de cada equipo, clasificando las horas de detención según la metodología ASARCO para el cálculo de los indicadores de confiabilidad y mantenibilidad.

Toda la información del caso (reporte de turno sin procesar, tabla maestra de equipos, base de datos de producción y costos y registro de eventos de falla) está en el archivo Excel SET_C_Santa_Fe_ANIDM1201.xlsx, en las hojas Reporte_Turno, BaseEquipos, Produccion_Costos y Fallas; la hoja Dashboard se entrega en blanco para la última actividad.

## Pregunta 1

Revisa la hoja Reporte_Turno, correspondiente al reporte de turno sin procesar del equipo LHD-05 (Pala LHD CAT R1700).

a) Identifica al menos cuatro problemas de estructura o normalización presentes en los datos, indicando la celda o campo afectado.

b) Propón la estructura corregida de la base de datos (encabezados, tipo de dato de cada columna y regla de normalización aplicada a cada problema detectado) y constrúyela como una Tabla de Excel.

c) Diseña una regla de validación de datos para la columna Equipo que impida el ingreso de códigos inconsistentes en futuros reportes, especificando el tipo de validación utilizada y su configuración.

## Pregunta 2

En la hoja BaseEquipos se encuentra la tabla maestra de equipos de Santa Fe. En el reporte diario de producción, cada fila contiene únicamente el código de equipo (por ejemplo, "LHD-05") y se requiere incorporar automáticamente el campo Estado del equipo.

a) Utiliza la fórmula BUSCARV que permite traer el Estado desde BaseEquipos hacia el reporte de producción, indicando el valor concreto de cada argumento para este caso.

b) Usa la fórmula equivalente utilizando ÍNDICE y COINCIDIR.

c) El área de mantención agrega una nueva columna "Responsable" entre el Código y el Estado en BaseEquipos. Explica qué ocurre con cada una de las dos fórmulas anteriores tras este cambio y justifica cuál de las dos funciones resulta más robusta en este escenario.

## Pregunta 3

La hoja Produccion_Costos contiene la base de datos de producción y costos de Santa Fe correspondiente a noviembre, diciembre y enero.

a) Especifica cómo configurarías una tabla dinámica para obtener el total de toneladas y el costo operativo total por operación unitaria y por mes, indicando qué campo ubicarías en Filas, cuál en Columnas y cuáles en Valores, junto con la función de resumen utilizada en cada caso.

b) Construye la tabla dinámica y presenta los resultados obtenidos (toneladas y costo total por operación unitaria y mes).

c) Interpreta los resultados: ¿qué operación unitaria presenta el mayor costo operativo total del período? ¿Qué acción de gestión sugerirías?

## Pregunta 4

La hoja Fallas registra los eventos de falla de los equipos JUM-01 y LHD-05 durante un período de 15 días, junto con las horas de operación del período de cada equipo.

a) Calcula el Tiempo Medio Entre Fallas (TMEF) y el Tiempo Medio de Reparación (TMPR) de cada equipo.

b) Interpreta la diferencia: ¿cuál de los dos equipos presenta mayor confiabilidad? ¿Cuál presenta mayor mantenibilidad?

c) Considerando ambos indicadores en conjunto, ¿qué tipo de intervención de mantenimiento priorizarías para cada equipo (orientada a reducir la frecuencia de fallas o a mejorar la rapidez de la reparación)? Justifica.

## Pregunta 5

Con base en la hoja Produccion_Costos y el plan operacional mensual:

a) Calcula el porcentaje de cumplimiento del plan para cada operación unitaria y cada mes, y el costo unitario (USD/t) del trimestre para cada operación unitaria.

b) Diseña, en la hoja Dashboard, un dashboard operacional básico: propón al menos tres KPI para la parte superior del panel (indicando su fórmula y el rango de datos del que se calculan) y dos gráficos para la parte inferior (indicando el tipo de gráfico y qué compara o muestra cada uno), justificando por qué cada elemento responde a una pregunta de gestión concreta.

c) Aplica una regla de formato condicional basada en fórmulas a la tabla de porcentaje de cumplimiento, que muestre relleno rojo cuando el cumplimiento sea inferior a 95 %, amarillo entre 95 % y 100 %, y verde cuando sea igual o superior a 100 %.

[en]

## Case: Santa Fe underground mine

The Santa Fe underground mine operates a JUM-01 drilling jumbo (Sandvik DD422), an LHD-05 loader (CAT R1700 LHD) for ore extraction and a CAM-03 low-profile truck (Toro 40D) for haulage inside the mine. The planning department manages the operating data for these machines in Microsoft Excel, consolidating shift reports daily and the production and extraction/haulage cost database monthly.

To standardize how this information is processed, the mine keeps a master equipment table (BaseEquipos) recording each machine's code, area, nominal capacity and maintenance status; it must be linked to the daily production reports using lookup and reference functions. The maintenance department also logs each machine's failure events, classifying downtime hours under the ASARCO methodology to calculate reliability and maintainability indicators.

All the case data (raw shift report, master equipment table, production and cost database and failure log) is in the Excel file SET_C_Santa_Fe_ANIDM1201.xlsx, on the sheets Reporte_Turno, BaseEquipos, Produccion_Costos and Fallas; the Dashboard sheet is left blank for the last activity.

## Problem 1

Review the Reporte_Turno sheet, the raw shift report for the LHD-05 loader (CAT R1700 LHD).

a) Identify at least four structure or normalization problems in the data, naming the affected cell or field.

b) Propose the corrected database structure (headers, data type of each column and the normalization rule applied to each problem found) and build it as an Excel Table.

c) Design a data validation rule for the Equipo (equipment) column that prevents inconsistent codes from being entered in future reports, specifying the type of validation and its settings.

## Problem 2

The BaseEquipos sheet holds Santa Fe's master equipment table. In the daily production report, each row contains only the equipment code (for example, "LHD-05"), and the equipment Status field must be added automatically.

a) Write the VLOOKUP (BUSCARV) formula that brings the Status from BaseEquipos into the production report, giving the specific value of each argument for this case.

b) Write the equivalent formula using INDEX and MATCH (ÍNDICE and COINCIDIR).

c) The maintenance department inserts a new "Responsable" (person in charge) column between Code and Status in BaseEquipos. Explain what happens to each of the two formulas after this change and justify which function is more robust in this scenario.

## Problem 3

The Produccion_Costos sheet contains Santa Fe's production and cost database for November, December and January.

a) Specify how you would set up a pivot table to get total tonnes and total operating cost by unit operation and by month, stating which field goes in Rows, which in Columns and which in Values, and the summary function used in each case.

b) Build the pivot table and present the results (tonnes and total cost by unit operation and month).

c) Interpret the results: which unit operation has the highest total operating cost for the period? What management action would you suggest?

## Problem 4

The Fallas sheet logs the failure events of equipment JUM-01 and LHD-05 over a 15-day period, together with each machine's operating hours for the period.

a) Calculate the Mean Time Between Failures (MTBF) and the Mean Time To Repair (MTTR) of each machine.

b) Interpret the difference: which of the two machines is more reliable? Which has better maintainability?

c) Considering both indicators together, what type of maintenance intervention would you prioritize for each machine (aimed at reducing failure frequency or at speeding up repairs)? Justify.

## Problem 5

Based on the Produccion_Costos sheet and the monthly operating plan:

a) Calculate the plan compliance percentage for each unit operation and each month, and the quarterly unit cost (USD/t) for each unit operation.

b) Design a basic operational dashboard on the Dashboard sheet: propose at least three KPIs for the top of the panel (giving their formula and the data range they are calculated from) and two charts for the bottom (stating the chart type and what each compares or shows), justifying how each element answers a specific management question.

c) Apply a formula-based conditional formatting rule to the plan compliance table that fills red when compliance is below 95%, yellow between 95% and 100%, and green when it is 100% or higher.
