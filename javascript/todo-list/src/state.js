class TodoItem {
	constructor(title, description, dueDate, priority) {
		this.title = title;
		this.description = description;
		this.dueDate = dueDate;
		this.priority = priority;
	}
}

class Project {
	constructor(name) {
		this.list = new Array();
		this.name = name;
	}

	addItem(item) {
		this.list.push(item);
	}

	removeItem(item) {
		// From ECMAScript 6 onwards (JavaScript 2015)
		this.list = this.list.filter(listItem => listItem.title !== item.title);
	}
}

export class State {
	constructor() {
		this.projects = new Array();
		this.addProject("My Project");
		this.currentIndex = 0;
	}

	addProject(name) {
		this.projects.push(new Project(name));
	}

	selectProject(name) {
		this.currentIndex = this.projects.findIndex(project => project.name == name);
		console.log(this.currentIndex);
	}

	getProject() {
		return this.projects[this.currentIndex];
	}

	addItem(name) {
		let item = new TodoItem(name, "Sample desc", "Duedate", "Priority");
		this.getProject().addItem(item);
	}

	removeProject() {
		
	}
}
