export class SymbolCard {
    backImage: string;
    frontImage: string;
    columnIndex: number;
    isCovered: boolean = true;
    isSelected: boolean = false;

    constructor(model?: Partial<SymbolCard>) {
        Object.assign(this, model);
    }

    public clone(): SymbolCard {
        return new SymbolCard(this);
    }
    public flip() {
        this.isCovered = !this.isCovered;
    }
}