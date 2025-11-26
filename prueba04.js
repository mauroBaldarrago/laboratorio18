async function cargarUsuarios() {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
        const usuarios = await respuesta.json();

        usuarios.forEach(u => {
            console.log(u.name);
        });

    } catch (error) {
        console.error("Error:", error);
    }
}

document.getElementById("btn").onclick = function () {
    cargarUsuarios();
};
