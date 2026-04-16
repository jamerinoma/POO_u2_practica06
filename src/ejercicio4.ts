import * as readline from 'readline';

// =========================
// EJERCICIO 4: Evaluación académica dinámica
// =========================
class Estudiante {
    nombre: string;
    notas: number[];

    constructor(nombre: string, notas: number[]) {
        this.nombre = nombre;
        this.notas = notas;
    }

    calcularPromedio(): number {
        let suma = this.notas.reduce((a, b) => a + b, 0);
        return suma / this.notas.length;
    }

    estado(): void {
        let promedio = this.calcularPromedio();
        console.log(`${this.nombre} tiene promedio ${promedio}. Estado: ${promedio >= 6 ? "Aprobado" : "Reprobado"}`);
    }
}