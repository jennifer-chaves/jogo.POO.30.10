import promptSync from "prompt-sync";
import { Guerreiro } from "./entities/Guerreiro";
import { Priest } from "./entities/Padre";
import { Personagem } from "./entities/Personagem";
import { Util } from "./helpers/Util";

const teclado = promptSync();

let personagens: Personagem[] = [];
personagens.push(new Priest("Lucas"));
personagens.push(new Guerreiro("Henrique"));
personagens.push(new Priest("Edecio"));
personagens.push(new Guerreiro("Louise"));
personagens.push(new Guerreiro("Angelo"));

while (personagens.length > 1) {
  console.log(`\n===== Personagens vivos (${personagens.length}) =====`);
  personagens.forEach(p => console.log(p.resumo()));

  teclado("\nTecle ENTER para rodar o próximo round\n");

  const atacantePos = Util.randomizar(0, personagens.length - 1);
  let atacadoPos = Util.randomizar(0, personagens.length - 1);

  while (atacantePos === atacadoPos) {
    atacadoPos = Util.randomizar(0, personagens.length - 1);
  }

  const atacante = personagens[atacantePos];
  const atacado = personagens[atacadoPos];

  atacante.atacar(atacado);

  personagens = personagens.filter(p => p.vidaAtual > 0);
}

console.log(`\nO vencedor foi \x1b[31m${personagens[0].nome}\x1b[0m`);
