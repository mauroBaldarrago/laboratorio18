const urlRegex = /https:\/\/[^\s]+/g;

document.getElementById("btn").onclick = function () {
    const texto = document.getElementById("texto").value;
    const salida = document.getElementById("salida");

    const urls = texto.match(urlRegex);

    if (urls) {
        salida.innerHTML = "URLs encontradas:<br>" + urls.join("<br>");
    } else {
        salida.innerHTML = "No se encontraron URLs seguras.";
    }
};
