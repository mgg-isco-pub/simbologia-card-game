import { GameContext } from "./GameContext";
import { SymbolCard } from "./SymbolCard";

export class CardBag {
    cards: SymbolCard[] = [];


    constructor(gameContext: GameContext) {
        let d = gameContext.firstFiveCards ? 0 : 5;

        for (let i = 1; i <= 5; i++) {
            for (let j = 0; j < 5; j++) {
                let card = new SymbolCard({
                    isCovered: true,
                    columnIndex: j,
                    frontImage: gameContext.imageFront(i + d, j),
                    backImage: gameContext.imageBack(i + d, j)
                })

                this.cards.push(card);
            }
        }
    }

    getRandomCard() {
        const index = GameContext.random(this.cards.length - 1);

        return this.extractCard(index);
    }

    extractCard(index: number): SymbolCard {
        const card = this.cards[index].clone();
        this.cards.splice(index, 1);

        return card;
    }
}