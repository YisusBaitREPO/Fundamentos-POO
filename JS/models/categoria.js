export class Categoria {
  constructor(nombre) {
    if (!nombre || !nombre.trim()) {
      throw new Error("La categoría no puede estar vacía.");
    }
    this.nombre = nombre.trim();
  }
}