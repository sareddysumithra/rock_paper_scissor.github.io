let userScore = 0;
let computerScore = 0;
let drawScore = 0;

const MAX_WINS = 5;
let matchOver = false;

/* 🔊 WIN SOUND (NO MP3 REQUIRED) */
function playWinSound() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.value = 800;
    gain.gain.value = 0.25;

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.3);
}

/* 🎉 CONFETTI */
function showConfetti() {
    for (let i = 0; i < 30; i++) {
        const c = document.createElement("div");
        c.className = "confetti";
        c.style.left = Math.random() * window.innerWidth + "px";
        c.style.backgroundColor =
            ["green", "yellow", "orange"][Math.floor(Math.random() * 3)];
        document.body.appendChild(c);

        setTimeout(() => c.remove(), 2000);
    }
}

/* 🎮 GAME LOGIC */
function play(userChoice) {
    if (matchOver) return;

    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("user").innerText =
        "You chose: " + userChoice;
    document.getElementById("computer").innerText =
        "Computer chose: " + computerChoice;

    const result = document.getElementById("result");
    result.className = "";

    if (userChoice === computerChoice) {
        drawScore++;
        result.innerText = "DRAW";
        result.classList.add("draw");
    }
    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        userScore++;
        result.innerHTML = `<i class="fa-solid fa-star star"></i> YOU WIN`;
        result.classList.add("win");
        playWinSound();
        showConfetti();
    }
    else {
        computerScore++;
        result.innerText = "COMPUTER WINS";
        result.classList.add("lose");
    }

    document.getElementById("userScore").innerText = userScore;
    document.getElementById("computerScore").innerText = computerScore;
    document.getElementById("drawScore").innerText = drawScore;

    /* 📈 WIN RATE */
    const totalGames = userScore + computerScore + drawScore;
    let winRate = 0;
    if (totalGames > 0) {
        winRate = Math.round((userScore / totalGames) * 100);
    }
    document.getElementById("winRate").innerText = winRate + "%";

    /* 🏆 MATCH WINNER */
    if (userScore === MAX_WINS) {
        result.innerText = "YOU WON THE MATCH";
        matchOver = true;
        disableButtons();
    }
    else if (computerScore === MAX_WINS) {
        result.innerText = "COMPUTER WON THE MATCH";
        matchOver = true;
        disableButtons();
    }
}

/* 🔒 DISABLE BUTTONS */
function disableButtons() {
    document.querySelectorAll(".buttons button")
        .forEach(btn => btn.disabled = true);
}

/* 🔄 RESET */
function resetGame() {
    userScore = 0;
    computerScore = 0;
    drawScore = 0;
    matchOver = false;

    document.getElementById("userScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;
    document.getElementById("drawScore").innerText = 0;
    document.getElementById("winRate").innerText = "0%";

    document.getElementById("user").innerText = "";
    document.getElementById("computer").innerText = "";
    document.getElementById("result").innerText = "";
    document.getElementById("result").className = "";

    document.querySelectorAll(".buttons button")
        .forEach(btn => btn.disabled = false);
}

/* ⌨️ KEYBOARD PLAY */
document.addEventListener("keydown", e => {
    if (e.key === "r" || e.key === "R") play("rock");
    if (e.key === "p" || e.key === "P") play("paper");
    if (e.key === "s" || e.key === "S") play("scissors");
});
