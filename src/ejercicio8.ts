import * as readline from 'readline';


// =========================
// EJERCICIO 8: Simulación de cajero automático
// =========================
class CuentaBancaria {
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

    depositar(monto: number): void {
        this.saldo += monto;
        console.log(`Depósito realizado. Saldo actual: $${this.saldo}`);
    }

    retirar(monto: number): void {
        if (monto <= this.saldo) {
            this.saldo -= monto;
            console.log(`Retiro realizado. Saldo actual: $${this.saldo}`);
        } else {
            console.log("Fondos insuficientes.");
        }
    }

    consultar(): void {
        console.log(`Saldo actual: $${this.saldo}`);
    }
}
