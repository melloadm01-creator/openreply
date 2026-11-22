/**
 * Funil do "dmello": quem manda "dmello" no direct entra numa conversa com
 * botões. Cada botão leva a um passo pelo payload `funil:<passo>`.
 * Só dispara por DM (não por comentário). Texto aprovado pelo Faber em 22/11/2026.
 */
export type FunilStep = {
  text: string;
  buttons?: { title: string; next: string }[];
};

const PERGUNTA_3 =
  "3. O que mais te incomoda hoje no Instagram de vocês?\n\nMe descreve com as suas palavras ou, se preferir, manda um áudio explicando. Assim a gente já começa a conversa direcionado.";

const PERGUNTA_3_PESSOAL =
  "O que mais te incomoda hoje no seu Instagram?\n\nMe descreve com as suas palavras ou, se preferir, manda um áudio explicando. Assim a gente já começa a conversa direcionado.";

const QUAL_VOCE_E: FunilStep = {
  text: "Então me explica melhor, porque eu não consigo ajudar todo mundo. A minha especialidade é o nicho fitness. Me diz qual você é:",
  buttons: [
    { title: "PERSONAL", next: "p3" },
    { title: "NUTRICIONISTA", next: "p3" },
    { title: "COACH", next: "p3" },
  ],
};

export const FUNIL_DMELLO: Record<string, FunilStep> = {
  inicio: {
    text: "Fala, {username}! Aqui é o Faber.\n\nVi que tem interesse em trabalhar comigo. 🙌\n\nPra eu já chegar com alguma coisa útil, me responde aqui:\n\n1. Com o que eu posso te ajudar hoje?",
    buttons: [
      { title: "ACADEMIA", next: "q2" },
      { title: "BOX/HYROX", next: "q2" },
      { title: "PERFIL PESSOAL", next: "outro" },
    ],
  },
  q2: {
    text: "2. Você é o dono ou cuida do marketing dela?",
    buttons: [
      { title: "SOU O DONO", next: "q3" },
      { title: "FAÇO O MKT", next: "q3" },
      { title: "OUTRO", next: "outro" },
    ],
  },
  q3: { text: PERGUNTA_3 },
  outro: QUAL_VOCE_E,
  p3: { text: PERGUNTA_3_PESSOAL },
};

export function isFunilStart(text: string | null | undefined): boolean {
  return (text ?? "").trim().replace(/^["'“”]+|["'“”.!]+$/g, "").toLowerCase() === "dmello";
}

export function funilStep(payload: string): FunilStep | null {
  if (!payload.startsWith("funil:")) return null;
  return FUNIL_DMELLO[payload.slice("funil:".length)] ?? null;
}
