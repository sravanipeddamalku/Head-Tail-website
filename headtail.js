const score = {
    wins : 0,
    losses : 0,
}


function playGame(playerMove){
let result = '';
let randomMove = pickComputerMove();
if(playerMove === 'Head'){
    if(randomMove === 'Head'){
        result = 'You win';
    }else if(randomMove === 'Tail'){
        result = 'You lose'
    }
    }else if(playerMove === 'Tail'){
    if(randomMove === 'Head'){
        result = 'You lose';
    }else if(randomMove === 'Tail'){
        result = 'You win'
    }
    }
    if(result === 'You win'){
        score.wins += 1;
    }else if(result === 'You lose'){
        score.losses += 1;
    }
    alert(`You clicked ${playerMove}, random Move is ${randomMove}, ${result}
Wins: ${score.wins}, Losses: ${score.losses}`);
}

function pickComputerMove(){
    let randomMove = '';
    let randomNo = Math.random();
    if(randomNo > 0 && randomNo < 1/2){
        randomMove = 'Head'
    }else if(randomNo > 1/2 && randomNo < 1){
        randomMove ='Tail';
    } 
    return randomMove;
 }

