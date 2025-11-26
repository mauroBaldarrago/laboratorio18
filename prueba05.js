function cargarUsuario() {
    fetch("https://jsonplaceholder.typicode.com/users/2")
        .then(respuesta => respuesta.json())
        .then(data => {
            const salida = document.getElementById("salida");
            salida.innerHTML = `
                Nombre: ${data.name}<br>
                Email: ${data.email}<br>
                Ciudad: ${data.address.city}
            `;
        })
        .catch(error => {
            console.error("Error:", error);
        });
}

document.getElementById("btn").onclick = function () {
    cargarUsuario();
};
