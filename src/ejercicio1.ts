import * as readline from 'readline';

// =========================
// EJERCICIO 1: Control de acceso a sistema
// =========================
class Usuario {
    private password: string;

    constructor(password: string) {
        this.password = password;
    }

    validarPassword(input: string): boolean {
        return this.password === input;
    }
}

class Administrador extends Usuario {
    mostrarPermisos(): void {
        console.log("Permisos: Crear, Editar, Eliminar usuarios.");
    }
}

const rl1 = readline.createInterface({ input: process.stdin, output: process.stdout });
const admin = new Administrador("1234");

rl1.question("Ingrese contraseña: ", (input) => {
    if (admin.validarPassword(input)) {
        console.log("Acceso correcto");
        admin.mostrarPermisos();
    } else {
        console.log("Acceso incorrecto");
    }
    rl1.close();
});