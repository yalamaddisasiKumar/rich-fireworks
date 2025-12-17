import { Firework } from './Firework.js';
import { SoundManager } from './SoundManager.js';
import { randomInt } from './utils.js';

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const soundManager = new SoundManager();

// Fullscreen canvas
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// State
let fireworks = [];
let autoLaunchTimer = 0;
let isSpacePressed = false;
let autoLaunchInterval = 50; // Frames between launches (approx 0.8s at 60fps)

// User Interaction
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        isSpacePressed = true;
        // Resume Audio Context on first interaction
        soundManager.resume();
    }
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') {
        isSpacePressed = false;
    }
});

window.addEventListener('click', () => {
    soundManager.resume();
});

// Main Loop
function animate() {
    requestAnimationFrame(animate);

    // Fade effect for trails
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Leave a trail
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.globalCompositeOperation = 'lighter'; // Additive blending for "rich colors"

    // Update fireworks
    for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].update();
        fireworks[i].draw();
        if (fireworks[i].isDone()) {
            fireworks.splice(i, 1);
        }
    }

    // Auto launch logic
    autoLaunchTimer++;

    // Logic:
    // Normal: Launch every `autoLaunchInterval` frames
    // Space Bar: Launch every 5 frames (much faster)
    const currentInterval = isSpacePressed ? 5 : autoLaunchInterval;

    if (autoLaunchTimer >= currentInterval) {
        launchFirework();
        autoLaunchTimer = 0;
    }
}

function launchFirework() {
    // Random target in upper half of screen
    const targetX = randomInt(50, canvas.width - 50);
    const targetY = randomInt(50, canvas.height / 2);
    fireworks.push(new Firework(ctx, soundManager, targetX, targetY));
}

// Start
animate();
