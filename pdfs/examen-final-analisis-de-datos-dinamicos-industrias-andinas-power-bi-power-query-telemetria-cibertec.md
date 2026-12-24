---
titulo: Examen final de Análisis de Datos Dinámicos (Cibertec, 7645): Industrias Andinas con Power BI y Power Query (telemetría, producción, calidad, mantenimiento y energía)
titulo_en: Dynamic Data Analysis final exam (Cibertec, 7645): Industrias Andinas with Power BI and Power Query (telemetry, production, quality, maintenance and energy)
slug_en: dynamic-data-analysis-final-exam-industrias-andinas-power-bi-power-query-telemetry-cibertec
curso: Análisis de Datos Dinámicos
universidad: CIBERTEC
tipo: Examen
archivo: examen-final-analisis-de-datos-dinamicos-7645-cibertec.docx
fecha: 2026-12-23
palabras: análisis de datos dinámicos, 7645, Cibertec, evaluación final, examen práctico, Power BI Desktop, Power Query, Industrias Andinas, telemetría de maquinaria, órdenes de producción, mantenimiento, inspección de calidad, consumo energético, JSON, CSV, Excel, heterogeneidad estructural sintáctica semántica y temporal, armonización de datos, conversión de Fahrenheit a Celsius, normalización de categorías, nulos y duplicados, alertas de temperatura y vibración, cumplimiento del plan, porcentaje de defectos, minutos de parada, kWh por periodo tarifario, dashboard, hallazgos y recomendaciones
palabras_en: dynamic data analysis, 7645, Cibertec, final exam, practical exam, Power BI Desktop, Power Query, machine telemetry, production orders, maintenance, quality inspection, energy consumption, JSON, CSV, Excel, structural syntactic semantic and temporal heterogeneity, data harmonization, Fahrenheit to Celsius conversion, category normalization, nulls and duplicates, temperature and vibration alerts, plan compliance, defect rate, downtime minutes, kWh by tariff period, dashboard, findings and recommendations
descripcion: Examen final de Análisis de Datos Dinámicos (Cibertec, 7645): integrar en Power BI y Power Query datos de telemetría, producción, mantenimiento, calidad y energía de Industrias Andinas, validar su calidad, calcular indicadores y construir un dashboard con hallazgos y recomendaciones.
descripcion_en: Dynamic Data Analysis final exam (Cibertec, 7645): integrate telemetry, production, maintenance, quality and energy data for Industrias Andinas in Power BI and Power Query, check data quality, compute KPIs and build a dashboard with findings and recommendations.
---
## Caso: Industrias Andinas S.A.C.

Industrias Andinas S.A.C. fabrica componentes metálicos para el sector automotriz. En las últimas semanas la gerencia ha observado menor productividad en algunas líneas, paradas no planificadas, más productos defectuosos, variaciones de temperatura y vibración en las máquinas y mayor consumo energético. La información está repartida en distintos sistemas y formatos: telemetría de maquinaria, órdenes de producción, mantenimiento e inspección de calidad en CSV, consumo energético en JSON y catálogos de máquinas, líneas y límites operativos en Excel. Como integrante del equipo de mejora continua, debe consolidar la información en Power BI Desktop y Power Query, evaluar la calidad de los datos, detectar patrones operativos y presentar recomendaciones, distinguiendo asociación temporal de causalidad.

## Pregunta 1: Exploración y heterogeneidad (3 puntos)

Importe los archivos CSV, JSON y Excel, expandiendo los registros del JSON en Power Query, y renombre las consultas (Telemetria, Produccion, Mantenimiento, Calidad, Energia, Maquinas y Lineas). Construya una matriz con formato, campos clave, granularidad temporal y problemas identificados, y clasifique ejemplos de heterogeneidad estructural, sintáctica, semántica y temporal.

## Pregunta 2: Integración y armonización (5 puntos)

En Telemetria cree Temperatura_C convirtiendo de °F a °C cuando corresponda y redondeando a un decimal. Normalice los estados de máquina, los tipos de mantenimiento y los periodos tarifarios; convierta las fechas a Fecha/Hora con la configuración regional adecuada; combine Telemetria con Maquinas por machine_id para traer el nombre y los límites de temperatura y vibración, y defina relaciones justificadas entre tablas sin duplicar mediciones de distinta granularidad.

## Pregunta 3: Calidad y análisis operativo (6 puntos)

Cuente nulos y duplicados antes de corregir. Clasifique las lecturas con alertas de temperatura y de vibración por separado; en Produccion calcule unidades no defectuosas y el cumplimiento del plan, identificando órdenes por debajo del 90 %; en Calidad valide las cantidades y calcule el porcentaje de defectos; analice los minutos de parada por máquina, causa y tipo, y los kWh por máquina y periodo tarifario. Compare producción, paradas, calidad y consumo por línea o periodo, identificando patrones y los límites de los datos.

## Pregunta 4: Dashboard y decisiones (6 puntos)

Construya las páginas Resumen de planta, Producción, Condición de máquinas, Mantenimiento y energía, y Calidad, con filtros temporales y por línea. Presente tres hallazgos y dos recomendaciones respaldadas por indicadores.

[en]

## Case: Industrias Andinas S.A.C.

Industrias Andinas S.A.C. makes metal components for the automotive industry. In recent weeks management has seen lower productivity on some lines, unplanned stoppages, more defective products, temperature and vibration swings in the machines and higher energy use. The data are spread across systems and formats: machine telemetry, production orders, maintenance and quality inspection in CSV, energy use in JSON, and catalogs of machines, lines and operating limits in Excel. As part of the continuous improvement team, consolidate the data in Power BI Desktop and Power Query, assess data quality, find operating patterns and recommend improvements, telling temporal association apart from causation.

## Problem 1: Exploration and heterogeneity (3 points)

Import the CSV, JSON and Excel files, expanding the JSON records in Power Query, and rename the queries (Telemetria, Produccion, Mantenimiento, Calidad, Energia, Maquinas and Lineas). Build a matrix with format, key fields, time granularity and issues found, and classify examples of structural, syntactic, semantic and temporal heterogeneity.

## Problem 2: Integration and harmonization (5 points)

In Telemetria create Temperatura_C, converting °F to °C where needed and rounding to one decimal. Normalize machine states, maintenance types and tariff periods; convert dates to Date/Time with the right locale; merge Telemetria with Maquinas on machine_id to bring the name and the temperature and vibration limits; and define justified relationships between tables without duplicating measurements of different granularity.

## Problem 3: Data quality and operational analysis (6 points)

Count nulls and duplicates before fixing them. Flag temperature and vibration alerts separately; in Produccion compute non-defective units and plan compliance, finding orders below 90%; in Calidad validate quantities and compute the defect rate; analyze downtime minutes by machine, cause and type, and kWh by machine and tariff period. Compare production, downtime, quality and energy by line or period, identifying patterns and the limits of the data.

## Problem 4: Dashboard and decisions (6 points)

Build the pages Plant summary, Production, Machine condition, Maintenance and energy, and Quality, with time and line filters. Present three findings and two recommendations backed by indicators.
