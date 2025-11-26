async function cargarUsuario() {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/2");
        const data = await respuesta.json();

        const salida = document.getElementById("salida");
        salida.innerHTML = `
            Nombre: ${data.name}<br>
            Email: ${data.email}<br>
            Ciudad: ${data.address.city}
        `;
    } catch (error) {
        console.error("Error:", error);
    }
}

document.getElementById("btn").onclick = function () {
    cargarUsuario();
};
