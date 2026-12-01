import { Movimiento } from "./movimiento.js";


                  //Herencia - ingreso esta obteniendo los atributos de la clase padre
export class Gasto extends Movimiento {

  //Polimorfismo: Gasto esta obteniedo
  getTipo() {
    return "gasto";
  }

  getValorSaldo() {
    return -this.monto;
  }
}