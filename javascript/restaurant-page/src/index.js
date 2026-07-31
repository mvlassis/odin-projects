import "./styles.css"
import { display as display_home } from "./home.js"
import { display as display_menu } from "./menu.js"
import { display as display_about } from "./about.js"

function clearContent() {
	let content = document.querySelector("#content");
	content.textContent = "";
}

let buttons = document.querySelectorAll("button");
buttons.forEach(button => {
	button.addEventListener("click", () => {
		clearContent();
		switch (button.textContent) {
		case "Home":
			display_home();
			break;
		case "Menu":
			display_menu();
			break;
		case "About":
			display_about();
			break;
		}

	});
});

