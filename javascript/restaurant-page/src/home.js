export function display() {
	const template = document.querySelector("#content");
	let header = document.createElement("h1");
	header.textContent = "Very good restaurant!";
	let par = document.createElement("p");
	par.textContent = "Paragraph about the restaurant";

	template.appendChild(header);
	template.appendChild(par);
}
