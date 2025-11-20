//Credenciales constantes de admin
const usuario = "mari";
const clave = "123";
document.getElementById('boton-admin').addEventListener("click", function(event){
    event.preventDefault();
    alert("Solo personal autorizado")
});

document.getElementById('login-form').addEventListener("submit", function(event){
    event.preventDefault();

    //Obtener datos de input
    let userContainer = document.getElementById("nombre-usuario").value;
    let passwordContainer = document.getElementById("clave-usuario").value;

    //Validacion
    if (userContainer == usuario && passwordContainer == clave){
        window.location.href = "admin.html?user=" + userContainer;
    }else{
        alert("Usuario Incorrecto");
    }
});

