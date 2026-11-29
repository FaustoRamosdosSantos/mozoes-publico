const Topo = () => {
  return (
    <header className="flex flex-col items-center py-4">
      <img
        src="/icon-512.png"
        alt="Icone do Aplicativo Mozões"
        className="mb-4 h-32 w-32 rounded-full object-cover ring-4 ring-background shadow-xl shadow-primary/30"
      />
      <h1 className="font-display text-7xl tracking-tight">
        Moz<span className="text-primary">õ</span>es
      </h1>
      <p className="mt-2 flex items-center gap-1 text-base text-muted-foreground">
        <svg
          className="h-4 w-4 text-primary"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
        nosso diário
      </p>
    </header>
  );
};

export default Topo;
