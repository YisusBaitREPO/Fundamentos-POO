import { Movimiento } from "./movimiento.js";

export class Gasto extends Movimiento {
  getTipo() {
    return "gasto";
  }

  getValorSaldo() {
    return -this.monto;
  }
}