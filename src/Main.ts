import prompt from "prompt-sync";
import fs from "fs";
import path from "path";

import { Guerreiro } from "./entities/Guerreiro"; 
import { Priest } from "./entities/Padre";
import { Personagem } from "./entities/Personagem";


const teclado = prompt();

const SAVE_PATH = path.join(__dirname, "save.json");

function salvarJogo(personagens: Personagem[]) {
  const dados = personagens.map((p) => ({
    nome: p.nome,
    tipo: p instanceof Guerreiro ? "Guerreiro" : "Priest",
    vidaAtual: p.vidaAtual,
    vidaMaxima: (p as any)._vidaMaxima,
    forca: (p as any)._forca ?? 0,
    resistencia: (p as any)._resistencia ?? 0,
  }));

  fs.writeFileSync(SAVE_PATH, JSON.stringify(dados, null, 2), "utf-8");
  console.log("\n💾 Jogo salvo com sucesso!\n");
}

function carregarJogo(): Personagem[] | null {
  if (!fs.existsSync(SAVE_PATH)) {
    console.log("\n❌ Nenhum jogo salvo encontrado.");
    return null;
  }

  const dados = JSON.parse(fs.readFileSync(SAVE_PATH, "utf-8"));
  const personagens: Personagem[] = [];

  for (const d of dados) {
    let p: Personagem;
    if (d.tipo === "Guerreiro") {
      p = new Guerreiro(d.nome.replace(" Warrior", ""));
      (p as any)._vidaMaxima = d.vidaMaxima;
      p.vidaAtual = d.vidaAtual;
    } else {
      p = new Priest(d.nome.replace(" Priest", ""));
      (p as any)._vidaMaxima = d.vidaMaxima;
      p.vidaAtual = d.vidaAtual;
    }
    personagens.push(p);
  }

  console.log("\n✅ Jogo carregado com sucesso!");
  return personagens;
}

function listarPersonagens(personagens: Personagem[]) {
  console.log("\n=== PERSONAGENS ===");
  personagens.forEach((p, index) => {
    console.log(`${index + 1} - ${p.resumo()}`);
  });
}

function escolherIndice(promptText: string, max: number): number | null {
  const raw = teclado(promptText);
  const num = Number(raw);
  if (Number.isNaN(num) || num <= 0 || num > max) return null;
  return num - 1;
}

function mostrarMenuPrincipal() {
  console.log(`
=============================
🎮 MENU PRINCIPAL
1 - Novo jogo
2 - Carregar jogo
0 - Sair
=============================
`);
}

let personagens: Personagem[] = [];

mostrarMenuPrincipal();
const opcaoInicial = teclado("Escolha uma opção: ");

if (opcaoInicial === "2") {
  const loaded = carregarJogo();
  if (loaded) personagens = loaded;
}

if (personagens.length === 0) {
  personagens.push(new Guerreiro("Lucas"));
  personagens.push(new Guerreiro("Angelo"));
  personagens.push(new Guerreiro("Edecio"));
  personagens.push(new Priest("João"));
  personagens.push(new Priest("Henrique"));
  personagens.push(new Priest("Miguel"));
}

function mostrarMenuAcoes(atacante: Personagem) {
  console.log("\nAções disponíveis:");
  console.log("1 - Atacar");
  if (atacante instanceof Priest) {
    console.log("2 - Regenerar");
  }
  console.log("3 - Aprimorar habilidade");
  console.log("4 - Salvar jogo");
  console.log("0 - Voltar");
}

while (true) {
  if (personagens.length <= 1) {
    if (personagens.length === 1) {
      console.log(`\n🏆 O vencedor foi \x1b[32m${personagens[0].nome}\x1b[0m`);
    } else {
      console.log("\nNenhum personagem restante.");
    }
    break;
  }

  listarPersonagens(personagens);
  console.log("\nEscolha o atacante (ou 0 para sair):");
  const atacanteIndex = escolherIndice("> ", personagens.length);
  if (atacanteIndex === null) {
    console.log("Saindo do jogo. Até mais!");
    break;
  }

  const atacante = personagens[atacanteIndex];
  mostrarMenuAcoes(atacante);
  const acao = teclado("\nEscolha a ação: ");

  if (acao === "0") continue;

  switch (acao) {
    case "1": {
     
      listarPersonagens(personagens);
      const alvoIndex = escolherIndice("Escolha o alvo: ", personagens.length);
      if (alvoIndex === null || alvoIndex === atacanteIndex) {
        console.log("❌ Alvo inválido.");
        break;
      }
      const alvo = personagens[alvoIndex];
      atacante.atacar(alvo);
      break;
    }

    case "2": {
      
      atacante.regenerarVida();
      console.log(`${atacante.nome} regenerou vida. ${atacante.resumo()}`);
      break;
    }

    case "3": {
      atacante.aprimorarHabilidadePrincipal();
      console.log(`${atacante.nome} aprimorou sua habilidade!`);
      break;
    }

    case "4": {
      salvarJogo(personagens);
      break;
    }

    default:
      console.log("❌ Opção inválida.");
  }

  console.log("\n--- Status Atual ---");
  
  personagens = personagens.filter((p) => p.vidaAtual > 0);

  listarPersonagens(personagens);
  console.log("--------------------\n");
}
