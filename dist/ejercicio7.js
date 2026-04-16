"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// =========================
// EJERCICIO 7: Sistema de empleados
// =========================
class Empleado {
}
class EmpleadoTiempoCompleto extends Empleado {
    constructor(salarioBase) {
        super();
        this.salarioBase = salarioBase;
    }
    calcularSalario() {
        console.log(`Salario tiempo completo: $${this.salarioBase}`);
    }
}
class EmpleadoPorHoras extends Empleado {
    constructor(horas, pagoPorHora) {
        super();
        this.horas = horas;
        this.pagoPorHora = pagoPorHora;
    }
    calcularSalario() {
        console.log(`Salario por horas: $${this.horas * this.pagoPorHora}`);
    }
}
//# sourceMappingURL=ejercicio7.js.map