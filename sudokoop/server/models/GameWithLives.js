const Game = require("./Game");

class GameWithLives extends Game {

    constructor(difficult) {
        super(difficult);
        this.lives = 3;
    }


    // Metodo per inserire un numero in una cella
    insertNumber(row, col, num) {
        const result = super.insertNumber(row, col, num);
        if (result.message === 'Sbagliato! Riprova.') {
            this.lives--;
            if (this.lives === 0) {
                this.gameOver = true;
                result.solution =  this.sudoku.solution;
                result.message = 'Hai perso! Vite terminate.'; // Gioco terminato
            }
        }
        result.gameOver = this.gameOver;
        result.lives = this.lives;
        return result;
    }
}

module.exports = GameWithLives;