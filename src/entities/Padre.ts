import { Personagem } from "./Personagem";
import { Util } from "../helpers/Util";

export class Priest extends Personagem {
  constructor(nome: string) {
    const vidaMax = Util.randomizar(1000, 8000);
    super(nome + " Priest", 0, 0, 0, 0, 0, vidaMax, vidaMax);
  }

  public atacar(oponente: Personagem): void {
    console.log(`--- Status Atual ---`);
    console.log(`${this._nome} tentou converter ${oponente.nome}`);
    this.ataque(oponente);
    oponente.contraAtacar(this);
  }

  public contraAtacar(oponente: Personagem): void {
    console.log(`${this._nome} contra-atacou ${oponente.nome}`);
    this.ataque(oponente);
  }

  public aprimorarHabilidadePrincipal(): void {
    console.log(`${this._nome} não pode aprimorar habilidades.`);
  }

  public regenerarVida(): void {
    this._vidaAtual += this._vidaMaxima * 0.1;
    if (this._vidaAtual > this._vidaMaxima) {
      this._vidaAtual = this._vidaMaxima;
    }
  }

  private ataque(oponente: Personagem): void {
    const acertou: boolean = Util.randomizar(0, 100) < 40;
    if (acertou) {
      oponente.vidaAtual = 0;
      console.log(`${oponente.nome} foi convertido!`);
    } else {
      console.log(`${this._nome} falhou em converter ${oponente.nome}`);
    }
  }
}
