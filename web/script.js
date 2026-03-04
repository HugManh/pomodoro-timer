const MODES = {
    pomodoro: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
};

let currentMode = 'pomodoro';
let timeLeft = MODES[currentMode];
let totalTime = MODES[currentMode];
let timerInterval = null;
let isRunning = false;

// DOM Elements
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const startPauseBtn = document.getElementById('start-pause-btn');
const resetBtn = document.getElementById('reset-btn');
const modeButtons = document.querySelectorAll('.mode-btn');
const body = document.body;
const progressBar = document.getElementById('progress-bar');
const colon = document.querySelector('.colon');
const headerTitle = document.querySelector('header h1');

const TITLE_MAPPING = {
    pomodoro: 'Focus',
    shortBreak: 'Short Break',
    longBreak: 'Long Break'
};

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    minutesDisplay.textContent = minutes.toString().padStart(2, '0');
    secondsDisplay.textContent = seconds.toString().padStart(2, '0');

    // Update Document Title
    const titleStatus = currentMode === 'pomodoro' ? 'Focus' : 'Break';
    document.title = `${minutesDisplay.textContent}:${secondsDisplay.textContent} - ${titleStatus}`;

    // Update Progress Bar
    const progress = ((totalTime - timeLeft) / totalTime) * 100;
    progressBar.style.width = `${progress}%`;
}

function switchMode(mode) {
    if (currentMode === mode) return;

    currentMode = mode;
    timeLeft = MODES[currentMode];
    totalTime = MODES[currentMode];

    // Update UI
    modeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    headerTitle.textContent = TITLE_MAPPING[mode];

    // Update Body Class for themes
    body.className = '';
    if (mode !== 'pomodoro') {
        body.classList.add(`mode-${mode}`);
    }

    // Reset Timer State
    pauseTimer();
    updateDisplay();
}

function startTimer() {
    if (isRunning) return;
    if (timeLeft <= 0) return; // Prevent starting if finished

    isRunning = true;
    startPauseBtn.textContent = 'Pause';
    colon.style.animationPlayState = 'running';

    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            isRunning = false;
            startPauseBtn.textContent = 'Start';
            colon.style.animationPlayState = 'paused';
            playNotification();
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;

    clearInterval(timerInterval);
    isRunning = false;
    startPauseBtn.textContent = 'Start';
    colon.style.animationPlayState = 'paused';
}

function toggleTimer() {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
}

function resetTimer() {
    pauseTimer();
    timeLeft = MODES[currentMode];
    updateDisplay();
}

function playNotification() {
    // Simple notification sound using Web Audio API
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        oscillator.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.1); // C6

        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start(audioCtx.currentTime);
        oscillator.stop(audioCtx.currentTime + 1);
    } catch (e) {
        console.log("Audio not supported or auto-play prevented");
    }
}

// Event Listeners
startPauseBtn.addEventListener('click', toggleTimer);
resetBtn.addEventListener('click', resetTimer);

modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        switchMode(btn.dataset.mode);
    });
});

// Initial Setup
updateDisplay();
colon.style.animationPlayState = 'paused';
