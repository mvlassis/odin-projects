export class Orientation {
  constructor(orientation) {
	if (orientation !== "horizontal" && orientation !== "vertical") {
	  throw new Error("Orientation must either be `horizontal` or `vertical`");
	}
	Object.assign(this, {orientation});
  }

  toggle() {
	this.orientation = (this.orientation === "horizontal") ? "vertical" : "horizontal";
  }

  get value() {
	return this.orientation;
  }
}
