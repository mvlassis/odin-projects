import { beforeEach, describe, test, expect } from "@jest/globals";

import { Orientation } from "./orientation.js"
import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js"

describe("Gameboard testing", () => {
  let gameboard;

  beforeEach(() => {
	gameboard = new Gameboard(10, 10);
  });

  test("canBePlaced() - 1 ship", () => {
	let ship = new Ship(3);
	gameboard.place(ship, 0, 0, new Orientation("vertical"));
  });

  test("canBePlaced() - 2 ships", () => {
	let ship = new Ship(3);
	gameboard.place(ship, 0, 0, new Orientation("vertical"));

	let shipB = new Ship(3);
	gameboard.place(shipB, 4, 5, new Orientation("horizontal"));
  });

  test("canBePlaced() - Out of bounds", () => {
	let shipA = new Ship(3);
	expect(() => gameboard.place(shipA, 0, 9, new Orientation("horizontal"))).toThrow(Error);
  })

  test("canBePlaced() - Clash", () => {
	let shipA = new Ship(3);
	gameboard.place(shipA, 1, 1, new Orientation("horizontal"));

	let shipB = new Ship(3);
	expect(() => gameboard.place(shipB, 1, 0, new Orientation("horizontal"))).toThrow(Error);

	let shipC = new Ship(3);
	expect(() => gameboard.place(shipC, 0, 3, new Orientation("vertical"))).toThrow(Error);
  })

  describe("attack() - horizontal", () => {
	beforeEach(() => {
	  let shipA = new Ship(3);
	  gameboard.place(shipA, 1, 1, new Orientation("horizontal"));
	});

	test("Miss", () => {
	  expect(gameboard.attack(5, 5)).toBe(false);
	});

	test("Attack", () => {
	  expect(gameboard.attack(1, 1)).toBe(true);
	});

	test("Attack twice", () => {
	  expect(gameboard.attack(1, 1)).toBe(true);
	  expect(() => gameboard.attack(1, 1)).toThrow(Error);
	});
  })

  describe("attack() - vertical", () => {
	beforeEach(() => {
	  let shipA = new Ship(3);
	  gameboard.place(shipA, 1, 1, new Orientation("vertical"));
	});

	test("Miss", () => {
	  expect(gameboard.attack(5, 5)).toBe(false);
	});

	test("Attack", () => {
	  expect(gameboard.attack(3, 1)).toBe(true);
	});
  })

  test("isGameOver()", () => {
	let shipA = new Ship(3);
	gameboard.place(shipA, 1, 1, new Orientation("horizontal"));
	gameboard.attack(1, 1);
	expect(gameboard.isGameOver()).toBe(false);
	gameboard.attack(1, 2);
	gameboard.attack(1, 3);
	expect(gameboard.isGameOver()).toBe(true);
  });

  test("reset()", () => {
	let shipA = new Ship(3);
	gameboard.place(shipA, 1, 1, new Orientation("horizontal"));
	expect(gameboard.attack(1, 1)).toBe(true);

	gameboard.reset();
	expect(gameboard.attack(1, 1)).toBe(false);
  })
  
});
