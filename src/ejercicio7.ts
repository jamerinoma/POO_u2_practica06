import * as readline from 'readline';


// =========================
// EJERCICIO 7: Sistema de empleados
// =========================
abstract class Empleado {
    abstract calcularSalario(): void;
}

class EmpleadoTiempoCompleto extends Empleado {
    salarioBase: number;

    constructor(salarioBase: number) {
        super();
        this.salarioBase = salarioBase;
    }

    calcularSalario(): void {
        console.log(`Salario tiempo completo: $${this.salarioBase}`);
    }
}

class EmpleadoPorHoras extends Empleado {
    horas: number;
    pagoPorHora: number;

    constructor(horas: number, pagoPorHora: number) {
        super();
        this.horas = horas;
        this.pagoPorHora = pagoPorHora;
    }

    calcularSalario(): void {
        console.log(`Salario por horas: $${this.horas * this.pagoPorHora}`);
    }
}

