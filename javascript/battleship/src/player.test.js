import { describe, test, expect } from "@jest/globals";

import { Player } from "./player.js";

describe("Player class", () => {

  test("constructor - Wrong type", () => {
	expect(() => new Player(10, 10, "wizard")).toThrow();
  });

})
