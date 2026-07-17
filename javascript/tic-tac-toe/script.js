// IIFE -> Immediately Invoked Function Expression
const gameBoard = (() => {
	let board = new Array(9).fill("");
	const symbols = new Array("X", "O");
	let winner = undefined;
	let turnSymbol = "X"

	const checkWinnerForSymbol = (symbol) => {
		let win = false;
		// Check for horizontal win
		for (let i = 0; i < 3; i++) {
			if (board[i * 3] === symbol && board[i * 3 + 1] === symbol && board[i * 3 + 2] === symbol) {
				win = true;
			}
		}
		// Check for vertical win
		for (let j = 0; j < 3; j++) {
			if (board[0 * 3 + j] === symbol && board[1 * 3 + j] === symbol && board[2 * 3 + j] === symbol) {
				win = true;
			}
		}

		// Check for diagonal wins
		if (board[0] === symbol && board[4] === symbol && board[8] === symbol ||
			board[2] === symbol && board[4] === symbol && board[6] === symbol) {
			win = true;
		}
		return win;
	}
	
	const checkWinner = () => {
		for (const symbol of symbols) {
			if (checkWinnerForSymbol(symbol)) {
				return [true, symbol];
			}
		};
		return [false, ""];
	} 

	const playRound = (index) => {
		if (winner) {
			alert(`Player with ${winner} has already won!`);
		}
		if (board[index] !== "") {
			// Illegal move -> Show toast and return
			alert("You cannot play on an already filled square.");
			return;
		}
		board[index] = turnSymbol;
		if (turnSymbol === "X") {
			turnSymbol = "O";
		} else if (turnSymbol === "O") {
			turnSymbol = "X";
		}
	}

	const playWinner = () => {
		let condition = checkWinner();
		if (condition[0]) {
			// Someone won!
			winner = condition[1];
			setTimeout(() => alert(`Congratulations! Player with ${winner} won!`), 0);
		}	
	}
	
	return { board, checkWinner, playRound, playWinner }
})();

const displayController = (() => {

	const buildBoard = () => {
		const main = document.querySelector("#main");
		main.textContent = "";
		gameBoard.board.forEach((square, index) => {
			let child = document.createElement("div");
			child.classList.add("square")
			child.textContent = square;
			main.appendChild(child);
			child.addEventListener("click", () => {
				gameBoard.playRound(index);
				updateBoard();
				gameBoard.playWinner();
			});
		});
	}

	const updateBoard = () => {
		const main = document.querySelector("#main");
		let children = main.children;
		gameBoard.board.forEach((square, index) => {
			let child = children[index];
			child.textContent = square;
		});
	}

	return { buildBoard }
})();

displayController.buildBoard();
