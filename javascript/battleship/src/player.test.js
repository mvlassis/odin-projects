import { Player } from "./player.js";

describe("Player class", () => {
  let playerA;
  let playerB;

  test("constructor - Wrong type", () => {
	expect(() => new Player(10, 10, "wizard")).toThrow();
  });

  describe("playRound()", () => {
	playerA = new Player(10, 10, "computer");
	playerB = new Player(10, 10, "computer");
  });
})
