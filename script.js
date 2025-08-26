function Player(sign, playerName) {
    if(!new.target){
        throw Error("When creating a player use the 'new' keyword");
    }
    
    this.score = 0;
    this.sign = sign;
    this.playerName = playerName;
}


const board = (function(){
    const board = Array(9).fill('');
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

    const makeMove = (position) => {
        if(board[position] !== ''){
            return false;
        }

        board[position] = currentPlayerMoving ? player1.sign : player2.sign;
        currentPlayerMoving = !currentPlayerMoving;

        return true;
    }

    return {board, printBoard, makeMove};
     
})();

const gameState = (function(board){
    const isWon = () => {
        //Checks if horizontal win conditions have been met
        for(i=0;i<7;i+=3){
            if(board[i] === board[i+1] && board[i+1] === board[i+2] && board[i] !== ''){
                return true;
            }
        }

        //Checks if vertical win conditions have been met
        for(i=0;i<3;i++){
            if(board[i] === board[i+3] && board[i+3] === board[i+6] && board[i] !== ''){
                return true;
            }
        }

        //Checks if diagonal win conditions have been met
        if(board[0] === board[4] && board[4] === board[8] && board[0] !== ''){
            return true;
        }

        if(board[2] === board[4] && board[4] === board[6] && board[0] !== ''){
            return true;
        }

        return false;
    }

    const isDraw = ()=>{
        for(let i=0; i<9; i++){
            if(board[i] = ''){
                return false;
            }
        }
        return true;
    }

})(board.board);
