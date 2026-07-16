const myLibrary = [];

function Book(name, author) {
	this.name = name;
	this.author = author;
	this.id = crypto.randomUUID();
}

function addBookToLibrary(name, author) {
	let book = new Book(name, author);
	console.log(book);
	myLibrary.push(book);
}


function displayBooks() {
	const container = document.querySelector("#container");
	// Empty array before refreshing
	container.replaceChildren();
	myLibrary.forEach((book) => {
		console.log(book);
		const content = document.createElement("div");
		content.classList.add("book");
		content.textContent = book.name;
		const button = document.createElement("button");
		button.textContent = "Remove book";
		button.addEventListener("click", () => {
			const deleteIndex = myLibrary.findIndex(eachbook => eachbook.id === book.id);
			console.log(`Found at index ${deleteIndex}`);
			if (deleteIndex !== -1) {
				myLibrary.splice(deleteIndex, 1); // Removes 1 item at the deleteIndex
			}
			content.remove();
		});
		content.appendChild(button);
		container.appendChild(content);		
	}
)};

const submitButton = document.querySelector("#submit-button");
submitButton.addEventListener("click", () => {
	addBookToLibrary(event.target.form.elements.book_name.value, event.target.form.elements.author.value);
	displayBooks();
	const dialog = document.querySelector("#book-dialog");
	dialog.close();
	event.preventDefault();
});

addBookToLibrary("HGTTG", "Douglas Adams");
addBookToLibrary("TRATEOTU", "Douglas Adams");

displayBooks();
