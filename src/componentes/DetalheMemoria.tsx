import { useEffect, useRef } from "react";
import type { Memoria } from "../tipos/memoria.ts";
import { formatarData } from "../utils/datas.ts";

type DetalheMemoriaProps = {
  memoria: Memoria;
  onFechar: () => void;
};

const DetalheMemoria = ({ memoria, onFechar }: DetalheMemoriaProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Quando o componente aparece na tela, abre a janela como modal
  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onFechar}
      aria-labelledby="detalhe-titulo"
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl bg-card p-5 text-left text-foreground backdrop:bg-black/60"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs text-muted-foreground">
            {formatarData(memoria.data)}
          </p>
          <h2
            id="detalhe-titulo"
            className="font-display text-2xl font-semibold"
          >
            {memoria.titulo}
          </h2>
        </div>

        <form method="dialog">
          <button
            aria-label="Fechar"
            className="h-8 w-8 cursor-pointer rounded-full bg-secondary"
          >
            ✕
          </button>
        </form>
      </div>

      <div className="mt-4 space-y-2">
        {memoria.fotos.map((foto, indice) => (
          <img
            key={foto}
            src={foto}
            alt={`Foto ${indice + 1} da memória: ${memoria.titulo}`}
            className="w-full rounded-xl"
          />
        ))}
      </div>

      <p className="mt-4 leading-relaxed whitespace-pre-line">
        {memoria.texto}
      </p>
    </dialog>
  );
};

export default DetalheMemoria;
