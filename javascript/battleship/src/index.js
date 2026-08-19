import "./style.css";
import { ScreenController, MANDATORY_SHIPS } from "./screencontroller.js";
import { Player } from "./player.js";

let playerA = new Player(10, 10, "human");
let playerB = new Player(10, 10, "computer");
playerB.placeShips(MANDATORY_SHIPS);
playerB.board.print();
let screenController = new ScreenController(playerA, playerB);
screenController.updateScreen();
