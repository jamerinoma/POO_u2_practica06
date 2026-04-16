import * as readline from 'readline';

// =========================
// EJERCICIO 5: Sistema de figuras
// =========================
abstract class Figura {
    abstract calcularArea(): void;
}

class Rectangulo extends Figura {
    base: number;
    altura: number;

    constructor(base: number, altura: number) {
        super();
        this.base = base;
        this.altura = altura;
    }

    calcularArea(): void {
        console.log(`Área del rectángulo: ${this.base * this.altura}`);
    }
}

class Circulo extends Figura {
    radio: number;

    constructor(radio: number) {
        super();
        this.radio = radio;
    }

    calcularArea(): void {
        console.log(`Área del círculo: ${Math.PI * this.radio * this.radio}`);
    }
}


