export class Movimiento {
  #monto;

  constructor(codigo, categoria, monto, descripcion) {
    this.codigo = codigo;
    this.categoria = categoria; // Relación con Categoria
    this.monto = monto;
    this.descripcion = descripcion;
  }

  get monto() {
    return this.#monto;
  }

  set monto(valor) {
    const n = Number(valor);
    if (Number.isNaN(n) || n <= 0) {
      throw new Error("El monto debe ser mayor a 0.");
    }
    this.#monto = Number(n.toFixed(2));
  }

  // Polimorfismo: las clases hijas definen su propio comportamiento
  getTipo() {
    return "movimiento";
  }

  getValorSaldo() {
    return 0;
  }
}