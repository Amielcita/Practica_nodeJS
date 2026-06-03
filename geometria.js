function areaCuadrada (lado) {
    return lado * lado;
}

function areaCirculo (radio) {
    return Math.PI * radio * radio;
}

module.exports = {
    areaCuadrada: areaCuadrada,
    areaCirculo: areaCirculo
}
