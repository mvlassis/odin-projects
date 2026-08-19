export class Ship {
  constructor(length) {
	this.length = length;
	this.damage = 0;
  }

  clone() {
	return new Ship(this.length);
  }

  hit() {
	if (this.damage < this.length) {
	  this.damage += 1;
	}
  }

  isSunk() {
	if (this.damage >= this.length) {
	  return true;
	}
	return false;
  }
}
