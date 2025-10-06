const state = {
    view: {
        squares: document.querySelectorAll(".square"),
        enemy: document.querySelector(".enemy"),
        timeLeft: document.querySelector("#time-left"),
        score: document.querySelector("#score"),
        lifeCount: document.querySelector("#life-count"),
    },
    values: {

        gameVelocity: 1000,
        hitPosition: 0,
        result: 0,
        currentTime: 10,
        lives: 3,

    },
    actions: {
        timerid: setInterval(randomSquare, 1000),
        countdownTimerid: setInterval(countdown, 1000),
    },

};

function gameOver() {
    // Para todos os timers (tempo e movimento do inimigo)
    clearInterval(state.actions.countdownTimerid);
    clearInterval(state.values.timerid);
    
    // Remove o inimigo da tela para limpar o jogo
    state.view.squares.forEach((square) => {
        square.classList.remove("enemy");
    });
    
    alert("GAME OVER! Sua pontuação final foi: " + state.values.result);
}



function loseLife() {
    state.values.lives--; 
    state.view.lifeCount.textContent = "X" + state.values.lives;

    
    if (state.values.lives <= 0) {
        gameOver();
    }
}

function countdown() {
    if (state.values.currentTime <= 0) {
        // Simplesmente chama a função central de Game Over
        gameOver(); 
    } else {
        state.values.currentTime--;
        state.view.timeLeft.textContent = state.values.currentTime;
    }
}

function playSound() {
    let audio = new Audio ("./src/styles/audios/hit.m4a");
    audio.volume = 0.2;
    audio.play();
}

function randomSquare() {
    state.view.squares.forEach((square) => {
        square.classList.remove("enemy");
    });
    let randomNumber = Math.floor(Math.random() * 9);
    let randomSquare = state.view.squares[randomNumber];
    randomSquare.classList.add("enemy");
    state.values.hitPosition = randomSquare.id;
}
function moveEnemy() {
    state.values.timerid = setInterval(randomSquare, state.values.gameVelocity);

}
function addListenerHitBox() {
    state.view.squares.forEach((square) => {
        square.addEventListener("mousedown", () => {
            if (square.id == state.values.hitPosition) {
                // ACERTOU O RALPH
                state.values.result++;
                state.view.score.textContent = state.values.result;
                state.values.hitPosition = null; // Impede duplo clique no mesmo Ralph
                playSound();
            } else {
                // ERROU! CLICOU EM UM QUADRADO VAZIO
                loseLife(); // NOVO AQUI
            }
        });
    });
}

function initialize() {
    moveEnemy();
    addListenerHitBox();

}
initialize();
