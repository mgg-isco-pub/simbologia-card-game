export class Position {
    x: number;
    y: number;

    constructor(model?: Partial<Position>) {
        Object.assign(this, model);
    }
}