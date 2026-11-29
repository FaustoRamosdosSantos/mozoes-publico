// Transforma "2026-09-12" em "12 de set. de 2026"
export const formatarData = (data: string) =>
  new Date(`${data}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
