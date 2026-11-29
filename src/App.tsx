import { useState } from "react";
import Topo from "./componentes/Topo.tsx";
import NovaMemoria from "./componentes/NovaMemoria.tsx";
import CartaoMemoria from "./componentes/CartaoMemoria.tsx";
import DetalheMemoria from "./componentes/DetalheMemoria.tsx";
import { memoriasExemplo } from "./dados/exemplos.ts";
import type { Memoria } from "./tipos/memoria.ts";

const App = () => {
  const [selecionada, setSelecionada] = useState<Memoria | null>(null);

  return (
    <main className="mx-auto max-w-md px-5 pt-15 pb-10 text-center">
      <Topo />
      <NovaMemoria />

      <div className="mt-6 space-y-3">
        {memoriasExemplo.map((memoria) => (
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
    </main>
  );
};

export default App;
