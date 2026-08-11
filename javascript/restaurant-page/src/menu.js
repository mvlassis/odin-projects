export function display() {
	const template = document.querySelector("#content");
	let header = document.createElement("h1");
	header.textContent = "The menu!";
	let par = document.createElement("p");
	par.textContent = "Details on the menu";

	template.appendChild(header);
	template.appendChild(par);
}
