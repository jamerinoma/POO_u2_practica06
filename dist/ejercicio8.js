"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// =========================
// EJERCICIO 8: Simulación de cajero automático
// =========================
class CuentaBancaria {
    constructor(saldoInicial) {
        this.saldo = saldoInicial;
    }
    depositar(monto) {
        this.saldo += monto;
        console.log(`Depósito realizado. Saldo actual: $${this.saldo}`);
    }
    retirar(monto) {
        if (monto <= this.saldo) {
            this.saldo -= monto;
            console.log(`Retiro realizado. Saldo actual: $${this.saldo}`);
        }
        else {
            console.log("Fondos insuficientes.");
        }
    }
    consultar() {
        console.log(`Saldo actual: $${this.saldo}`);
    }
}
//# sourceMappingURL=ejercicio8.js.map