import { CardBag } from "./CardBag";
import { CardRow } from "./CardRow";
import { CardSpace } from "./CardSpace";
import { CardsGrid as CardsGrid } from "./CardsGrid";
import { StatusBar } from "./StatusBar";
import { SymbolCard } from "./SymbolCard";
import { AnimationContext } from "./AnimationContext";
import { AnimationType } from "./AnimationType";

export class GameContext {
    assetsPath = '/assets/';
    cardSize: number;
    selectedCard: SymbolCard | undefined = undefined;
    isEmpty = true;
    numSymbols = 5;
    firstFiveCards = true;
    guessCards = new CardRow();
    cardsGrid = new CardsGrid();
    cardBag: CardBag;
    allCardIds: string[] = [];
    firstHeaders: string[] = ['Número', 'Rostro Lunar', 'Deidad', 'Animal', 'Símbolo'];
    secondHeaders: string[] = ['Número', 'Figura', 'Significado', 'Sistema', 'Símbolo'];
    statusBarData = new StatusBar();
    selectingFlipsCard: boolean = true;
    animationContext: AnimationContext = new AnimationContext();

    get getHeaders(): string[] {
        return this.firstFiveCards ? this.firstHeaders : this.secondHeaders
    }

    selectCard(card: SymbolCard) {
        if (this.selectedCard) {
            this.selectedCard.isSelected = false;
        }
        card.isSelected = true;
        this.selectedCard = card;
    }


    showHintWithoutSelection(columnIndex: number) {
        this.animationContext.clearCurrentAnimations();
        let destGuessCard = this.guessCards.cardSpaces[columnIndex];

        destGuessCard.startAnimation(AnimationType.HINT_EFFECT, this.animationContext);
        this.animationContext.add(destGuessCard);

        let cardRows = this.cardsGrid.getAllCardRows();

        cardRows.forEach(cr => {
            cr.cardSpaces.filter(cs => cs.hasCard && cs.columnIndex == columnIndex).forEach(cs => {
                cs.startAnimation(AnimationType.HINT_EFFECT, this.animationContext);
            });
        });
    }

    switchMode() {
        this.isEmpty = true;
        this.statusBarData.init();
        this.firstFiveCards = !this.firstFiveCards;

    }

    prepareArray(array: any[]) {
        if (array) {
            array.length = 0;
        }
    }

    prepare() {
        this.cardBag = new CardBag(this);
        this.cardsGrid.prepareCards(this.cardBag);
        this.guessCards.prepare(this.firstFiveCards ? this.firstHeaders : this.secondHeaders);
        this.prepareArray(this.allCardIds);
    }

    layoutCards() {
        this.prepareGuessCards();
        //this.cardsGrid.layoutGrid();
        this.prepareCardIds();
        this.isEmpty = false;
    }

    imageBaseName(i: number, j: number): string {
        return `${this.assetsPath}${i}.${j}`
    }

    imageFront(i: number, j: number): string {
        return `${this.imageBaseName(i, j)}.png`;
    }

    imageBack(i: number, j: number): string {
        return `${this.imageBaseName(i, j)}.revez.png`;
    }

    prepareGuessCards() {
        for (let c = 0; c < this.numSymbols; c++) {
            let cs = new CardSpace({
                //Guess cards starts with G on the ID
                id: `G_${c}`,
                parentRow: this.guessCards,
                columnIndex: c
            });

            this.guessCards.addCardSpace(cs);
        }
    }

    findCardSpace(cardSpaceId: string) {
        let found = this.guessCards.findCardSpace(cardSpaceId);

        if (!found) {
            let i = 0;
            do {
                found = this.cardsGrid.getCardRow(i).findCardSpace(cardSpaceId);
                i++;
            } while (!found && i < this.cardsGrid.numRows);
        }

        return found;
    }

    getRandomMaxIndex(max: number): number {
        let pos: number;

        if (max > 1) {
            pos = GameContext.random(max);
        }
        else {
            pos = 0;
        }

        return pos;
    }

    prepareCardIds() {
        this.allCardIds = this.guessCards.cardSpaces.map(c => c.id);

        this.allCardIds.push(...this.cardsGrid.getAllCardIds());
    }

    static random(max: number) {
        return Math.floor(this.randomFloat(max));
    }

    static randomFloat(max: number) {
        return Math.random() * max;
    }
}