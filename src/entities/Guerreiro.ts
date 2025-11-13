import { Personagem } from "./Personagem";
import { Util } from "../helpers/Util";

export class Guerreiro extends Personagem {
  constructor(nome: string) {
    const forca = Util.randomizar(10, 1000);
    const esquiva = Util.randomizar(0, 50);
    const resistencia = Util.randomizar(0, 90);
    const vidaMax = Util.randomizar(1000, 40000);
    super(nome + "", forca, 10, forca * 10, esquiva, resistencia, vidaMax, vidaMax);
  }

  public atacar(oponente: Personagem): void {
    console.log(`${this._nome} atacou ${oponente.nome}`);
    this.ataque(oponente);
    oponente.contraAtacar(this);
  }

  public contraAtacar(oponente: Personagem): void {
    console.log(`${this._nome} contra-atacou ${oponente.nome}`);
    this.ataque(oponente);
  }

  public aprimorarHabilidadePrincipal(): void {
    this._forca *= 1.1;
    this._poderDeAtaque = this._forca * 10;
  }

  public regenerarVida(): void {
    this._vidaAtual += this._vidaMaxima * 0.1;
    if (this._vidaAtual > this._vidaMaxima) this._vidaAtual = this._vidaMaxima;
  }

  private ataque(oponente: Personagem): void {
    const acertou = Util.randomizar(0, 100) > oponente.esquiva;
    if (acertou) {
      const dano = (1 - oponente.resistencia / 100) * this._poderDeAtaque;
      oponente.vidaAtual -= dano;
      console.log(`${this._nome} causou ${dano.toFixed(1)} de dano em ${oponente.nome}`);
      if (oponente.vidaAtual <= 0) {
        oponente.vidaAtual = 0;
        console.log(`${oponente.nome} foi derrotado!`);
      }
    } else {
      console.log(`${oponente.nome} esquivou o ataque de ${this._nome}`);
    }
  }
}
