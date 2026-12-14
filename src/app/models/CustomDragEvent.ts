import { CardSpace } from "./CardSpace";

export class CustomDragEvent {
    divId: string;
    cardSpace: CardSpace;
    x: number;
    y: number;
    detail: DragEventDetail;

    constructor(model?: Partial<CustomDragEvent>) {
        Object.assign(this, model);
    }
}

export enum DragEventDetail {
    DIV_ID,
    CARDSPACE,
    POSITION,
}