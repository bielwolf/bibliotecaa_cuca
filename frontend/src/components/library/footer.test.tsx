import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { Footer } from "./footer";

describe("Footer", () => {
  it("renders contact and social links and falls back when the logo is missing", () => {
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => root.render(<Footer />));

    expect(container.querySelector('a[href="tel:+558520180138"]')).not.toBeNull();
    expect(container.querySelectorAll(".footer-social-links a")).toHaveLength(2);
    act(() => container.querySelector("img")?.dispatchEvent(new Event("error")));
    expect(container.querySelector(".footer-brand-fallback")).not.toBeNull();
    expect(container.textContent).toContain("REDES SOCIAIS");
    expect(container.textContent).toContain("Todos os direitos reservados");

    act(() => root.unmount());
  });
});
