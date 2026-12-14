import { Vector } from "./Vector";

export class Particle {
    static showVelocity = false;
    color: string = 'white';
    velocity: Vector;
    radius: number = 3;

    constructor(model?: Partial<Particle>) {
        Object.assign(this, model);
    }

    draw(canvasContext: CanvasRenderingContext2D) {
        canvasContext.beginPath();



        if (Particle.showVelocity) {
            canvasContext.strokeStyle = 'black';
            canvasContext.moveTo(this.velocity.orig.x, this.velocity.orig.y);
            canvasContext.lineTo(this.velocity.dest.x, this.velocity.dest.y);
            canvasContext.stroke();
        }
        canvasContext.arc(this.velocity.orig.x, this.velocity.orig.y, this.radius, 0, 2 * Math.PI);
        canvasContext.fillStyle = this.color;
        canvasContext.fill();
    }

    updateVelocity(gravityMagnitude: number) {
        this.velocity.move(this.velocity.dest);
        this.velocity.dest.y += gravityMagnitude;
    }
}