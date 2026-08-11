import {State} from "./state.js";

export class ScreenController {

	constructor() {
		this.state = new State();
	}

	handleNewProject = () => {
		this.state.addProject("Helloo");
		this.updateScreen();
	}

	handleNewItem = () => {
		this.state.addItem("New Item");
		this.updateScreen();
	}

	changeCurrentProject = (event) => {
		console.log(event.currentTarget.name);
		this.state.selectProject(event.currentTarget.name);
	}

	updateScreen() {
		const sidebar = document.querySelector("#sidebar");
		sidebar.textContent = "";

		
		const projectsDiv = document.createElement("div");
		projectsDiv.id = "projects";
		this.state.projects.forEach((project) => {
			let projectButton = document.createElement("button");
			projectButton.textContent = project.name;
			projectButton.name = project.name;
			projectButton.addEventListener("click", this.changeCurrentProject);
			projectsDiv.appendChild(projectButton);
		});
		sidebar.appendChild(projectsDiv);

		// New project button
		const newProjectButton = document.createElement("button");
		newProjectButton.textContent = "New Project";
		newProjectButton.addEventListener("click", this.handleNewProject);
		sidebar.appendChild(newProjectButton);

		// Current project pane
		const currentProjectDiv = document.querySelector("#current-project");
		currentProjectDiv.textContent = "";
		this.state.getProject().list.forEach((item) => {
			let itemDiv = document.createElement("div");
			itemDiv.textContent = item.title;
			currentProjectDiv.appendChild(itemDiv);
		})
		const newItemButton = document.createElement("button");
		newItemButton.textContent = "New Item";
		newItemButton.addEventListener("click", this.handleNewItem);
		currentProjectDiv.appendChild(newItemButton);
	}
}
