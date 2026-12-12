import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { Footer } from "./footer";

describe("Footer", () => {
  it("renders contact and social links without requesting a missing logo", () => {
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => root.render(<Footer />));

    expect(container.querySelector('a[href="tel:+558520180138"]')).not.toBeNull();
    expect(container.querySelectorAll(".footer-social-links a")).toHaveLength(2);
    expect(container.querySelector(".footer-brand-fallback")).not.toBeNull();
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toContain("REDES SOCIAIS");
    expect(container.textContent).toContain("Todos os direitos reservados");

    act(() => root.unmount());
  });
});
