const quitarHTML = /<[^>]+>/g;

document.getElementById("btn").onclick = function () {
    const texto = document.getElementById("texto").value;
    const salida = document.getElementById("salida");

    const limpio = texto.replace(quitarHTML, "");

    salida.textContent = limpio;
};
