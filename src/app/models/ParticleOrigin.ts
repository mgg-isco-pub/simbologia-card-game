import { Particle } from "./Particle";
import { Position } from "./Position";
import { Vector } from "./Vector";

export class ParticleOrigin {
    static colors: string[] = ['red', 'blue', 'white', 'green', 'yellow'];
    static startAngle = 225.0 * Math.PI / 180.0;
    static endAngle = 315.0 * Math.PI / 180.0;
    id: number
    origin: Position;
    particles: Particle[] = [];
    delayTicks: number;
    orignalDelay: number;
    interval: any;
    g = 1.5;
    animationHasStarted: boolean = false;

    constructor(id: number, pos: Position, numParticles: number, delay: number) {
        this.id = id;
        this.origin = pos;
        this.delayTicks = delay;
        this.orignalDelay = delay;

        if (numParticles > 0) {
            for (let i = 0; i < numParticles; i++) {
                this.particles.push(new Particle({ velocity: this.createVector(), color: this.getColor(i) }));
            }
        }
    }

    resetParticles() {
        this.particles.forEach(p => {
            p.velocity = this.createVector();
        });
        this.g = 1.5;
        this.animationHasStarted = false;
        this.delayTicks = this.orignalDelay;
    }

    createVector(): Vector {
        return Vector.createByRandomAngleMagnitude(this.origin, ParticleOrigin.startAngle, ParticleOrigin.endAngle, 30, 70);
    }

    getColor(i: number): string {
        return ParticleOrigin.colors[i % ParticleOrigin.colors.length]
    }

    draw(canvasContext: CanvasRenderingContext2D, w: number, h: number): boolean {
        let rectHasToBeCleared = (this.id === 1);

        if (rectHasToBeCleared) {
            canvasContext.clearRect(0, 0, w, h);
        }

        this.particles.forEach(p => {
            p.draw(canvasContext);
            p.updateVelocity(this.g);
            this.g = 1.005 * this.g;
        })

        return rectHasToBeCleared;
    }

    startAnimation(canvasContext: CanvasRenderingContext2D, w: number, h: number) {
        if (this.animationHasStarted) {
            this.stopAnimation();
            this.resetParticles();
        }

        this.interval = setInterval(() => {
            if (this.delayTicks === 0) {
                let rectWasCleared = this.draw(canvasContext, w, h);
                this.animationHasStarted = true;
                if (rectWasCleared) {
                    this.showCelebrationMessage(canvasContext, w, h);
                }
            }
            else {
                this.delayTicks--;
            }
        }, 100);
    }

    showCelebrationMessage(ctx: CanvasRenderingContext2D, w: number, h: number) {
        let msg = 'FELICIDADES HAS GANADO';
        let h2 = h / 14;

        ctx.font = "30px Arial";
        ctx.textAlign = "center";
        ctx.shadowColor = "black";
        ctx.shadowBlur = 7;
        ctx.lineWidth = 5;
        ctx.strokeText(msg, w / 2, h2);
        ctx.shadowBlur = 0;
        ctx.fillStyle = "white";
        ctx.fillText(msg, w / 2, h2);
    }

    stopAnimation() {
        clearInterval(this.interval);
    }
}