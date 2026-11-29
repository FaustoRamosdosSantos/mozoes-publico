import { useEffect, useRef } from "react";

const CHAVE = "avisoMozoesFechado";

const ModalSobre = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Abre ao entrar, se a pessoa ainda não fechou o aviso nesta aba
  useEffect(() => {
    if (!sessionStorage.getItem(CHAVE)) {
      dialogRef.current?.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={() => sessionStorage.setItem(CHAVE, "sim")}
      aria-labelledby="sobre-titulo"
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl bg-card p-6 text-left text-foreground backdrop:bg-black/60"
    >
      <h2
        id="sobre-titulo"
        className="text-center font-display text-2xl font-bold"
      >
        Sobre este projeto
      </h2>

      <p className="mt-4">
        Este é um site de demonstração, parte do meu portfólio. Ele é baseado em
        um aplicativo que criei para uso pessoal: um diário de casal meu e de
        minha esposa.
      </p>
      <p className="mt-3">
        Nesta versão, simplifiquei o app e o reconstruí com React, TypeScript e
        Tailwind. O casal e as memórias são fictícios, e as fotos foram geradas
        por IA.
      </p>
      <p className="mt-3">
        Você pode criar memórias para testar, mas elas não ficam salvas: ao
        recarregar a página, elas somem.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href="https://github.com/FaustoRamosdosSantos/mozoes-publico"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl px-4 py-2 hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-hidden"
        >
          Ver o código
        </a>

        <form method="dialog">
          <button className="cursor-pointer rounded-xl bg-primary px-5 py-2 font-semibold text-primary-foreground hover:brightness-90 focus-visible:brightness-90 focus-visible:outline-hidden">
            Fechar
          </button>
        </form>
      </div>
    </dialog>
  );
};

export default ModalSobre;
