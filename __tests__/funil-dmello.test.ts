import { describe, expect, it } from "vitest";
import { FUNIL_DMELLO, funilStep, isFunilStart } from "@/lib/funil/dmello";

describe("funil dmello", () => {
  it("dispara só com a palavra dmello", () => {
    expect(isFunilStart("dmello")).toBe(true);
    expect(isFunilStart("  DMELLO ")).toBe(true);
    expect(isFunilStart('"dmello"')).toBe(true);
    expect(isFunilStart("oi dmello")).toBe(false);
    expect(isFunilStart(null)).toBe(false);
  });

  it("todo botão leva a um passo que existe, com no máximo 3 botões de até 20 letras", () => {
    for (const step of Object.values(FUNIL_DMELLO)) {
      expect((step.buttons ?? []).length).toBeLessThanOrEqual(3);
      expect(step.text.length).toBeLessThanOrEqual(640);
      for (const b of step.buttons ?? []) {
        expect(b.title.length).toBeLessThanOrEqual(20);
        expect(FUNIL_DMELLO[b.next]).toBeDefined();
      }
    }
  });

  it("lê o payload do botão", () => {
    expect(funilStep("funil:q2")).toBe(FUNIL_DMELLO.q2);
    expect(funilStep("reveal:abc")).toBeNull();
    expect(funilStep("funil:nao-existe")).toBeNull();
  });
});
