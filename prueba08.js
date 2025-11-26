const strongPwdRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

function validarContrasena(pw) {
    return strongPwdRegex.test(pw);
}

console.log(validarContrasena("Textoa12"));
console.log(validarContrasena("textob12"));
console.log(validarContrasena("TEXTOAD2"));
console.log(validarContrasena("A1B2"));
