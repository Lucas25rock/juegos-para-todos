document.getElementById('boton-admin').addEventListener("click", function(event){
    event.preventDefault();
    alert("Solo personal autorizado")
});
const dineroColab = document.getElementById('aporte-dinero');
const trabajoColab = document.getElementById('aporte-trabajo');
const difusionColab = document.getElementById('aporte-difusion');

document.getElementById('colab1').addEventListener("change", function(event){
    event.preventDefault();
    dineroColab.classList.remove('d-none')
    trabajoColab.classList.add('d-none')
    difusionColab.classList.add('d-none')
});
document.getElementById('colab2').addEventListener("change", function(event){
    event.preventDefault();
    dineroColab.classList.add('d-none')
    trabajoColab.classList.remove('d-none')
    difusionColab.classList.add('d-none')
});
document.getElementById('colab3').addEventListener("change", function(event){
    event.preventDefault();
    dineroColab.classList.add('d-none')
    trabajoColab.classList.add('d-none')
    difusionColab.classList.remove('d-none')
});