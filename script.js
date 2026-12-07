// Base de datos simulada de espacios universitarios
const espaciosData = [
  {
    id: 1,
    nombre: "Laboratorio de Innovación 204",
    tipo: "Laboratorio",
    ubicacion: "Pabellón B - Piso 2",
    capacidad: "25 personas",
    horario: "14:00 – 16:00",
    descripcion: "Estaciones de alto rendimiento y pantalla interactiva para desarrollo."
  },
  {
    id: 2,
    nombre: "Aula Teórica A-102",
    tipo: "Aula",
    ubicacion: "Pabellón A - Piso 1",
    capacidad: "40 personas",
    horario: "10:00 – 12:00",
    descripcion: "Ambiente ventilado con proyector multimedia y audio integrado."
  },
  {
    id: 3,
    nombre: "Sala Colaborativa Biblioteca 3",
    tipo: "Sala",
    ubicacion: "Biblioteca Central - Piso 3",
    capacidad: "6 personas",
    horario: "16:00 – 18:00",
    descripcion: "Cubículo insonorizado ideal para reuniones de equipo y estudio."
  },
  {
    id: 4,
    nombre: "Laboratorio de Redes y Hardware",
    tipo: "Laboratorio",
    ubicacion: "Pabellón C - Piso 1",
    capacidad: "20 personas",
    horario: "08:00 – 10:00",
    descripcion: "Mesas de trabajo técnico con equipamiento de telecomunicaciones."
  }
];

// Navegación entre las 3 vistas
function navegar(vistaId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(vistaId).classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === vistaId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Renderizar tarjetas en la Vista 2
function renderizarEspacios(lista) {
  const contenedor = document.getElementById('lista-espacios');
  contenedor.innerHTML = '';

  if (lista.length === 0) {
    contenedor.innerHTML = '<p class="subtitle">No se encontraron espacios con esos filtros.</p>';
    return;
  }

  lista.forEach(esp => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-badge-row">
        <span class="badge badge-green">Ideal para grupos</span>
        <span class="meta-info">${esp.capacidad}</span>
      </div>
      <span class="eyebrow">${esp.tipo.toUpperCase()}</span>
      <h3>${esp.nombre}</h3>
      <p class="card-desc">${esp.descripcion}</p>
      <div class="card-footer-info">
        <div>
          <span class="label-mini">HORARIO DISPONIBLE</span>
          <p class="time-text">${esp.horario}</p>
        </div>
        <span class="status-available">+ Disponible</span>
      </div>
      <button class="btn-primary" onclick="seleccionarEspacio('${esp.nombre}', '${esp.tipo}', '${esp.ubicacion}', '${esp.capacidad}')">
        Seleccionar →
      </button>
    `;
    contenedor.appendChild(card);
  });
}

// Filtrado dinámico en Vista 2
function filtrarEspacios() {
  const tipo = document.getElementById('filtro-tipo').value;
  const texto = document.getElementById('filtro-busqueda').value.toLowerCase();

  const filtrados = espaciosData.filter(esp => {
    const coincideTipo = tipo === 'todos' || esp.tipo === tipo;
    const coincideTexto = esp.nombre.toLowerCase().includes(texto) || esp.ubicacion.toLowerCase().includes(texto);
    return coincideTipo && coincideTexto;
  });

  renderizarEspacios(filtrados);
}

// Pasar datos a la Vista 3 (Detalle / Confirmación)
function seleccionarEspacio(nombre, tipo, ubicacion, capacidad) {
  document.getElementById('det-categoria').textContent = tipo.toUpperCase();
  document.getElementById('det-nombre').textContent = nombre;
  document.getElementById('det-ubicacion').textContent = `${ubicacion} • Capacidad: ${capacidad}`;
  navegar('vista-confirmacion');
}

// Confirmar formulario y actualizar Dashboard + Comprobante
function confirmarReserva(e) {
  e.preventDefault();
  const espacio = document.getElementById('det-nombre').textContent;
  const fecha = document.getElementById('input-fecha').value;
  const horario = document.getElementById('input-horario').value;
  const motivo = document.getElementById('input-motivo').value;
  const codigo = '#UNI-' + Math.floor(1000 + Math.random() * 9000);

  // Actualizar comprobante en Vista 3
  document.getElementById('tk-codigo').textContent = codigo;
  document.getElementById('tk-espacio').textContent = espacio;
  document.getElementById('tk-fecha').textContent = fecha;
  document.getElementById('tk-horario').textContent = horario;
  document.getElementById('tk-motivo').textContent = motivo;
  document.getElementById('ticket-datos').classList.remove('hidden');
  document.getElementById('ticket-mensaje').textContent = 'Tu reserva ha sido registrada con éxito.';

  // Actualizar resumen en Vista 1 (Dashboard)
  document.getElementById('resumen-reserva-titulo').textContent = espacio;
  document.getElementById('resumen-reserva-desc').textContent = `Reservado para el ${fecha} (${horario}) • Código ${codigo}`;
}

// Inicialización al cargar
document.addEventListener('DOMContentLoaded', () => {
  renderizarEspacios(espaciosData);
  const hoy = new Date().toISOString().split('T')[0];
  document.getElementById('input-fecha').value = hoy;
});