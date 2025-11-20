let urlParametros = new URLSearchParams(window.location.search); 
let username = urlParametros.get("user")
let juegoEventos = urlParametros.get("juego")

let filaAEditar = null;

//ABM
const modEvento = document.getElementById('mod-evento');
const cerrarVentana = document.getElementById('boton-cerrar');
const eventoMostrado = document.getElementById('evento1');
const listaDeInscriptos = document.getElementById('listado-inscriptos');

document.addEventListener('DOMContentLoaded', function(event){
    const tablaEventosAcciones = document.getElementById('tabla-eventos'); 
    if (username){
        //Mensaje Bienvenida
        alert("Bienvenido/a " + username)
        //Poner Nombre debajo del Icono
        document.getElementById('nombre-boton-usuario').textContent = username;
        //Clickear Admin redirecciona a la misma pagina
        document.getElementById('boton-admin').addEventListener("click", function(event){
            event.preventDefault();
            window.location.href = "admin.html?user=" + userContainer;
        });        
        //Creacion de evento
        document.getElementById('crear-evento').addEventListener("submit", function(event){
            event.preventDefault();

            //Obtener datos de Juego creado
            const nombreTorneoCreado = document.getElementById('nombre-torneo').value;
            const nombreJuegoTorneo = document.getElementById('juego').value;
            const fechaTorneo = document.getElementById('fecha').value;
            const tablaEventos = document.getElementById('tabla-eventos');

            //Inserta nuevo contendio en la tabla
            const nuevoHTML = `
                    <tr class="evento-dinamico">
						<td>${nombreTorneoCreado}</td>
						<td class="fecha-tabla">${fechaTorneo}</td>
						<td>${nombreJuegoTorneo}</td>
						<td class="acciones">
							<ul class="lista-acciones">
								<li><button class="btn-accion" data-accion="modificar">Modificar</button></li>
								<li><button class="btn-accion" data-accion="inscriptos">Inscriptos</button></li>
								<li><button class="btn-accion" data-accion="eliminar">Eliminar</button></li>
							</ul>
						</td>
					</tr>
            `;
            tablaEventos.insertAdjacentHTML('beforeend', nuevoHTML);
        });
        //Modificar Evento
        document.getElementById('modificar-evento-form').addEventListener("submit", function(event){
            event.preventDefault();
            const nombreEventoModificar = document.getElementById('nombre-torneo-modificar').value;
            const nombreJuegoModificar = document.getElementById('juego-modificar').value;
            const fechaModificar = document.getElementById('fecha-modificar').value;
            if (filaAEditar) { 
                filaAEditar.children[0].textContent = nombreEventoModificar;
                filaAEditar.children[1].textContent = fechaModificar;     
                filaAEditar.children[2].textContent = nombreJuegoModificar;
                filaAEditar = null;
            } 
            modEvento.classList.add('d-none');
        });
        document.getElementById('boton-cerrar').addEventListener("click", function(event){
            event.preventDefault();
            modEvento.classList.add('d-none');
        });
        document.getElementById('boton-cerrar-inscriptos').addEventListener("click", function(event){
            event.preventDefault();
            listaDeInscriptos.classList.add('d-none');
        });  
        //Botones de accion
        tablaEventosAcciones.addEventListener('click', function(event) {
            const botonAccion = event.target.closest('.btn-accion');
            if (botonAccion) {
                event.preventDefault();
                const accion = botonAccion.dataset.accion;
                const filaEvento = botonAccion.closest('tr'); 
                if (accion === 'modificar') {
                    filaAEditar = filaEvento
                    modEvento.classList.remove('d-none');
                    listaDeInscriptos.classList.add('d-none');
                } else if (accion === 'eliminar') {
                    filaEvento.remove();
                } else if (accion === 'inscriptos') {
                    listaDeInscriptos.classList.remove('d-none');
                    modEvento.classList.add('d-none');
                }
            }
            //Redireccionamiento del boton de reglas
            document.getElementById('reglamento').addEventListener("click", function(event){
                event.preventDefault();
                window.open("./multimedia/pdf/reglas.pdf", "_blank");     
            });
        });
    }else{
        document.getElementById('nombre-usuario').textContent = "Admin"
    }
});