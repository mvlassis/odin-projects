import { Orientation } from "./orientation.js";
import { Ship } from "./ship.js";

export const MANDATORY_SHIPS = [
  new Ship(10),
  new Ship(10),
  new Ship(10)
];

export class ScreenController {
  constructor(friendlyPlayer, enemyPlayer) {
	Object.assign(this, {friendlyPlayer, enemyPlayer} );
	// TODO: Demagic
	this.started = false;
	this.turn = "friendly";

	// For deploying the ships
	this.selectedRow = undefined;
	this.selectedColumn = undefined;
	this.shipsLeft = [...MANDATORY_SHIPS];
	this.shipOrientation = new Orientation("horizontal");
	this.validPosition = true;
  }

  updateScreen() {
	const boards = document.querySelector("#boards");
	boards.textContent = "";

	const statusButtons = document.querySelector("#status-buttons");
	statusButtons.textContent = "";

	boards.appendChild(this.drawBoard(this.friendlyPlayer.board, "friendly"));

	boards.appendChild(this.drawBoard(this.enemyPlayer.board, "enemy"));

	if (this.started) {
	  
	  if (this.isGameOver()) {
		let restartButton = document.createElement("button");
		restartButton.textContent = "Restart";
		restartButton.addEventListener("click", this.restartGame);
		this.updateStatusButton(restartButton);
		if (this.hasFriendlyWon()) {
		  this.updateStatus("You won!"); 
		} else if (this.hasFriendlyLost()) {
		  this.updateStatus("You lost!");
		}
	  } else {
		if (this.turn === "friendly") {
		  this.updateStatus("Your turn!");
		} else {
		  this.updateStatus("Enemy turn!");
		  let playButton = document.createElement("button");
		  playButton.textContent = "Play Enemy Turn";
		  playButton.addEventListener("click", this.clickEnemyTurn);
		  this.updateStatusButton(playButton);
		} 	
	  }
	} else {
	  if (!this.readyToStart()) {
		if (!this.validPosition) {
		  this.updateStatus("Invalid position!");
		} else {
		  this.updateStatus("Place the next ship:");
		}
		document.addEventListener("keydown", this.handleKeyDown);
	  } else {
		this.updateStatus("Press start to play!");
		let startButton = document.createElement("button");
		startButton.textContent = "Start";
		startButton.addEventListener("click", this.clickStart);
		this.updateStatusButton(startButton);
	  }
	}
  }

  drawBoard(board, player) {
	let boardDiv = document.createElement("div");
	boardDiv.classList.add("board");
	board.grid.forEach((rowCells, row) => {
	  rowCells.forEach((cell, column) => {
		const cellButton = document.createElement("button");
        cellButton.classList.add("cell");

		cellButton.dataset.row = row;
		cellButton.dataset.column = column;
        cellButton.textContent = cell;

		if (cell === "X") {
		  cellButton.classList.add("hit");
		} else if (cell === "0") {
		  cellButton.classList.add("miss");
		} else if (cell === "S" && player === "enemy") {
		  cellButton.textContent = "";
		}
		if (player === "enemy") {
		  cellButton.classList.add("enemy");
		}
		boardDiv.appendChild(cellButton);
	  });
	})
	if (player === "enemy" && this.started && this.turn === "friendly") {
	  boardDiv.addEventListener("click", this.clickHandlerBoard);
	}

	if (player === "friendly" && !this.started) {
	  boardDiv.addEventListener("mouseover", this.beforeStartOnHover);
	  boardDiv.addEventListener("mouseout", this.beforeStartOnHoverOut);
	  boardDiv.addEventListener("click", this.beforeStartOnClick);
	}
	
	return boardDiv;
  }

  clickHandlerBoard = (e) => {
	const cell = e.target.closest(".cell");
	if (!cell) return;
	const row = Number(cell.dataset.row);
	const column = Number(cell.dataset.column);

	this.updateStatus(`You attack ${row}, ${column}`);
	try {
	  let result = this.enemyPlayer.attack(row, column);
	  if (result) {
		this.updateStatus("Hit!");
	  } else {
		this.updateStatus("Miss!");
	  }
	  this.turn = "enemy";
      this.updateScreen(); 
	} catch (e) {
	  this.updateStatus("You cannot attack an already attack target!");
	}
  }

  clickStart = (e) => {
	this.started = true;
	this.updateScreen();
  }

  beforeStartOnHover = (e) => {
	const cell = e.target.closest(".cell");
	if (!cell) return;
	const row = Number(cell.dataset.row);
	const column = Number(cell.dataset.column);

	let validPosition = true;
	const board = cell.parentElement;
	
	if (this.readyToStart()) return;
	
	if (this.shipOrientation.value === "horizontal") {
	  for (let i = 0; i < this.shipsLeft.at(-1).length; i++) {
		const neighbour = board.querySelector(
		  `.cell[data-row="${row}"][data-column="${column + i}"]`
		);
		if (neighbour) {
		  neighbour.classList.add("selected");
		} else {
		  // Invalid position
		  validPosition = false;
		}
	  }
	}
	else if (this.shipOrientation.value === "vertical") {
	  for (let i = 0; i < this.shipsLeft.at(-1).length; i++) {
		const neighbour = board.querySelector(
		  `.cell[data-row="${row + i}"][data-column="${column}"]`
		);
		if (neighbour) {
		  neighbour.classList.add("selected");
		} else {
		  // Invalid position
		  validPosition = false;
		}
	  }
	}
	this.validPosition = validPosition;
	if (!this.validPosition) {
	  board.classList.add("invalid");
	} else {
	  this.selectedRow = row;
	  this.selectedColumn = column;
	}
  }

  beforeStartOnHoverOut = (e) => {
	const cell = e.target.closest(".cell");
	if (!cell) return;
	const board = cell.parentElement;
	board.querySelectorAll(".selected").forEach((c) => c.classList.remove("selected"));
	board.classList.remove("invalid");
  }

  handleKeyDown = (e) => {
	if (e.key === "r") {
	  this.shipOrientation.toggle();
	  this.updateScreen();
	}

	if (e.code === "Enter") {
	  let ship = this.shipsLeft.at(-1);
	  if (this.validPosition && this.friendlyPlayer.board.canBePlaced(ship, this.selectedRow, this.selectedColumn, this.shipOrientation)) {
		ship = this.shipsLeft.pop();
		this.friendlyPlayer.board.place(ship, this.selectedRow, this.selectedColumn, this.shipOrientation);
		this.updateScreen();
	  }
	}
  }

  // TODO: Implement
  beforeStartOnClick = (e) => {
	
  }

  clickEnemyTurn = (e) => {
	let [row, column] = this.enemyPlayer.generateMove(this.friendlyPlayer.board);
	this.updateStatus(`Enemy attacks ${row}, ${column}`);
	let result = this.friendlyPlayer.attack(row, column);
	if (result) {
	  this.updateStatus("Hit!");
	} else {
	  this.updateStatus("Miss!");
	}
	this.turn = "friendly";
	this.updateScreen();
  }

  restartGame = (e) => {
	this.started = false;
	this.friendlyPlayer.board.reset();
	this.shipsLeft = [...MANDATORY_SHIPS];
	
	this.enemyPlayer.board.reset();
	this.enemyPlayer.placeShips(MANDATORY_SHIPS);
	this.enemyPlayer.board.print();
	this.updateScreen();
  }

  updateStatus(string) {
	const status = document.querySelector("#status-message");
	status.textContent = string;
  }

  updateStatusButton(button) {
	const status = document.querySelector("#status-buttons");
	status.textContent = "";
	status.appendChild(button);
  }

  readyToStart() {
	return (this.shipsLeft.length > 0) ? false : true;
  }

  isGameOver() {
	return (this.hasFriendlyWon() || this.hasFriendlyLost());
  }

  hasFriendlyWon() {
	return (this.enemyPlayer.board.isGameOver());
  }

  hasFriendlyLost() {
	return (this.friendlyPlayer.board.isGameOver());
  }
  
}
