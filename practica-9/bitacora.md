
# Práctica 9 - Bitácora de sesión agéntica

## 1. Feature desarrollada

Se implementó el cálculo de mora después de aplicar abonos parciales a una deuda.

Ejemplo:
- Deuda inicial: L 10,000.
- Abono: L 2,000.
- Saldo pendiente: L 8,000.
- Mora del 5%: L 400.

## 2. Tests escritos antes de implementar

Se agregaron cinco pruebas para comprobar:
1. Cálculo de mora sobre el saldo restante.
2. Cancelación completa de la deuda.
3. Rechazo de abonos superiores a la deuda.
4. Rechazo de abonos negativos.
5. Ausencia de mora cuando no hay días vencidos.

Los tests se ejecutaron primero y fallaron porque la nueva función todavía no existía.

## 3. Prompts utilizados

**Prompt 1:**

Implementa una función llamada calcularMoraConAbono que reciba el monto de la deuda, el abono y los días vencidos. Debe descontar el abono antes de calcular el 5% de mora. Valida que los valores sean números válidos y que el abono no supere la deuda.

**Prompt 2:**

Revisa la implementación y asegúrate de que los valores negativos y los abonos superiores al saldo sean rechazados mediante errores apropiados.

## 4. Crítica del código generado

**Observación 1: Porcentaje fijo**

La tasa del 5% está escrita directamente en la función. Si cambia la política de mora, será necesario modificar el código. Se recomienda utilizar una constante configurable.

**Observación 2: Validación monetaria**

La función acepta números con más de dos decimales. Se debería definir una regla para manejar cantidades monetarias y evitar resultados imprecisos.

**Observación 3: Regla de mora**

La función aplica un 5% fijo sin considerar la cantidad de días vencidos. Se debe confirmar con el negocio si la mora es única o acumulativa.

## 5. Decisiones sobre las críticas

Las tres observaciones quedan documentadas para revisión. No se incorporaron cambios adicionales porque primero deben confirmarse las reglas del negocio.

## 6. Resultado

- 11 pruebas aprobadas.
- 6 pruebas anteriores conservadas.
- 5 pruebas nuevas aprobadas.
- Implementación realizada después de escribir los tests.

## 7. Commits

- df7785a: test: agregar pruebas para abonos parciales.
- feb3471: feat: calcular mora sobre saldo pendiente.
