const GameWithLives = require("./GameWithLives");
const CoopPlayerManager = require("./CoopPlayerManager");

class CoopGame {
    constructor(difficult, lobbyCode) {
        this.difficulty = difficult;
        this.game = new GameWithLives(difficult);
        this.lobbyCode = lobbyCode;
        this.coopPlayerManager = new CoopPlayerManager(lobbyCode);
    }

    getDifficulty() {
        return this.difficulty;
    }

    getLives() {
        return this.game.lives;
    }

    getSudoku() {
        return this.game.sudoku.puzzle;
    }

    insertNumberWithoutCheck(row, col, num) {
        return this.game.insertNumberWithoutCheck(row, col, num);
    }

    insertNumber(row, col, num) {
        return this.game.insertNumber(row, col, num);
    }

    removePlayer(username) {
        this.coopPlayerManager.removePlayer(username);
    }

    getPlayers() {
        return this.coopPlayerManager.getPlayers();
    }
}

module.exports = CoopGame;