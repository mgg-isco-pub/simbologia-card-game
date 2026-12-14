import { getLocaleCurrencyCode } from "@angular/common";
import { CardBag } from "./CardBag";
import { CardRow } from "./CardRow";
import { CardSpace } from "./CardSpace";
import { StatusBar } from "./StatusBar";
import { SymbolCard } from "./SymbolCard";

export class CardsGrid {
    private cardRows: CardRow[] = [];
    private symbolCards: SymbolCard[] = [];
    private cardsContext: CardSpace[] = [];
    private isVerticalMode: boolean;
    private prevMode: boolean | undefined = undefined;
    private cardsPerRow: number;
    private specialRow: number;
    numRows: number;

    constructor() { }

    prepareCards(cardBag: CardBag) {
        this.symbolCards.length = 0;
        this.cardsContext.length = 0;
        this.prevMode = undefined;

        for (let i = 0; i < 25; i++) {
            this.symbolCards.push(cardBag.getRandomCard())
        }
    }

    updateVerticalMode(isVerticalMode: boolean) {
        if (this.prevMode != isVerticalMode) {
            this.prevMode = this.isVerticalMode;
            this.isVerticalMode = isVerticalMode;
            this.layoutGrid();
        }
    }

    layoutGrid() {
        if (this.isVerticalMode) {
            this.cardsPerRow = 5;
            this.numRows = 5;
            this.specialRow = 5;
        } else {
            this.cardsPerRow = 8;
            this.numRows = 4;
            this.specialRow = 1;
        }

        let hasCardsContext = (this.cardsContext.length > 0);
        this.cardRows.length = 0;
        let id = 0;

        for (let r = 0; r < this.numRows; r++) {
            let cardRow = new CardRow();
            let max: number;

            cardRow.isLastRow = (r == this.numRows - 1);

            max = cardRow.isLastRow ? this.specialRow : this.cardsPerRow;

            for (let c = 0; c < max; c++) {
                let cs = this.prepareCardSpace(id, hasCardsContext, cardRow);
                cardRow.addCardSpace(cs);
                id++;
            }
            this.cardRows.push(cardRow);
        }
    }

    private prepareCardSpace(id: number, hasCardsContext: boolean, cardRow: CardRow): CardSpace {
        let cs: CardSpace;

        if (hasCardsContext) {
            cs = this.cardsContext[id];
        }
        else {
            cs = new CardSpace({
                id: '' + id,
                card: this.symbolCards[id],
                parentRow: cardRow
            })
            this.cardsContext.push(cs);
        }
        return cs;
    }

    determineCardSize(innerWidth: number, innerHeight: number, numSymbols: number): number {
        let nc = Math.max(...[this.cardsPerRow, numSymbols]);
        let w = (innerWidth - nc * 5) / nc;
        let h = (innerHeight - this.numRows * 5) / (this.numRows + 1);

        let cardSize = Math.min(w, h);
        return cardSize;
    }

    getCardRow(i: number): CardRow {
        return this.cardRows[i];
    }

    getAllCardRows(): CardRow[] {
        return this.cardRows;
    }

    getAllCardIds() {
        let allCardIds: string[] = [];

        this.cardRows.forEach(cr => allCardIds.push(...cr.cardSpaces.map(c => c.id)));

        return allCardIds;
    }
}