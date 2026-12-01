import { Movimiento } from "./movimiento.js";

export class Ingreso extends Movimiento {
  getTipo() {
    return "ingreso";
  }

  getValorSaldo() {
    return this.monto;
  }
}