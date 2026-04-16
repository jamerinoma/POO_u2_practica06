import * as readline from 'readline';

// =========================
// EJERCICIO 2: Sistema de vehículos
// =========================
abstract class Vehiculo {
    abstract calcularVelocidad(): void;
}

class Bicicleta extends Vehiculo {
    calcularVelocidad(): void {
        console.log("La bicicleta alcanza 20 km/h.");
    }
}

class Motocicleta extends Vehiculo {
    calcularVelocidad(): void {
        console.log("La motocicleta alcanza 120 km/h.");
    }
}