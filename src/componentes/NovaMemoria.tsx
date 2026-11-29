import { useRef, useState } from "react";
import type { SyntheticEvent } from "react";
import type { Memoria } from "../tipos/memoria.ts";
import { dataDeHoje } from "../utils/datas.ts";

type NovaMemoriaProps = {
  onCriar: (memoria: Memoria) => void;
};

const estiloCampo =
  "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2";

const NovaMemoria = ({ onCriar }: NovaMemoriaProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [titulo, setTitulo] = useState("");
  const [data, setData] = useState(dataDeHoje);
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");

  const abrir = () => {
    setData(dataDeHoje());
    dialogRef.current?.showModal();
  };

  const fechar = () => dialogRef.current?.close();

  const limpar = () => {
    setTitulo("");
    setTexto("");
    setErro("");
  };

  const salvar = (evento: SyntheticEvent) => {
    evento.preventDefault(); // impede a página de recarregar

    if (!titulo.trim() && !texto.trim()) {
      setErro("Escreva um título ou um relato.");
      return;
    }

    onCriar({
      id: crypto.randomUUID(),
      titulo: titulo.trim() || "Sem título",
      texto: texto.trim(),
      data,
      fotos: [],
    });

    fechar();
  };

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        className="mt-8 flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-linear-to-br from-primary to-[oklch(0.68_0.15_30)] px-6 py-5 text-primary-foreground shadow-xl shadow-primary/40 transition-transform hover:-translate-y-0.5"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
        <span className="font-display text-xl font-semibold">Nova Memória</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={limpar}
        aria-labelledby="nova-titulo"
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl bg-card p-5 text-left text-foreground backdrop:bg-black/60"
      >
        <h2 id="nova-titulo" className="font-display text-2xl font-semibold">
          Nova memória
        </h2>

        <form onSubmit={salvar} className="mt-4 space-y-3">
          <label className="block text-sm font-medium">
            Título
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Nosso dia especial..."
              className={estiloCampo}
            />
          </label>

          <label className="block text-sm font-medium">
            Data
            <input
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
              required
              className={estiloCampo}
            />
          </label>

          <label className="block text-sm font-medium">
            Relato
            <textarea
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              rows={5}
              placeholder="O que vivemos hoje..."
              className={estiloCampo}
            />
          </label>

          {erro && (
            <p role="alert" className="text-sm text-destructive">
              {erro}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={fechar}
              className="cursor-pointer rounded-xl px-4 py-2"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground"
            >
              Guardar memória
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
};

export default NovaMemoria;
