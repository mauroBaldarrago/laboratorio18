import multiplicar, { dividir } from "./multiplicacionDivision.js";
import { sumar, restar } from "./sumaResta.js";

console.log("Suma:", sumar(15, 20));
console.log("Resta:", restar(10, 5));
console.log("Multiplicación:", multiplicar(10, 3));

try {
    console.log("División:", dividir(15, 0));
} catch (error) {
    console.log("Error en división:", error.message);
}
