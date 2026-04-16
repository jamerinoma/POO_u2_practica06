"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// =========================
// EJERCICIO 4: Evaluación académica dinámica
// =========================
class Estudiante {
    constructor(nombre, notas) {
        this.nombre = nombre;
        this.notas = notas;
    }
    calcularPromedio() {
        let suma = this.notas.reduce((a, b) => a + b, 0);
        return suma / this.notas.length;
    }
    estado() {
        let promedio = this.calcularPromedio();
        console.log(`${this.nombre} tiene promedio ${promedio}. Estado: ${promedio >= 6 ? "Aprobado" : "Reprobado"}`);
    }
}
//# sourceMappingURL=ejercicio4.js.map