import { beforeEach, describe, test, expect } from "@jest/globals";

import { Ship } from "./ship.js";

describe("Ship testing", () => {
  let ship;

  beforeEach(() => {
	ship = new Ship(3);
  });

  test("hit()", () => {
	expect(ship.damage).toBe(0);
	ship.hit();
	expect(ship.damage).toBe(1);
  })

  test("isSunk()", () => {
	ship.hit();
	ship.hit();
	expect(ship.isSunk()).toBe(false);
	ship.hit();
	expect(ship.isSunk()).toBe(true);
  })
  
});
