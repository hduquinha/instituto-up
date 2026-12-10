// Edições do UP Day Plus. Cada uma tem a própria página (/<slug>/); "/" abre a
// primeira (a próxima). Edição nova = nova linha aqui + cadastro em
// dashboard/lib/trainings.ts. A página lê a edição pelo endereço.
export interface Edition {
  slug: string;
  id: string;
  name: string;
  storageKey: string;
  dateDisplay: string;
  dateShort: string;
  dateLong: string;
  startISO: string;
  endISO: string;
  whatsappMessage: string;
}

export const EDITIONS: Edition[] = [
  {
    slug: "20-02-2027",
    id: "3997",
    name: "Inscrição UP Day - Fevereiro 2027",
    storageKey: "instituto-up-inscricao-fevereiro-2027",
    dateDisplay: "20 e 21/02",
    dateShort: "20 e 21 de Fevereiro",
    dateLong: "20 e 21 de Fevereiro de 2027",
    startISO: "2027-02-20T08:59:00-03:00",
    endISO: "2027-02-21T18:00:00-03:00",
    whatsappMessage:
      "Olá! Acabei de concluir minha inscrição do UP Day Fevereiro 2027 e gostaria de falar com a equipe.",
  },
];

const firstSegment = window.location.pathname.split("/")[1] || "";
export const edition: Edition = EDITIONS.find((e) => e.slug === firstSegment) ?? EDITIONS[0];
