import { Particle } from './Particle.js';
import { random, randomInt, randomColor } from './utils.js';

export class Firework {
    constructor(ctx, soundManager, targetX, targetY) {
        this.ctx = ctx;
        this.soundManager = soundManager;
        this.x = ctx.canvas.width / 2;
        this.y = ctx.canvas.height;
        this.targetX = targetX;
        this.targetY = targetY;

        // Launch properties
        this.distanceToTarget = this.y - this.targetY;
        this.angle = Math.atan2(this.targetY - this.y, this.targetX - this.x);
        this.velocity = {
            x: Math.cos(this.angle) * 12, // Faster launch
            y: Math.sin(this.angle) * 12
        };
        this.acceleration = 1.05;
        this.brightness = randomInt(50, 70);
        this.targetRadius = 1;

        this.exploded = false;
        this.particles = [];

        // Play launch sound
        this.soundManager.playLaunch();
    }

    update() {
        if (!this.exploded) {
            // Move towards target with easing
            this.velocity.x = (this.targetX - this.x) * 0.08;
            this.velocity.y = (this.targetY - this.y) * 0.08;

            this.x += this.velocity.x;
            this.y += this.velocity.y;

            // Check if reached target (or close enough)
            if (Math.abs(this.targetX - this.x) < 10 && Math.abs(this.targetY - this.y) < 10) {
                this.explode();
            }
        } else {
            // Add a subtle trail effect to the rocket itself
            if (Math.random() < 0.3) {
                 const trailP = new Particle(this.x, this.y, 'rgba(255,255,255,0.5)', {x:0, y:0});
                 trailP.decay = 0.05;
                 trailP.velocity.y = 1;
                 this.particles.push(trailP);
            }

            for (let i = this.particles.length - 1; i >= 0; i--) {
                this.particles[i].update();
                if (!this.particles[i].isAlive()) {
                    this.particles.splice(i, 1);
                }
            }
        }
    }

    draw() {
        if (!this.exploded) {
            this.ctx.beginPath();
            this.ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            this.ctx.fillStyle = `hsl(${randomInt(0, 360)}, 100%, 50%)`;
            this.ctx.fill();
        } else {
            for (const p of this.particles) {
                p.draw(this.ctx);
            }
        }
    }

    explode() {
        this.exploded = true;
        this.soundManager.playExplosion();

        const type = randomInt(0, 3); // 0: Normal, 1: Ring, 2: Willow, 3: Random Shapes
        const color = randomColor();

        if (type === 0) {
            // Normal Explosion
            for (let i = 0; i < 50; i++) {
                const angle = random(0, Math.PI * 2);
                const speed = random(1, 6);
                const velocity = {
                    x: Math.cos(angle) * speed,
                    y: Math.sin(angle) * speed
                };
                this.particles.push(new Particle(this.x, this.y, color, velocity));
            }
        } else if (type === 1) {
            // Ring
            const particleCount = 60;
            const speed = 4;
            for (let i = 0; i < particleCount; i++) {
                const angle = (Math.PI * 2 / particleCount) * i;
                const velocity = {
                    x: Math.cos(angle) * speed,
                    y: Math.sin(angle) * speed
                };
                this.particles.push(new Particle(this.x, this.y, color, velocity));
            }
        } else if (type === 2) {
             // Willow (Gravity heavy, low friction, slow decay)
             for (let i = 0; i < 60; i++) {
                const angle = random(0, Math.PI * 2);
                const speed = random(1, 4);
                const velocity = {
                    x: Math.cos(angle) * speed,
                    y: Math.sin(angle) * speed
                };
                const p = new Particle(this.x, this.y, 'gold', velocity);
                p.decay = 0.005; // Fade slowly
                p.gravity = 0.08; // Fall
                this.particles.push(p);
            }
        } else {
            // "Peony" or dense random
            for (let i = 0; i < 80; i++) {
                const angle = random(0, Math.PI * 2);
                const speed = random(0, 8);
                const velocity = {
                    x: Math.cos(angle) * speed,
                    y: Math.sin(angle) * speed
                };
                this.particles.push(new Particle(this.x, this.y, randomColor(), velocity));
            }
        }
    }

    isDone() {
        return this.exploded && this.particles.length === 0;
    }
}
