import Topo from "./componentes/Topo.tsx";
import NovaMemoria from "./componentes/NovaMemoria";

const App = () => {
  return (
    <main className="mx-auto max-w-md px-5 pt-15 text-center">
      <Topo />
      <NovaMemoria />
    </main>
  );
};

export default App;
