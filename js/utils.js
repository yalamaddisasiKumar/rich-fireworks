export function random(min, max) {
    return Math.random() * (max - min) + min;
}

export function randomInt(min, max) {
    return Math.floor(random(min, max + 1));
}

export function randomColor() {
    const r = randomInt(50, 255);
    const g = randomInt(50, 255);
    const b = randomInt(50, 255);
    return `rgb(${r}, ${g}, ${b})`;
}

// Distance between two points
export function distance(x1, y1, x2, y2) {
    const xDist = x2 - x1;
    const yDist = y2 - y1;
    return Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));
}
