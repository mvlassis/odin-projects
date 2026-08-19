import { Gameboard } from "./gameboard.js";
import { Orientation } from "./orientation.js";

const ORIENTATIONS = ["horizontal", "vertical"];

export class Player {
  constructor(width, height, type) {
	if (type !== "human" && type !== "computer") {
	  throw new Error(`Incorrect player type ${type}. Must be either "human" or "computer."`)
	}
	this.type = type;
	this.board = new Gameboard(width, height);
	this.width = width;
	this.height = height;
  }

  attack(row, column) {
	return this.board.attack(row, column);
  }

  // TODO: Improve random generation
  generateMove(enemyBoard) {
	while (true) {
	  let randomRow = Math.floor(Math.random() * this.height);
	  let randomCol = Math.floor(Math.random() * this.width);
	  if (enemyBoard.canHit(randomRow, randomCol)) {
		return [randomRow, randomCol];
	  }
	}
  }

  // TODO: Improve random generation
  placeShips(ships) {
	ships.forEach((ship) => {
	  console.log(ship);
	  let valid = false;
	  while (!valid) {
		let randomRow = Math.floor(Math.random() * this.height);
		let randomCol = Math.floor(Math.random() * this.width);
		let randomOrientation = new Orientation(ORIENTATIONS[Math.floor(Math.random() * ORIENTATIONS.length)]);
		if (this.board.canBePlaced(ship, randomRow, randomCol, randomOrientation)) {
		  this.board.place(ship, randomRow, randomCol, randomOrientation)
		  valid = true;
		}
	  }
	})
  }

}
