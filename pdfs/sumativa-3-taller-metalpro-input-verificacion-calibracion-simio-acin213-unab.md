---
titulo: Sumativa 3 de Simulación de Sistemas Industriales (ACIN213, UNAB): input, verificación y calibración en el taller MetalPro con SIMIO
titulo_en: Industrial Systems Simulation summative 3 (ACIN213, UNAB): input modeling, verification and calibration of the MetalPro workshop in SIMIO
slug_en: industrial-systems-simulation-summative-3-metalpro-input-verification-calibration-simio-unab
curso: Simulación de Sistemas Industriales
universidad: UNAB
tipo: Evaluación sumativa
archivo: sumativa-3-simulacion-de-sistemas-industriales-acin213-unab.pdf
fecha: 2026-11-29
palabras: ACIN213, acin213, simulación de sistemas industriales, sumativa 3, semana 9, caso MetalPro, taller metalmecánico, SIMIO, modelación del input, datos_input.xlsx, histograma, distribución candidata, estimación de parámetros, método de los momentos, máxima verosimilitud, prueba de bondad de ajuste, chi cuadrado, Kolmogórov-Smirnov, modelo de input multivariado, correlación tamaño de lote y tiempo de descarga, llegadas no estacionarias, tasa por franja horaria, series de tiempo, verificación del modelo, calibración, validación, fuentes de error, Universidad Andrés Bello
palabras_en: industrial systems simulation, summative assessment 3, MetalPro case, machining workshop, SIMIO, input modeling, histogram, candidate distribution, parameter estimation, method of moments, maximum likelihood, goodness-of-fit test, chi-square, Kolmogorov-Smirnov, multivariate input model, lot size and unloading time correlation, non-stationary arrivals, hourly arrival rate, time series, model verification, calibration, validation, sources of error, Universidad Andrés Bello
descripcion: Sumativa 3 de Simulación de Sistemas Industriales (ACIN213, Universidad Andrés Bello): ajuste de distribuciones y pruebas de bondad de ajuste, modelos de input multivariados y de llegadas variables, y construcción, verificación y calibración en SIMIO del taller MetalPro.
descripcion_en: Summative assessment 3 in Industrial Systems Simulation (ACIN213, Universidad Andrés Bello, Chile): distribution fitting and goodness-of-fit tests, multivariate and time-varying arrival input models, and building, verifying and calibrating the MetalPro workshop model in SIMIO.
---
## Caso: taller MetalPro

El taller metalmecánico MetalPro fabrica tres tipos de piezas con dos máquinas CNC y una zona de inspección. Las piezas llegan en una proporción de 45 % tipo 1, 30 % tipo 2 y 25 % tipo 3. Las tipo 1 se procesan solo en la Máquina 1; las tipo 2 pasan por la Máquina 1 y luego por la Máquina 2; las tipo 3 pasan por la Máquina 2 y luego por la Máquina 1. Al final, un operario inspecciona todas las piezas: las defectuosas se eliminan y las conformes salen del sistema. El taller opera en turnos de 8 horas y la demanda se concentra en las primeras horas. El archivo datos_input.xlsx contiene tiempos entre llegadas, tiempos de proceso por tipo y máquina, tiempos y resultados de inspección, tamaños de lote y tiempos de descarga.

## Parte 1: estimación de parámetros y pruebas de bondad de ajuste

a) Para los tiempos entre llegadas, los tiempos de proceso de un tipo de pieza en una máquina y los tiempos de inspección, construyan el histograma y propongan una distribución candidata según su forma y sus estadísticos descriptivos.

b) Estimen los parámetros de cada distribución, indicando si usaron el método de los momentos o el de máxima verosimilitud y por qué.

c) Apliquen a cada variable una prueba de bondad de ajuste al 95 % de confianza (χ² o Kolmogórov-Smirnov), justificando la elección y presentando hipótesis, estadístico, valor crítico y conclusión.

## Parte 2: modelos de input multivariados y de series de tiempo

a) Analicen la relación entre el tamaño de los lotes y su tiempo de descarga (gráfico de dispersión y coeficiente de correlación) y determinen si deben tratarse como independientes o con un modelo multivariado.

b) Comparen la tasa de llegadas por franja horaria del turno y determinen si corresponde una tasa constante o un modelo que varíe en el tiempo.

c) Indiquen qué modelo de input es adecuado en cada caso y qué efecto tendría sobre la precisión de la simulación la alternativa descartada.

## Parte 3: verificación y calibración del modelo

a) Construyan el modelo en SIMIO con las distribuciones ajustadas (tabla de tipos de pieza y su mix, tablas de secuencia para las rutas, tiempos por tipo, inspección y separación de piezas conformes y defectuosas).

b) Verifiquen el modelo con al menos dos procedimientos (por ejemplo, seguimiento de una entidad, conteo de entidades por tipo o prueba de caso extremo), indicando qué comprobó cada uno y su resultado.

c) Calibren el modelo comparándolo con los registros históricos, identificando las diferencias y justificando los ajustes realizados.

d) Identifiquen las posibles fuentes de error, la etapa del proyecto en que se originan y cómo detectarlas.

[en]
## Case: MetalPro workshop

The MetalPro machining workshop makes three part types with two CNC machines and an inspection area. Parts arrive in a mix of 45 % type 1, 30 % type 2 and 25 % type 3. Type 1 parts are processed only on Machine 1; type 2 parts go through Machine 1 and then Machine 2; type 3 parts go through Machine 2 and then Machine 1. Finally, an operator inspects every part: defective parts are scrapped and conforming parts leave the system. The workshop runs 8-hour shifts and demand is concentrated in the first hours. The file datos_input.xlsx contains interarrival times, processing times by part type and machine, inspection times and results, lot sizes and unloading times.

## Part 1: parameter estimation and goodness-of-fit tests

a) For interarrival times, processing times of one part type on one machine, and inspection times, build the histogram and propose a candidate distribution based on its shape and descriptive statistics.

b) Estimate the parameters of each distribution, stating whether you used the method of moments or maximum likelihood and why.

c) Apply a goodness-of-fit test at 95 % confidence to each variable (χ² or Kolmogorov-Smirnov), justifying the choice and presenting the hypotheses, test statistic, critical value and conclusion.

## Part 2: multivariate and time-series input models

a) Analyze the relationship between lot size and unloading time (scatter plot and correlation coefficient) and decide whether to treat them as independent or with a multivariate model.

b) Compare the arrival rate by time slot within the shift and decide whether a constant rate or a time-varying model is appropriate.

c) State which input model is appropriate in each case and how the rejected alternative would affect simulation accuracy.

## Part 3: model verification and calibration

a) Build the model in SIMIO with the fitted distributions (part-type table with its mix, sequence tables for the routes, processing times by type, inspection and separation of conforming and defective parts).

b) Verify the model with at least two procedures (for example, tracing one entity, counting entities by type or an extreme-case test), stating what each checked and its result.

c) Calibrate the model against the historical records, identifying the differences and justifying the adjustments made.

d) Identify possible sources of error, the project stage where each originates and how to detect it.
