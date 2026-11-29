import type { Memoria } from "../tipos/memoria.ts";

export const memoriasExemplo: Memoria[] = [
  {
    id: "1",
    titulo: "Piquenique no parque",
    texto:
      "Levamos uma toalha xadrez, frutas e um bolo. Ficamos até o sol baixar.",
    data: "2026-09-12",
    fotos: ["/memorias/piquenique.jpg"],
  },
  {
    id: "2",
    titulo: "Noite de pizza caseira",
    texto:
      "A primeira massa grudou em tudo. A segunda ficou ótima, e já combinamos de repetir.",
    data: "2026-08-23",
    fotos: ["/memorias/pizza.jpg"],
  },
  {
    id: "3",
    titulo: "Maratona de filmes",
    texto:
      "Choveu o dia inteiro. Pipoca, cobertor e a trilogia Senhor dos Anéis: dormimos no meio do último.",
    data: "2026-07-05",
    fotos: ["/memorias/filmes.jpg"],
  },
];
