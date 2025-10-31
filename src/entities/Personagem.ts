import { Comandos } from "../Comandos/Comandos";

export abstract class Personagem implements Comandos {
  constructor(
    protected _nome: string,
    protected _forca: number,
    protected _habilidadeMental: number,
    protected _poderDeAtaque: number,
    protected _esquiva: number,
    protected _resistencia: number,
    protected _vidaAtual: number,
    protected _vidaMaxima: number
  ) {}

  // métodos Comandos (não implementados ainda)
  salvar<T>(objeTo: T): T { throw new Error("Not implemented"); }
  remover<T>(idObjeto: number): T { throw new Error("Not implemented"); }
  listar<T>(): T[] { throw new Error("Not implemented"); }
  atualizar<T>(objeto: T): T { throw new Error("Not implemented"); }

  public abstract atacar(oponente: Personagem): void;
  public abstract contraAtacar(oponente: Personagem): void;
  public abstract aprimorarHabilidadePrincipal(): void;
  public abstract regenerarVida(): void;

  public get esquiva(): number { return this._esquiva; }
  public get vidaAtual(): number { return this._vidaAtual; }
  public set vidaAtual(valor: number) { this._vidaAtual = valor; }
  public get poderDeAtaque(): number { return this._poderDeAtaque; }
  public get resistencia(): number { return this._resistencia; }
  public get nome(): string { return this._nome; }

  public resumo(): string {
    return `${this._nome}: ${this._vidaAtual.toFixed(1)}/${this._vidaMaxima}`;
  }
}
