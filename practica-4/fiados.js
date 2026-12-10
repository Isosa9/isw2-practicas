
function calcularMora(monto, diasVencidos) {
    if (typeof monto !== 'number' || !Number.isFinite(monto)) {
        throw new TypeError('El monto debe ser un número');
    }

    if (typeof diasVencidos !== 'number' || !Number.isFinite(diasVencidos)) {
        throw new TypeError('Los días vencidos deben ser un número');
    }

    if (monto < 0 || diasVencidos < 0) {
        throw new RangeError('Los valores no pueden ser negativos');
    }

    if (diasVencidos > 0) {
        return monto * 0.05;
    }

    return 0;
}

function calcularMoraConAbono(monto, abono, diasVencidos) {
    if (
        typeof monto !== 'number' || !Number.isFinite(monto) ||
        typeof abono !== 'number' || !Number.isFinite(abono) ||
        typeof diasVencidos !== 'number' || !Number.isFinite(diasVencidos)
    ) {
        throw new TypeError('Los valores deben ser números válidos');
    }

    if (monto < 0 || abono < 0 || diasVencidos < 0) {
        throw new RangeError('Los valores no pueden ser negativos');
    }

    if (abono > monto) {
        throw new RangeError('El abono no puede superar la deuda');
    }

    const saldoPendiente = monto - abono;

    return diasVencidos > 0 ? saldoPendiente * 0.05 : 0;
}

module.exports = { calcularMora, calcularMoraConAbono };
