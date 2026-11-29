// Transforma "2026-09-12" em "12 de set. de 2026"
export const formatarData = (data: string) =>
  new Date(`${data}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

// Data de hoje no horário local, no formato "AAAA-MM-DD"
export const dataDeHoje = () => {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
};
