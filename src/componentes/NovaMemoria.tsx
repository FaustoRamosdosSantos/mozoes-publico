const NovaMemoria = () => {
  return (
    <button
      type="button"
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
  );
};

export default NovaMemoria;
