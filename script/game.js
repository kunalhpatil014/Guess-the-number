"use strict";

let score = 20;

let highestScore = 0;


let number = Math.trunc(Math.random()*20) +1;
console.log(number);


let check = document.querySelector('#check');

check.addEventListener('click', function(){
    let guess = parseInt(document.querySelector('#input').value);
    console.log(guess, number);
    
    
    if(guess === number){
        console.log("yes");
        let body = document.querySelector('body');
        body.style.backgroundColor= '#06b535';
        document.querySelector('.score').textContent = `Score = ${score}`;
        document.querySelector('.number').textContent = number;

        highestScore = Math.max(score, highestScore);
        document.querySelector('.highScore').textContent = `High Score: ${highestScore}`;
        document.querySelector('.message').textContent = 'Congrulations You Win';
        check.style.display = 'none';
    }
    else{
        score--;
        if(score >= 0){
        document.querySelector('.message').textContent = guess > number ? 'Too High':'Too Low';
        document.querySelector('.score').textContent = `Score = ${score}`;
        }
        else{
            document.querySelector('.message').textContent = 'You Lost';
            let body = document.querySelector('body');
            body.style.backgroundColor= '#de1c2c';   
        }
    }
});



let playAgain = document.querySelector('#playAgain');

playAgain.addEventListener('click', function(){
    check.style.display = 'block';
    score = 20;
    document.querySelector('.score').textContent = `Score = ${score}`;
    number = Math.trunc(Math.random()*20) +1;
    console.log(number);
    document.querySelector('.message').textContent = 'Start Guessing...';
    document.querySelector('.number').textContent = '?';
    body.style.backgroundColor= '#2b2929ef'; 


})