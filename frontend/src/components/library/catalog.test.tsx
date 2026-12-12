import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { BookSection } from "./catalog";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, className }: { children: ReactNode; className?: string }) => (
    <a className={className}>{children}</a>
  ),
}));

describe("BookSection", () => {
  it("slides between rendered pages on touch without mounting every book", () => {
    const books = Array.from({ length: 8 }, (_, index) => ({
      id: index + 1,
      titulo: `Livro ${index + 1}`,
      autor: "Autora",
      isbn: null,
      categoria: "Literatura",
      quantidade_total: 1,
      quantidade_disponivel: 1,
    }));
    const originalMatchMedia = Object.getOwnPropertyDescriptor(window, "matchMedia");
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }),
    });

    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    queryClient.setQueryData(["livros", {}], books);
    const container = document.createElement("div");
    const root = createRoot(container);
    try {
      act(() => {
        root.render(
          <QueryClientProvider client={queryClient}>
            <BookSection title="Livros novos" />
          </QueryClientProvider>,
        );
      });

      const carousel = container.querySelector(".books-carousel");
      expect(container.querySelectorAll(".book-card")).toHaveLength(6);
      if (!carousel) throw new Error("Book carousel was not rendered");

      const swipe = (type: "touchstart" | "touchend", clientX: number) => {
        const event = new Event(type, { bubbles: true });
        Object.defineProperty(event, "changedTouches", { value: [{ clientX }] });
        act(() => carousel.dispatchEvent(event));
      };

      swipe("touchstart", 180);
      swipe("touchend", 120);
      expect(container.querySelectorAll(".book-card")).toHaveLength(2);
      expect(container.querySelector(".book-title")?.textContent).toBe("Livro 7");
      expect(container.querySelector(".books-carousel-page")?.getAttribute("data-direction")).toBe(
        "1",
      );
    } finally {
      act(() => root.unmount());
      queryClient.clear();
      if (originalMatchMedia) Object.defineProperty(window, "matchMedia", originalMatchMedia);
      else Reflect.deleteProperty(window, "matchMedia");
    }
  });
});
