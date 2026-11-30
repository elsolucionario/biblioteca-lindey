---
titulo: Ejercicio Evaluado 2 de Investigación de Operaciones (UDLA): programación no lineal, KKT y matriz Hessiana en los fundos Los Aromos y Los Nogales
titulo_en: Operations Research Graded Exercise 2 (UDLA): nonlinear programming, KKT conditions and Hessian matrix for the Los Aromos and Los Nogales farms
slug_en: operations-research-graded-exercise-2-nonlinear-programming-kkt-hessian-farms-udla
curso: Investigación de Operaciones
universidad: UDLA
tipo: Trabajo grupal
archivo: ejercicio-evaluado-2-investigacion-de-operaciones-udla.pdf
fecha: 2026-11-29
palabras: investigación de operaciones, EIN7937, UDLA, Universidad de Las Américas, ejercicio evaluado 2, programación no lineal, PPNL, optimización restringida, condiciones de Karush-Kuhn-Tucker, KKT, multiplicadores de Lagrange, matriz Hessiana, puntos críticos, punto de silla, Excel Solver, POM-QM, Python, R, fundo Los Aromos, paltos, arándanos, fundo Los Nogales, nueces, fertilizante nitrogenado, fertilizante fosfatado, utilidad neta máxima
palabras_en: operations research, EIN7937, UDLA, Universidad de Las Américas, graded exercise 2, nonlinear programming, NLP, constrained optimization, Karush-Kuhn-Tucker conditions, KKT, Lagrange multipliers, Hessian matrix, critical points, saddle point, Excel Solver, POM-QM, Python, R, avocados, blueberries, walnuts, nitrogen fertilizer, phosphate fertilizer, maximum net profit
descripcion: Ejercicio Evaluado 2 de Investigación de Operaciones (EIN7937, Universidad de Las Américas, Chile): dos casos de programación no lineal, uno con restricciones y condiciones KKT (paltos y arándanos) y otro sin restricciones con matriz Hessiana (fertilizantes en nogales).
descripcion_en: Operations Research Graded Exercise 2 (EIN7937, Universidad de Las Américas, Chile): two nonlinear programming cases, one constrained with KKT conditions (avocados and blueberries) and one unconstrained with the Hessian matrix (fertilizers for walnut trees).
---
## Problema 1: Fundo agroexportador "Los Aromos" (60 puntos)

El fundo "Los Aromos", en la Región de Valparaíso, planifica destinar nuevas hectáreas a Paltos (x) y Arándanos (y) para maximizar la utilidad neta total. El ingreso neto por hectárea es (50 − x) miles de dólares para Paltos y (60 − y) miles de dólares para Arándanos, porque al crecer la superficie se satura el mercado. El costo total de habilitación de suelo y riego es 1,5x² miles de dólares para Paltos y 2y² miles de dólares para Arándanos. Restricciones: (1) la suma de nuevas hectáreas no puede exceder 30 ha; (2) el capital disponible para el desarrollo de ambos cultivos es de 400 mil dólares.

1. Formule el problema de programación no lineal (PPNL): a) variables de decisión; b) función objetivo; c) restricciones.

2. Resuelva el PPNL con software (Excel-Solver, POM-QM, R o Python) o analíticamente con multiplicadores de Lagrange y condiciones KKT, indicando las hectáreas óptimas de cada cultivo y la utilidad neta máxima en miles de dólares.

3. Con la solución óptima, explique por qué no conviene aumentar la superficie de cada cultivo si el gasto total está por debajo de los 400 mil dólares y la superficie usada está por debajo de las 30 hectáreas.

## Problema 2: Fundo agrícola "Los Nogales" (40 puntos)

El fundo "Los Nogales" produce nueces de exportación y busca maximizar la ganancia neta por hectárea según la dosis de fertilizante nitrogenado (x₁) y fosfatado (x₂), en sacos por hectárea. La función de ganancia, en miles de dólares, es g(x₁, x₂) = 12x₁ + 9x₂ − x₁² − x₂² + x₁x₂, donde el término x₁x₂ refleja la sinergia entre ambos nutrientes. No hay restricción de presupuesto.

1. Determine los puntos críticos o estacionarios de la función de ganancia.

2. Formule la matriz Hessiana y clasifique el punto crítico (máximo, mínimo o punto de silla).

3. Calcule analíticamente la dosis óptima de cada fertilizante y la ganancia neta máxima por hectárea.

4. Verifique los resultados con un software de PNL (Excel-Solver, POM-QM, R o Python).

[en]
## Problem 1: "Los Aromos" export farm (60 points)

The "Los Aromos" farm, in Chile's Valparaíso Region, plans to devote new hectares to avocados (x) and blueberries (y) to maximize total net profit. Net revenue per hectare is (50 − x) thousand dollars for avocados and (60 − y) thousand dollars for blueberries, because larger areas saturate the market. Total land and irrigation development cost is 1.5x² thousand dollars for avocados and 2y² thousand dollars for blueberries. Constraints: (1) total new area cannot exceed 30 ha; (2) available development capital for both crops is 400 thousand dollars.

1. Formulate the nonlinear programming problem (NLP): a) decision variables; b) objective function; c) constraints.

2. Solve the NLP with software (Excel Solver, POM-QM, R or Python) or analytically with Lagrange multipliers and KKT conditions, giving the optimal hectares for each crop and the maximum net profit in thousands of dollars.

3. Using the optimal solution, explain why it does not pay to increase the area of each crop even though total spending is below 400 thousand dollars and the area used is below 30 hectares.

## Problem 2: "Los Nogales" farm (40 points)

The "Los Nogales" farm grows walnuts for export and wants to maximize net profit per hectare as a function of the dose of nitrogen fertilizer (x₁) and phosphate fertilizer (x₂), in bags per hectare. The profit function, in thousands of dollars, is g(x₁, x₂) = 12x₁ + 9x₂ − x₁² − x₂² + x₁x₂, where the x₁x₂ term reflects the synergy between both nutrients. There is no budget constraint.

1. Find the critical (stationary) points of the profit function.

2. Build the Hessian matrix and classify the critical point (maximum, minimum or saddle point).

3. Analytically compute the optimal dose of each fertilizer and the maximum net profit per hectare.

4. Verify the results with NLP software (Excel Solver, POM-QM, R or Python).
