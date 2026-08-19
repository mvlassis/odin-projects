import { describe, test, expect } from "@jest/globals";

import { Orientation } from "./orientation.js";

describe("Orientation class", () => {
  test("constructor", () => {
	expect(() => new Orientation("diagonal")).toThrow(Error);
  })

  test("toggle() - horizontal", () => {
	let orientation = new Orientation("horizontal");
	orientation.toggle();
	expect(orientation.value).toBe("vertical");
  })

  test("toggle() - vertical", () => {
	let orientation = new Orientation("vertical");
	orientation.toggle();
	expect(orientation.value).toBe("horizontal");
  })
});
