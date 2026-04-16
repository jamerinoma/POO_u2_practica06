import * as readline from 'readline';

// =========================
// EJERCICIO 6: Registro de mascotas
// =========================
abstract class Mascota {
    abstract hacerSonido(): void;
}

class Perro extends Mascota {
    hacerSonido(): void {
        console.log("El perro dice: ¡Guau!");
    }
}

class Gato extends Mascota {
    hacerSonido(): void {
        console.log("El gato dice: ¡Miau!");
    }
}

class Ave extends Mascota {
    hacerSonido(): void {
        console.log("El ave dice: ¡Pío!");
    }
}

