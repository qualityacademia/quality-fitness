import { describe, expect, it } from "vitest";
import { business, plans, whatsappLink } from "./fitness";

describe("Fitness contact and plans", () => {
  it("keeps the original five-day free pass", () => {
    expect(business.freePassDays).toBe(5);
  });
  it("routes contacts to the official gym number", () => {
    expect(whatsappLink(business.whatsapp, "Olá!")).toBe(
      "https://wa.me/555181583300?text=Ol%C3%A1!",
    );
  });
  it("uses appointment-based availability rather than invented opening hours", () => {
    expect(business.appointmentBased).toBe(true);
  });
  it("does not send visitors to an invented phone number", () => {
    expect(whatsappLink("", "Olá!")).toBeNull();
  });
  it("prefills WhatsApp with the selected plan", () => {
    const message = "Olá! Tenho interesse no Plano Mensal";
    expect(whatsappLink("55 (11) 99999-9999", message)).toBe(
      `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`,
    );
  });
  it("includes no commitment for the monthly plan", () => {
    expect(plans.find((plan) => plan.name === "Mensal")?.features).toContain("Sem fidelidade");
  });
  it("includes a physical assessment in the highlighted plan", () => {
    expect(plans.find((plan) => plan.featured)?.features).toContain("Avaliação física inclusa");
  });
});
