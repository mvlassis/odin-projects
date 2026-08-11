export function display() {
	const template = document.querySelector("#content");
	let header = document.createElement("h1");
	header.textContent = "The about page!";
	let par = document.createElement("p");
	par.textContent = "This about page is really cool.";

	template.appendChild(header);
	template.appendChild(par);
}
