import { CardSpace } from "./CardSpace";

export class CardRow {
    private headers: string[];
    cardSpaces: CardSpace[] = [];
    isLastRow: boolean = false;

    prepare(whichHeaders: string[]) {
        this.headers = whichHeaders;
        this.cardSpaces.length = 0;
    }

    getHeader(i: number): string {
        return (!!this.headers) ? this.headers[i] : '';
    }

    get hasHeaders() {
        return (this.headers?.length > 0)
    }

    addCardSpace(cs: CardSpace) {
        this.cardSpaces.push(cs);
    }

    clearCard(cs: CardSpace) {
        cs.card = undefined;
    }

    getNumEmptySpaces(): number {
        return this.cardSpaces.filter(c => c.isEmpty).length;
    }

    findNonEmptySpace(): CardSpace | undefined {
        return this.cardSpaces.find(c => c.hasCard)!;
    }

    findCardSpace(cardSpaceId: string): CardSpace | undefined {
        return this.cardSpaces.find(cs => cs.id === cardSpaceId);
    }

    findFirstEmptySpace(): CardSpace | undefined {
        return this.cardSpaces.find(c => c.isEmpty)!;
    }


    clearCards() {
        this.cardSpaces.forEach(c => c.card = undefined);
    }
}