import { useState } from "react";
import Topo from "./componentes/Topo.tsx";
import NovaMemoria from "./componentes/NovaMemoria.tsx";
import CartaoMemoria from "./componentes/CartaoMemoria.tsx";
import DetalheMemoria from "./componentes/DetalheMemoria.tsx";
import { memoriasExemplo } from "./dados/exemplos.ts";
import type { Memoria } from "./tipos/memoria.ts";
import ModalSobre from "./componentes/ModalSobre.tsx";

const App = () => {
  // Já existia: qual memória está aberta
  const [selecionada, setSelecionada] = useState<Memoria | null>(null);

  // NOVO 1: a lista de memórias, que começa com os exemplos
  const [memorias, setMemorias] = useState<Memoria[]>(memoriasExemplo);

  // NOVO 2: função que coloca uma memória na lista
  const criarMemoria = (nova: Memoria) => {
    setMemorias((atuais) =>
      [nova, ...atuais].sort((a, b) => b.data.localeCompare(a.data)),
    );
  };

  return (
    <main className="mx-auto max-w-md px-5 pt-15 pb-10 text-center">
      <Topo />

      {/* NOVO 3: o botão recebe a função de criar */}
      <NovaMemoria onCriar={criarMemoria} />

      <div className="mt-6 space-y-3">
        {/* NOVO 4: agora percorremos "memorias" */}
        {memorias.map((memoria) => (
          <CartaoMemoria
            key={memoria.id}
            memoria={memoria}
            onAbrir={() => setSelecionada(memoria)}
          />
        ))}
      </div>

      {selecionada && (
        <DetalheMemoria
          memoria={selecionada}
          onFechar={() => setSelecionada(null)}
        />
      )}
      <ModalSobre />
    </main>
  );
};

export default App;
