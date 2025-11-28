const fechaRegex = /^\d{2}\/\d{2}\/\d{4}$/;

document.getElementById("btn").onclick = function () {
    const fecha = document.getElementById("fecha").value;
    const salida = document.getElementById("salida");

    if (fechaRegex.test(fecha)) {
        salida.textContent = "Fecha válida";
    } else {
        salida.textContent = "Fecha inválida";
    }
};
