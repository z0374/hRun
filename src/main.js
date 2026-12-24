import { createGame } from "./core/createGame.js";
import { setupOrientation } from "./core/setupOrientation.js";
import { setupUI } from "./core/setupUI.js";

const game = createGame(document.querySelector("#game"));
setupUI(game);
setupOrientation(document.querySelector("#stage-shell"));
game.drawMenu();