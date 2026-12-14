export class StatusBar {
    screenModeIcon: string
    score: number;
    rowScore: number;
    hasGameStarted: boolean;
    isGuessRowFull: boolean;
    isWinner: boolean;

    constructor() {
        this.init();
    }

    init() {
        this.score = 0;
        this.rowScore = 0;
        this.hasGameStarted = false;
        this.isWinner = false;
    }
}