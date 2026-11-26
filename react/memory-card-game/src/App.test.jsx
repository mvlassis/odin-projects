// App.test.jsx

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App component", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn((url) =>
        Promise.resolve({
          json: () =>
            Promise.resolve({
              name: `mon-${url.split("/").pop()}`,
              sprites: { front_default: "x.png" },
            }),
        }),
      ),
    );
  });

  it("renders correct heading", () => {
    render(<App />);
    // using regex with the i flag allows simpler case-insensitive comparison
    expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(
      /Pokemon Memory Game/i,
    );
  });

  it("click button", async () => {
    render(<App />);
    const firstButton = (await screen.findAllByRole("button"))[0];

    const user = userEvent.setup();
    await user.click(firstButton);

    // using regex with the i flag allows simpler case-insensitive comparison
    expect(
      screen.getAllByRole("heading", { level: 2 }).at(-1).textContent,
    ).toMatch(/Current score: 1/i);
  });
});
