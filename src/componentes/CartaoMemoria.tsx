import type { Memoria } from "../tipos/memoria.ts";
import { formatarData } from "../utils/datas.ts";

type CartaoMemoriaProps = {
  memoria: Memoria;
};

const CartaoMemoria = ({ memoria }: CartaoMemoriaProps) => {
  return (
    <article className="flex gap-3 rounded-2xl border border-border bg-card p-3 text-left shadow-sm">
      {memoria.fotos.length > 0 && (
        <img
          src={memoria.fotos[0]}
          alt={`Foto da memória: ${memoria.titulo}`}
          className="h-20 w-20 shrink-0 rounded-xl object-cover"
        />
      )}

      <div className="min-w-0 flex-1 py-1">
        <p className="text-xs text-muted-foreground">
          {formatarData(memoria.data)}
        </p>
        <h2 className="truncate font-display text-lg leading-tight font-semibold">
          {memoria.titulo}
        </h2>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {memoria.texto}
        </p>
      </div>
    </article>
  );
};

export default CartaoMemoria;
