const regexOraciones = /[.!?]+/;

document.getElementById("btn").onclick = function () {
    const texto = document.getElementById("texto").value;
    const salida = document.getElementById("salida");

    const partes = texto.split(regexOraciones).filter(x => x.trim() !== "");

    salida.innerHTML = partes.join("<br>");
};
