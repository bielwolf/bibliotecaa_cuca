import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { BookCover } from "./book-cover";

describe("BookCover", () => {
  it("loads the ISBN cover and falls back to title and author when it fails", () => {
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => {
      root.render(
        <BookCover
          className="book-cover"
          title="Livro teste"
          author="Autora teste"
          isbn="978-0 306-40615-7"
        />,
      );
    });

    const image = container.querySelector("img");
    expect(image?.getAttribute("src")).toBe(
      "https://covers.openlibrary.org/b/isbn/9780306406157-L.jpg?default=false",
    );
    act(() => {
      image?.dispatchEvent(new Event("error"));
    });

    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector(".book-cover-fallback")).not.toBeNull();
    expect(container.textContent).toContain("Livro teste");
    expect(container.textContent).toContain("Autora teste");
    act(() => root.unmount());
  });

  it("shows the fallback immediately when no ISBN is provided", () => {
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => {
      root.render(
        <BookCover className="book-cover" title="Livro teste" author="Autora teste" isbn={null} />,
      );
    });

    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector(".book-cover-fallback")).not.toBeNull();
    expect(container.textContent).toContain("Livro teste");
    expect(container.textContent).toContain("Autora teste");
    act(() => root.unmount());
  });
});
