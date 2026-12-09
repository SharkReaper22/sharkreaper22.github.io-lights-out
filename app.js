const board = document.getElementById('board');

const winModal = document.getElementById('winModal');
const finalMoves = document.getElementById('finalMoves');
const finalTime = document.getElementById('finalTime');

const hintModal = document.getElementById('hintModal');
const hintButton = document.getElementById('hintButton');
const closeHint = document.getElementById('closeHint');

const switchSound = new Audio('audio/switch-1.mp3');
const winSound = new Audio('audio/bell-ring.mp3');

let moves = 0;

const movesDisplay = document.getElementById('moves');

let boardState = [];

let time = 0;
let timer = null;

const timeDisplay = document.getElementById('time');

// Game Constants
const GRID_SIZE = 5;

function createBoard() {
    // Create a solved board (all zeros)
    let board = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0));

    // Simulate a number of random presses to create the puzzle
    const presses = Math.floor(Math.random() * 10) + 5; // 5 to 14 presses

    for (let i = 0; i < presses; i++) {
        const randomRow = Math.floor(Math.random() * GRID_SIZE);
        const randomCol = Math.floor(Math.random() * GRID_SIZE);

        // Use a temporary board for toggling
        const tempBoardState = board.map(row => [...row]);
        boardState = tempBoardState;

        toggleLights(randomRow, randomCol);
        board = boardState;
    }

    boardState = board;
}

function startGame() {

    winModal.style.display = 'none';

    moves = 0;
    movesDisplay.textContent = `Moves: ${moves}`;

    time = 0;
    timeDisplay.textContent = `Time: ${time}`;

    createBoard();
    renderBoard();

    startTimer();
}

function startTimer() {
    stopTimer();

    timer = setInterval(() => {
        time++;
        timeDisplay.textContent = `Time: ${time}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
}

// Toggles a cell and its neighbors in the state array
function toggleLights(row, col) {
    const deltas = [[0, 0], [0, 1], [0, -1], [1, 0], [-1, 0]];

    deltas.forEach(([dr, dc]) => {
        const newRow = row + dr;
        const newCol = col + dc;

        if (newRow >= 0 && newRow < GRID_SIZE && newCol >= 0 && newCol < GRID_SIZE) {
            boardState[newRow][newCol] = 1 - boardState[newRow][newCol];
        }
    });
}

function handleCellClick(event) {
    const row = parseInt(event.target.dataset.row);
    const col = parseInt(event.target.dataset.col);

    moves++;
    movesDisplay.textContent = `Moves: ${moves}`;

    const switchSound = new Audio('audio/switch-1.mp3');
const winSound = new Audio('audio/bell-ring.mp3');

    toggleLights(row, col);
    renderBoard();
    checkWinCondition();
}

function checkWinCondition() {
    const isWin = boardState.every(row => row.every(cell => cell === 0));

    if (isWin) {
        stopTimer();

        winSound.play();

        finalMoves.textContent = moves;
        finalTime.textContent = time;

        winModal.style.display = 'flex';
    }
}

function renderBoard() {
    board.innerHTML = '';

    for (let row = 0; row < boardState.length; row++) {
        for (let col = 0; col < boardState[row].length; col++) {

            let state = boardState[row][col];

            // Create the cell
            const cell = document.createElement('div');

            // Add the cell class
            cell.classList.add('cell');

            // Set the light state
            if (state === 1) {
                cell.classList.add('light-on');
            } else {
                cell.classList.add('light-off');
            }

            // Store row and column
            cell.dataset.row = row;
            cell.dataset.col = col;

            // Set the emoji
            if (state === 1) {
                cell.textContent = '💡';
            } else {
                cell.textContent = '';
            }

            cell.addEventListener('click', handleCellClick);
            board.appendChild(cell);
        }
    }
}

document.getElementById('restartButton').addEventListener('click', startGame);
document.getElementById('playAgain').addEventListener('click', startGame);

hintButton.addEventListener('click', () => {
    hintModal.classList.add('show');
});

closeHint.addEventListener('click', () => {
    hintModal.classList.remove('show');
});

startGame();
