const fecha = new Date();
const meses = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const renderizarCalendario = () => {
  fecha.setDate(1);

  const diasMes = document.querySelector('.numdia');

  const ultimoDia = new Date(fecha.getFullYear(), fecha.getMonth() + 1, 0).getDate();
  const ultimoDiaPrev = new Date(fecha.getFullYear(), fecha.getMonth(), 0).getDate();
  const indicePrimerDia = fecha.getDay();
  const diasSig = 7 - new Date(fecha.getFullYear(), fecha.getMonth() + 1, 0).getDay() - 1;

  document.querySelector('.fecha h1').innerHTML = meses[fecha.getMonth()];
  document.querySelector('.fecha p').innerHTML = new Date().toLocaleDateString("es-ES", {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
  });

  let numdias = '';

  // días previos
  for (let x = indicePrimerDia; x > 0; x--) {
    numdias += `<div class="dias-prev">${ultimoDiaPrev - x + 1}</div>`;
  }

  // días actuales
  for (let i = 1; i <= ultimoDia; i++) {
    if (i === new Date().getDate() && fecha.getMonth() === new Date().getMonth()) {
      numdias += `<div class="hoy">${i}</div>`;
    } else {
      numdias += `<div>${i}</div>`;
    }
  }


  // días siguientes
  for (let y = 1; y <= diasSig; y++) {
    numdias += `<div class="dias-sig">${y}</div>`;
  }

  diasMes.innerHTML = numdias;
};


// botones de navegación
document.querySelector('.prev').addEventListener('click', () => {
  fecha.setMonth(fecha.getMonth() - 1);
  renderizarCalendario();
});

document.querySelector('.sig').addEventListener('click', () => {
  fecha.setMonth(fecha.getMonth() + 1);
  renderizarCalendario();
});

renderizarCalendario();


// eventos con LocalStorage 
let eventos = JSON.parse(localStorage.getItem("eventos")) || [];

document.getElementById("guardarEvento").addEventListener("click", () => {
  const titulo = document.getElementById("titulo").value;
  const fechaEvento = document.getElementById("fecha").value;
  const descripcion = document.getElementById("descripcion").value;

  if (titulo && fechaEvento) {
    eventos.push({ titulo, fecha: fechaEvento, descripcion });
    localStorage.setItem("eventos", JSON.stringify(eventos));
    mostrarEventos();
    mostrarToast("Evento guardado ✅");


    // limpieza de formulario
    document.getElementById("titulo").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("descripcion").value = "";
  } else {
    alert("Completa título y fecha ❗");
  }
});


//  mostrar eventos en la lista 
function mostrarEventos() {
  const lista = document.getElementById("listaEventos");
  lista.innerHTML = "";

  if (eventos.length === 0) {
    lista.innerHTML = "<li class='list-group-item'>No hay eventos guardados</li>";
    return;
  }

eventos.forEach((e, index) => {
  lista.innerHTML += `
    <li class="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <strong>${e.titulo}</strong> - ${e.fecha} <br>
        <small>${e.descripcion}</small>
      </div>
      <div>
        <button class="btn btn-sm btn-warning me-2" onclick="editarEvento(${index})">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="eliminarEvento(${index})">Eliminar</button>
      </div>
    </li>
  `;
});

}

//eliminar evento
function eliminarEvento(index) {
  eventos.splice(index, 1);
  localStorage.setItem("eventos", JSON.stringify(eventos));
  mostrarEventos();
}

mostrarEventos();


//editar evento
function editarEvento(index) {
  const evento = eventos[index];

  // Cargar datos en el modal
  document.getElementById("titulo").value = evento.titulo;
  document.getElementById("fecha").value = evento.fecha;
  document.getElementById("descripcion").value = evento.descripcion;

  // Abrir el modal
  const modal = new bootstrap.Modal(document.getElementById("eventoModal"));
  modal.show();

  // Cambiar el comportamiento del botón Guardar
  document.getElementById("guardarEvento").onclick = () => {
    eventos[index] = {
      titulo: document.getElementById("titulo").value,
      fecha: document.getElementById("fecha").value,
      descripcion: document.getElementById("descripcion").value
    };

    localStorage.setItem("eventos", JSON.stringify(eventos));

    mostrarEventos();

    modal.hide();

    // Notificación simple
    mostrarToast("Evento editado ✅");

  };
}

//mostrar mensaje bootstrap
function mostrarToast(mensaje) {
  document.getElementById("toastMsg").textContent = mensaje;
  const toast = new bootstrap.Toast(document.getElementById("liveToast"));
  toast.show();
}
