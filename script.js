function Player(sign, playerName) {
    if(!new.target){
        throw Error("When creating a player use the 'new' keyword");
    }
    
    this.score = 0;
    this.sign = sign;
    this.playerName = playerName;
}

const display = (function (doc){
    const cells = document.querySelectorAll(`.game-board td button[data-position]`);
    const scoreBoard = document.querySelector('.scoreboard');
    const modal = document.querySelector('dialog');
    
    const displayMove = (position, sign) => {
        const specificCell = document.querySelector(`.game-board td button[data-position="${position}"]`);
        specificCell.innerHTML = `
            <span class="sign">${sign}</span>
        `;
    }

    const gameEnd = (message, player1Score, player2Score) => {
        disableCellButtons();
        updateScoreBoard(player1Score, player2Score);

        modal.querySelector('h1').innerHTML = `
            ${message}
        `;
        modal.showModal();
    }

    const gameStart = () => {
        removeHighlightFromCells();
        clearCells();
        enableCellButtons();
        modal.close();
    }

    const highlightCells = (cellsPositionsArray) => {
        cells.forEach(cell => {
            const position = Number(cell.dataset.position);
            console.log(cellsPositionsArray.includes(position));
            if(!cellsPositionsArray.includes(position)) return;

            console.log(cell);

            cell.classList.add('highlight');
        });
    }

    const clearCells = () => cells.forEach(cell => cell.innerHTML = '');

    const enableCellButtons = () => cells.forEach(cell => cell.disabled = false);
    const disableCellButtons = () => cells.forEach(cell => cell.disabled = true);

    const removeHighlightFromCells = () => {
        cells.forEach(cell => {
            cell.classList.remove('highlight');
        });
    }

    const updateScoreBoard = (player1Score, player2Score) => {
        scoreBoard.innerHTML = `
            <div>Player1: ${player1Score}</div>
            <div>Player2: ${player2Score}</div>
        `;
    }

    return {displayMove, highlightCells, removeHighlightFromCells, updateScoreBoard, gameEnd, gameStart};

})(document);

const gameBoard = (function(toDOM){
    let board = Array(9).fill('');
    const player1 = new Player('X', 'Playe1');
    const player2 = new Player('O', 'Playe2');
    //If its true then it's player1, false is player2
    let currentPlayerMoving = true; 

    const printBoard = () => {
        for(let i=0;i<9;i+=3){
            const sign1 = board[i] === '' ? '-' : board[i];
            const sign2 = board[i+1] === '' ? '-' : board[i+1];
            const sign3 = board[i+2] === '' ? '-' : board[i+2];
            console.log(`${sign1} ${sign2} ${sign3}`)
        }
    }

    const makeMove = (e) => {
        const position = Number(e.target.dataset.position);
        
        if(board[position] !== ''){
            return false;
        }

        const sign = currentPlayerMoving ? player1.sign : player2.sign;
        board[position] = sign;

        toDOM.displayMove(position, sign);

        //check for wind or draw conditions
        const wonArray = isWon();
        if(Array.isArray(wonArray)){
            const wonPlayer = currentPlayerMoving ? player1 : player2;
            wonPlayer.score+=1;

            toDOM.highlightCells(wonArray);
            toDOM.gameEnd(`${wonPlayer.playerName} has won!`, player1.score, player2.score);


        } else if(isDraw()){
            toDOM.gameEnd('Draw!', player1.score, player2.score);
        }

        currentPlayerMoving = !currentPlayerMoving;

        return true;
    }

    const isWon = () => {
        //Checks if horizontal win conditions have been met
        for(i=0;i<7;i+=3){
            if(board[i] === board[i+1] && board[i+1] === board[i+2] && board[i] !== ''){
                return [i, i+1, i+2];
            }
        }

        //Checks if vertical win conditions have been met
        for(i=0;i<3;i++){
            if(board[i] === board[i+3] && board[i+3] === board[i+6] && board[i] !== ''){
                return [i, i+3, i+6];
            }
        }

        //Checks if diagonal win conditions have been met
        if(board[0] === board[4] && board[4] === board[8] && board[0] !== ''){
            return [0, 4, 8];
        }

        if(board[2] === board[4] && board[4] === board[6] && board[2] !== ''){
            return [2, 4, 6];
        }

        return false;
    }

    const isDraw = ()=>{
        for(let i=0; i<9; i++){
            if(board[i] === ''){
                return false;
            }
        }
        return true;
    }

    const playAgain = () =>{
        board = Array(9).fill('');
        currentPlayerMoving = true;
        toDOM.gameStart();
    }

    const restartScoreboard = () => {
        player1.score = 0;
        player2.score = 0;

        toDOM.updateScoreBoard(player1.score, player2.score)
        playAgain();
    }

    return {board, currentPlayerMoving, printBoard, makeMove, playAgain, restartScoreboard};
     
})(display);

  
const boardCells = document.querySelectorAll('.game-board td button');
const playAgainButtons = document.querySelectorAll('.play-again');
const restartScoreBoardButtons = document.querySelectorAll('.restart-scoreboard');
const modal = document.querySelector('dialog');
const closeModal = document.querySelector('.close');

boardCells.forEach(cellButton => cellButton.addEventListener('click', gameBoard.makeMove));
playAgainButtons.forEach(button => button.addEventListener('click', gameBoard.playAgain));
restartScoreBoardButtons.forEach(button => button.addEventListener('click', gameBoard.restartScoreboard));
closeModal.addEventListener('click', () => modal.close());