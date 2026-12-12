import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { libraryUnits } from "./help-data";
import { UnitsCarousel } from "./help-browser";

describe("UnitsCarousel", () => {
  it("moves between units on horizontal touch swipes and tracks direction", () => {
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => root.render(<UnitsCarousel />));

    const carousel = container.querySelector(".units-carousel");
    expect(container.querySelector(".unit-slide h2")?.textContent).toBe(libraryUnits[0]?.name);

    const swipe = (type: "touchstart" | "touchend", clientX: number) => {
      const event = new Event(type, { bubbles: true });
      Object.defineProperty(event, "changedTouches", { value: [{ clientX }] });
      act(() => carousel?.dispatchEvent(event));
    };

    swipe("touchstart", 180);
    swipe("touchend", 120);
    expect(container.querySelector(".unit-slide h2")?.textContent).toBe(libraryUnits[1]?.name);
    expect(container.querySelector(".unit-slide")?.getAttribute("data-direction")).toBe("1");

    swipe("touchstart", 120);
    swipe("touchend", 180);
    expect(container.querySelector(".unit-slide h2")?.textContent).toBe(libraryUnits[0]?.name);
    expect(container.querySelector(".unit-slide")?.getAttribute("data-direction")).toBe("-1");

    act(() => root.unmount());
  });
});
