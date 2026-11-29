import { useState } from "react";
import Topo from "./componentes/Topo.tsx";
import NovaMemoria from "./componentes/NovaMemoria.tsx";
import CartaoMemoria from "./componentes/CartaoMemoria.tsx";
import DetalheMemoria from "./componentes/DetalheMemoria.tsx";
import { memoriasExemplo } from "./dados/exemplos.ts";
import type { Memoria } from "./tipos/memoria.ts";
import ModalSobre from "./componentes/ModalSobre.tsx";

const App = () => {
  // Memória aberta no momento (null = nenhuma)
  const [selecionada, setSelecionada] = useState<Memoria | null>(null);

  // A lista começa com as memórias de exemplo
  const [memorias, setMemorias] = useState<Memoria[]>(memoriasExemplo);

  // Acrescenta uma memória e ordena da data mais recente para a mais antiga
  const criarMemoria = (nova: Memoria) => {
    setMemorias((atuais) =>
      [nova, ...atuais].sort((a, b) => b.data.localeCompare(a.data)),
    );
  };

  return (
    <main className="mx-auto max-w-md px-5 pt-15 pb-10 text-center">
      <Topo />

      <NovaMemoria onCriar={criarMemoria} />

      <div className="mt-6 space-y-3">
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
