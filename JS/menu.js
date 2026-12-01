import { GastoService } from "./services/servicioGastos.js";


//obtenemos los identificadores del HTML
const service = new GastoService();

const form = document.getElementById("form-mov");
const mensaje = document.getElementById("mensaje");
const cuerpoTabla = document.getElementById("cuerpo-tabla");
const saldoTexto = document.getElementById("saldo-texto");

const filtroTipo = document.getElementById("filtro-tipo");
const filtroCat = document.getElementById("filtro-cat");
const buscarId = document.getElementById("buscar-id");

function mostrarMensaje(texto, esError = false) {
  mensaje.textContent = texto;
  mensaje.className = esError ? "error" : "ok";
}


//creamos la tabla
function render() {
  const saldo = service.calcularSaldo();
  saldoTexto.textContent = `Saldo actual: S/ ${saldo.toFixed(2)}`;

  const filtrados = service.filtrar(filtroTipo.value, filtroCat.value, buscarId.value);
  const filas = service.obtenerDatosTabla(filtrados);

  if (filas.length === 0) {
    cuerpoTabla.innerHTML = `<tr><td colspan="6">Sin movimientos</td></tr>`;
    return;
  }

  cuerpoTabla.innerHTML = filas
    .map(
      (f) => `
      <tr>
        <td>${f.codigo}</td>
        <td>${f.tipo}</td>
        <td>${f.categoria}</td>
        <td>${f.descripcion}</td>
        <td>S/ ${f.monto.toFixed(2)}</td>
        <td>
          <button class="btn-editar" data-op="editar" data-id="${f.codigo}">Editar</button>
          <button class="btn-borrar" data-op="borrar" data-id="${f.codigo}">Borrar</button>
        </td>
      </tr>
    `
    )
    .join("");
}
// creamos los eventos
form.addEventListener("submit", (e) => {
  e.preventDefault();
  try {
    service.registrar(
      document.getElementById("tipo").value,
      document.getElementById("categoria").value,
      document.getElementById("monto").value,
      document.getElementById("descripcion").value
    );
    form.reset();
    render();
    mostrarMensaje("Guardado.");
  } catch (err) {
    mostrarMensaje(err.message, true);
  }
});

cuerpoTabla.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const { op, id } = btn.dataset;
  try {
    if (op === "borrar") {
      service.eliminar(id);
      render();
      mostrarMensaje("Eliminado.");
    } else if (op === "editar") {
      const actual = service.buscarPorCodigo(id);
      const nuevo = prompt("Nuevo monto:", actual.monto);
      if (nuevo === null) return;
      service.editarMonto(id, nuevo);
      render();
      mostrarMensaje("Monto actualizado.");
    }
  } catch (err) {
    mostrarMensaje(err.message, true);
  }
});

filtroTipo.addEventListener("change", render);
filtroCat.addEventListener("change", render);
buscarId.addEventListener("input", render);

//LLamamos
render();