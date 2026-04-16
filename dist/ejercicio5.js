"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// =========================
// EJERCICIO 5: Sistema de figuras
// =========================
class Figura {
}
class Rectangulo extends Figura {
    constructor(base, altura) {
        super();
        this.base = base;
        this.altura = altura;
    }
    calcularArea() {
        console.log(`Área del rectángulo: ${this.base * this.altura}`);
    }
}
class Circulo extends Figura {
    constructor(radio) {
        super();
        this.radio = radio;
    }
    calcularArea() {
        console.log(`Área del círculo: ${Math.PI * this.radio * this.radio}`);
    }
}
//# sourceMappingURL=ejercicio5.js.map