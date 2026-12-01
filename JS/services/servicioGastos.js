import { Categoria } from "../models/categoria.js";
import { Ingreso } from "../models/ingreso.js";
import { Gasto } from "../models/gasto.js";

const KEY = "gastos_personales_simple";

export class GastoService {
  constructor() {
    this.movimientos = [];
    this.siguienteNum = 1;
    this.cargar();
  }
 // registra gasto o  ingreso
  registrar(tipo, nombreCategoria, monto, descripcion) {
    if (!descripcion || !descripcion.trim()) {
      throw new Error("Escribe una descripción.");
    }
    const cat = new Categoria(nombreCategoria);
    const codigo = `M-${this.siguienteNum++}`;

    const mov =            //crea un objeto para la clase 
      tipo === "ingreso" ? new Ingreso(codigo, cat, monto, descripcion.trim()) : new Gasto(codigo, cat, monto, descripcion.trim());

    this.movimientos.push(mov);
    this.guardar();
  }
  //busca el movimiento
  buscarPorCodigo(codigo) {
    const limpio = codigo.trim().toLowerCase();
    if (!limpio) return null;
    return this.movimientos.find((m) => m.codigo.toLowerCase() === limpio) || null;
  }

  filtrar(tipo, categoria, codigo) {
    return this.movimientos.filter((m) => {
      const okTipo = tipo === "todos" || m.getTipo() === tipo;
      const okCat = categoria === "todas" || m.categoria.nombre === categoria;
      const okCod = !codigo.trim() || m.codigo.toLowerCase().includes(codigo.trim().toLowerCase());
      return okTipo && okCat && okCod;
    });
  }
//n modifica el monto
  editarMonto(codigo, nuevoMonto) {
    const mov = this.buscarPorCodigo(codigo);
    if (!mov) throw new Error("Movimiento no encontrado.");
    mov.monto = nuevoMonto;
    this.guardar();
  }

  eliminar(codigo) {
    this.movimientos = this.movimientos.filter((m) => m.codigo !== codigo);
    this.guardar();
  }
  //recorre todo los movimientos aumentando y sumando todo en total
  calcularSaldo() {
    return this.movimientos.reduce((total, m) => total + m.getValorSaldo(), 0);
  }
  //hace los preparativos de la Tabla
  obtenerDatosTabla(lista) {
    return lista.map((m) => ({
      codigo: m.codigo,
      tipo: m.getTipo(),
      categoria: m.categoria.nombre,
      descripcion: m.descripcion,
      monto: m.monto
    }));
  }
//Guarda los datos en el navegador
  guardar() {
    const planos = this.movimientos.map((m) => ({
      codigo: m.codigo,
      tipo: m.getTipo(),
      categoria: m.categoria.nombre,
      monto: m.monto,
      descripcion: m.descripcion
    }));
    localStorage.setItem(KEY, JSON.stringify({ siguienteNum: this.siguienteNum, planos }));
  }
// recupera lo anterior
  cargar() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;

    try {
      const data = JSON.parse(raw);
      this.siguienteNum = data.siguienteNum || 1;
      this.movimientos = (data.planos || []).map((item) => {
        const cat = new Categoria(item.categoria);
        return item.tipo === "ingreso"
          ? new Ingreso(item.codigo, cat, item.monto, item.descripcion)
          : new Gasto(item.codigo, cat, item.monto, item.descripcion);
      });
    } catch {
      this.movimientos = [];
    }
  }
}