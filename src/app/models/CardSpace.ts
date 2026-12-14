import { AnimationContext } from "./AnimationContext";
import { AnimationType } from "./AnimationType";
import { CardRow } from "./CardRow";
import { SymbolCard } from "./SymbolCard";

export class CardSpace {
    id: string;
    card?: SymbolCard;
    columnIndex: number;
    parentRow: CardRow;
    animationType: AnimationType;
    animationContext: AnimationContext;
    numTransitions: number = 1;
    interval: any;

    constructor(model?: Partial<CardSpace>) {
        Object.assign(this, model);
        if (model?.card) {
            this.columnIndex = model.card.columnIndex;
        }
    }

    get isGuessCard() {
        return (this.id.charAt(0) == 'G');
    }

    get isEmpty() {
        return !this.card;
    }

    get hasCard() {
        return !!this.card;
    }

    startAnimation(animationType: AnimationType, animationContext: AnimationContext) {
        this.animationType = animationType;
        this.animationContext = animationContext;
        this.animationContext.add(this);

        this.interval = setInterval(() => {
            let dCard = this;

            if (this.numTransitions == 1) {
                dCard.animationType = AnimationType.STOPPING_EFFECT;
                this.numTransitions--;
            }
            else {
                dCard.stopAnimation();
                this.numTransitions = 1;
            }
        }, 700)
    }

    stopAnimation() {

        if (this.interval) {
            clearInterval(this.interval);
        }

        this.animationType = AnimationType.NONE;
        this.interval = undefined;
        this.animationContext.remove(this);
    }

    getColumnIndex(): number {
        let columnIndex: number;

        if (this.card) {
            columnIndex = this.numberAt(this.card.frontImage, 5);
        }
        else {
            columnIndex = this.columnIndex;
        }

        return columnIndex;
    }

    getMuyscaNumber(): number {
        let muyscaNumber: number = -1;

        if (this.card) {
            muyscaNumber = this.numberAt(this.card.frontImage, 7);
        }

        return muyscaNumber;
    }

    numberAt(frontImage: string, delta: number): number {
        let num = +frontImage.charAt(frontImage.length - delta);

        return num;
    }

    uncoverCard() {
        if (this.card?.isCovered) {
            this.card!.isCovered = !this.card!.isCovered;
        }
    }
}