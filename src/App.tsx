import Topo from "./componentes/Topo.tsx";
import NovaMemoria from "./componentes/NovaMemoria.tsx";
import CartaoMemoria from "./componentes/CartaoMemoria.tsx";
import { memoriasExemplo } from "./dados/exemplos.ts";

const App = () => {
  return (
    <main className="mx-auto max-w-md px-5 pt-15 pb-10 text-center">
      <Topo />
      <NovaMemoria />
      <div className="mt-6 space-y-3">
        {memoriasExemplo.map((memoria) => (
          <CartaoMemoria key={memoria.id} memoria={memoria} />
        ))}
      </div>
    </main>
  );
};

export default App;
