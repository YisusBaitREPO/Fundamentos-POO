import { Movimiento } from "./movimiento.js";


                  //Herencia - ingreso esta obteniendo los atributos de la clase padre
export class Ingreso extends Movimiento {
  getTipo() {
    return "ingreso";
  }

  getValorSaldo() {
    return this.monto;
  }
}