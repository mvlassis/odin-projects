class ShipInfo {
  constructor(ship, row, column, orientation) {
	Object.assign(this, {ship, row, column, orientation });
  }
}

export class Gameboard {
  constructor(width, height) {
	// Idiomatic way to create array in JavaScript
	this.width = width;
	this.height = height;
	this.grid = Array.from({ length: height }, () => new Array(width).fill(""));
	this.ships = new Array();
  }

  place(ship, row, column, orientation) {
	if (this.canBePlaced(ship, row, column, orientation)) {
	  let shipInfo = new ShipInfo(ship.clone(), row, column, orientation);
	  this.ships.push(shipInfo);
	  // Add the information on the grid
	  for (let i = 0; i < ship.length; i++) {
		if (orientation.value === "horizontal") {
		  this.grid[row][column+i] = "S";
		} else {
		  this.grid[row+i][column] = "S";
		}
	  }
	} else {
	  throw new Error("Ship cannot be placed due to clashing.")
	}
  }

  canBePlaced(ship, row, column, orientation) {
	let shipInfo = new ShipInfo(ship, row, column, orientation);
	let outOfBounds = this.isOutOfBounds(shipInfo);
	let clash = this.ships.some(placedShip => shipsClash(shipInfo, placedShip));
	return !outOfBounds && !clash;
  }

  attack(row, column) {
	if (!this.canHit(row, column)) {
	  throw new Error("Cannot attack an already attacked target");
	}
	
	const hitShip = this.ships.find(placedShip => shotHits(placedShip, row, column));
	if (hitShip) {
      this.grid[row][column] = "X";
	  hitShip.ship.hit();
      return true;
	}
	this.grid[row][column] = "O";
	return false;
  }

  canHit(row, column) {
	if (this.grid[row][column] === "X" || this.grid[row][column] === "O") {
	  return false;
	}
	return true;
  }

  isOutOfBounds(shipInfo) {
	if (shipInfo.row < 0 || shipInfo.column < 0) {
	  return true;
	}
	if (shipInfo.orientation.value === "horizontal") {
	  return shipInfo.column + shipInfo.ship.length > this.width;
	} else if (shipInfo.orientation.value === "vertical") {
	  return shipInfo.row + shipInfo.ship.length > this.height;
	}
  }

  isGameOver() {
	return this.ships.every(shipInfo => shipInfo.ship.isSunk());
  }

  reset() {
	this.ships = new Array();
	this.grid = Array.from({ length: this.height }, () => new Array(this.width).fill(""));
  }

  print() {
	console.table(this.grid);
  }

  
}

function shotHits(shipInfo, row, column) {
  if (shipInfo.orientation.value === "horizontal") {
	if (shipInfo.row === row) {
	  if (shipInfo.column <= column && column < shipInfo.column + shipInfo.ship.length) {
		return true;
	  }
	  else {
		return false;
	  }
	} else {
	  return false;
	}
  } else if (shipInfo.orientation.value === "vertical") {
	if (shipInfo.column === column) {
	  if (shipInfo.row <= row && row < shipInfo.row + shipInfo.ship.length) {
		return true;
	  }
	  else {
		return false;
	  }
	} else {
	  return false;
	}
  }
}


function shipsClash(shipA, shipB) {
  if (shipA.orientation.value === "horizontal" && shipB.orientation.value === "horizontal") {
	if (shipA.row === shipB.row) {
	  let leftest = shipA.column <= shipB.column ? shipA : shipB;
	  let rightest = (leftest == shipA) ? shipB : shipA;
	  if (leftest.column + leftest.ship.length < rightest.column) {
		return false;
	  } else {
		return true;
	  }
	} else {
	  return false;
	}
  }
  else if (shipA.orientation.value === "vertical" && shipB.orientation.value === "vertical") {
	if (shipA.column === shipB.column) {
	  let topest = shipA.row <= shipB.row ? shipA : shipB;
	  let bottomest = topest == shipA ? shipB : shipA;
	  if (topest.row + topest.ship.length < bottomest.row) {
		return false;
	  } else {
		return true;
	  }
	} else {
	  return false;
	}
  }
  else {
	// First determine the horizontal and the vertical ship
	let horizontalShip = shipA.orientation.value === "horizontal" ? shipA : shipB;
	let verticalShip = horizontalShip == shipA ? shipB : shipA;
	let horizontalOverlap = false;
	let verticalOverlap = false;

	// Then check for overlap in both dimensions
	if (verticalShip.column > horizontalShip.column && verticalShip.column <= horizontalShip.column + horizontalShip.ship.length) {
	  horizontalOverlap = true;
	}
	if (horizontalShip.row > verticalShip.row && horizontalShip.row <= verticalShip.row + verticalShip.ship.length) {
	  verticalOverlap = true;
	}
	if (horizontalOverlap && verticalOverlap) {
	  return true;
	}
	return false;
	
  }  
}
