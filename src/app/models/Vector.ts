import { GameContext } from "./GameContext";
import { Position } from "./Position";

export class Vector {
    orig: Position;
    dest: Position;

    constructor(model?: Partial<Vector>) {
        Object.assign(this, model);
    }

    get magnitude(): number {
        return Math.sqrt(Math.pow(this.dest.x - this.orig.x, 2) + Math.pow(this.dest.y - this.orig.y, 2));
    }

    move(newPosition: Position) {
        let dx = this.dest.x - this.orig.x;
        let dy = this.dest.y - this.orig.y;

        this.orig = new Position({ x: newPosition.x, y: newPosition.y });
        this.dest.x = this.orig.x + dx;
        this.dest.y = this.orig.y + dy;
    }

    static createByRandomAngleMagnitude(orig: Position, startAngle: number, endAngle: number, minMagnitude: number, maxMagnitude: number): Vector {
        let v: Vector = new Vector();

        v.orig = orig;
        let ang = startAngle + GameContext.randomFloat(endAngle - startAngle);
        let mag = minMagnitude + GameContext.random(maxMagnitude - minMagnitude);

        let dx = mag * Math.cos(ang);
        let dy = mag * Math.sin(ang);

        v.dest = new Position();
        v.dest.x = v.orig.x + dx;
        v.dest.y = v.orig.y + dy;

        return v;
    }
}