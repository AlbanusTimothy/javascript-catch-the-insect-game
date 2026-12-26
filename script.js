
const screens = document.querySelectorAll(".screen");
const chooseInsectButtons = document.querySelectorAll(".choose-insect-btn");

const startBtn = document.getElementById("start-btn");
const gameContainer = document.getElementById("game-container");
const gamePlayArea = document.getElementById("game-play-area");

const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const message = document.getElementById("message");

const gameOverScreen = document.getElementById("game-over-screen");
const finalScoreEl = document.getElementById("final-score");

const playAgainBtn = document.getElementById("play-again-btn");
const homeBtn = document.getElementById("home-btn");

let seconds = 60;
let score = 0;
let timerInterval;
let selectedInsect = {};
let gameRunning = false;

// Start button
startBtn.addEventListener("click", () => {
    screens[0].classList.add("up");
});

// Select insect
chooseInsectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const img = btn.querySelector("img");

        selectedInsect = {
            src: img.src,
            alt: img.alt
        };

        screens[1].classList.add("up");

        startGame();
    });
});

// Start game
function startGame() {
    score = 0;
    seconds = 60;
    gameRunning = true;

    scoreEl.textContent = score;
    timeEl.textContent = "01:00";

    message.classList.remove("visible");
    gamePlayArea.querySelectorAll(".insect").forEach((insect) => {
        insect.remove();
    });

    createInsect();

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (!gameRunning) return;

        seconds--;
        updateTime();

        if (seconds <= 0) {
            endGame();
        }
    }, 1000);
}

// Update timer
function updateTime() {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(remainingSeconds).padStart(2, "0");

    timeEl.textContent = `${formattedMinutes}:${formattedSeconds}`;
}

// Create insect
function createInsect() {
    if (!gameRunning) return;

    const insect = document.createElement("div");
    insect.classList.add("insect");

    const { x, y } = getRandomLocation();

    insect.style.left = `${x}px`;
    insect.style.top = `${y}px`;

    const img = document.createElement("img");

    img.src = selectedInsect.src;
    img.alt = selectedInsect.alt;
    img.draggable = false;

    img.style.transform = `rotate(${Math.random() * 360}deg)`;

    insect.appendChild(img);

    insect.addEventListener("click", catchInsect);

    gamePlayArea.appendChild(insect);
}

// Generate random insect position
function getRandomLocation() {
    const areaWidth = gamePlayArea.clientWidth;
    const areaHeight = gamePlayArea.clientHeight;

    const insectSize = window.innerWidth <= 700 ? 75 : 100;

    const maxX = Math.max(0, areaWidth - insectSize);
    const maxY = Math.max(0, areaHeight - insectSize);

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    return { x, y };
}

// Catch insect
function catchInsect() {
    if (!gameRunning || this.classList.contains("caught")) return;

    this.classList.add("caught");

    increaseScore();

    setTimeout(() => {
        this.remove();
    }, 500);

    addInsects();
}

// Add more insects
function addInsects() {
    if (!gameRunning) return;

    const numberOfInsects = score >= 20 ? 4 : 2;

    for (let i = 0; i < numberOfInsects; i++) {
        setTimeout(() => {
            createInsect();
        }, 300 + i * 250);
    }
}

// Increase score
function increaseScore() {
    score++;

    scoreEl.textContent = score;

    if (score >= 20) {
        message.classList.add("visible");
    }
}

// End game
function endGame() {
    gameRunning = false;

    clearInterval(timerInterval);

    gamePlayArea.querySelectorAll(".insect").forEach((insect) => {
        insect.remove();
    });

    finalScoreEl.textContent = score;

    gameOverScreen.classList.add("active");
}

// Play again
playAgainBtn.addEventListener("click", () => {
    gameOverScreen.classList.remove("active");

    startGame();
});

// Return home
homeBtn.addEventListener("click", () => {
    gameOverScreen.classList.remove("active");

    screens[0].classList.remove("up");
    screens[1].classList.remove("up");

    clearInterval(timerInterval);

    gameRunning = false;
    score = 0;
    seconds = 60;

    scoreEl.textContent = score;
    timeEl.textContent = "01:00";

    message.classList.remove("visible");

    gamePlayArea.querySelectorAll(".insect").forEach((insect) => {
        insect.remove();
    });
});
