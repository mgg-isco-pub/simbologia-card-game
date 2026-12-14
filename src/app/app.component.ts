import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CardSpace } from 'src/app/models/CardSpace';
import { AuthorsCreditsComponent } from './components/authors-credits/authors-credits.component';
import { AnimationType } from './models/AnimationType';
import { CustomDragEvent, DragEventDetail } from './models/CustomDragEvent';
import { GameContext } from './models/GameContext';
import { ParticleOrigin } from './models/ParticleOrigin';
import { Position } from './models/Position';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'simbologia';

  gameContext: GameContext = new GameContext();
  dragOrigin: CardSpace;
  headers: string[];

  windowWidth: number;
  windowHeight: number;
  isMobileMode: boolean;

  docElement: HTMLElement;
  isFullScreen: boolean = false;

  destCardSpace: CardSpace | undefined;
  isShowingCredits: boolean = false;

  @ViewChild('celebrationCanvas', { static: true })
  celebrationCanvas: ElementRef<HTMLCanvasElement>;
  celebrationCanvasContext: CanvasRenderingContext2D;

  confetti: ParticleOrigin[] = [];
  confettiInterval: any;

  constructor(public dialog: MatDialog) { }

  ngOnInit(): void {
    this.docElement = document.documentElement;
    this.celebrationCanvasContext = this.celebrationCanvas.nativeElement.getContext('2d')!;
    this.initGame();
  }

  @HostListener('window:resize', ['$event'])
  initGame() {
    if (this.gameContext.isEmpty) {
      this.gameContext.prepare();
    }

    this.determinScreenAttributes();

    if (this.gameContext.isEmpty) {
      this.gameContext.layoutCards();
      this.updateScreenModeIcon();
    }
  }

  restartGame() {
    this.gameContext.isEmpty = true;
    this.gameContext.statusBarData.init();
    this.initGame();
  }

  switchCards() {
    this.gameContext.switchMode();
    this.initGame();
  }

  toggleScreenMode() {
    if (!this.isFullScreen) {
      this.docElement.requestFullscreen();
    }
    else {
      document.exitFullscreen();
    }
    this.isFullScreen = !this.isFullScreen;
    this.determinScreenAttributes();
    this.updateScreenModeIcon();
  }

  updateScreenModeIcon() {
    let icon = this.isFullScreen ? 'normal_screen.png' : 'full_screen.png';
    this.gameContext.statusBarData.screenModeIcon = `${this.gameContext.assetsPath}${icon}`;
  }

  determinScreenAttributes() {
    this.windowWidth = window.innerWidth;
    this.windowHeight = window.innerHeight;

    this.celebrationCanvas.nativeElement.width = this.windowWidth * 0.98;
    this.celebrationCanvas.nativeElement.height = this.windowHeight * 0.98;

    this.isMobileMode = Math.max(...[this.windowHeight, this.windowWidth]) <= 800;

    this.gameContext.cardsGrid.updateVerticalMode(this.windowHeight > this.windowWidth);
    this.gameContext.cardSize = this.gameContext.cardsGrid.determineCardSize(this.windowWidth, this.windowHeight, this.gameContext.numSymbols);

  }

  dragStart(customDragEvent: CustomDragEvent) {
    this.dragOrigin = (customDragEvent.detail == DragEventDetail.CARDSPACE) ? customDragEvent.cardSpace : this.gameContext.findCardSpace(customDragEvent.divId)!;
  }

  dragEnd(customDragEvent: CustomDragEvent) {

    if (customDragEvent.detail == DragEventDetail.DIV_ID) {
      this.destCardSpace = this.gameContext.findCardSpace(customDragEvent.divId);
    }
    else {
      this.destCardSpace = this.findCardSpaceByCoordinates(customDragEvent);
    }

    if (this.destCardSpace && this.destCardSpace.isEmpty) {
      let numGuessCardsEmpty = this.gameContext.guessCards.getNumEmptySpaces();

      if (this.isCardWellPlaced(this.destCardSpace, numGuessCardsEmpty)) {
        numGuessCardsEmpty--;
        this.destCardSpace.card = this.dragOrigin.card!.clone();
        this.destCardSpace.uncoverCard();
        this.dragOrigin.parentRow.clearCard(this.dragOrigin)
        this.gameContext.statusBarData.hasGameStarted = true;
        this.grantPoints(numGuessCardsEmpty);

        this.destCardSpace.card!.isSelected = false;
        this.gameContext.selectedCard = undefined;
      }
      else {
        if (!this.dragOrigin.isGuessCard) {
          this.dragOrigin.uncoverCard();
        }
        this.gameContext.animationContext.clearCurrentAnimations();
        this.destCardSpace.startAnimation(AnimationType.ERROR_EFFECT, this.gameContext.animationContext);
      }
    }
  }

  startCelebration() {
    let ctx = this.celebrationCanvasContext;
    let w = this.windowWidth;
    let h = this.windowHeight;

    this.gameContext.statusBarData.isWinner = true;

    let id = 1;

    do {
      let p = new Position({ x: id * w / 4 - w / 8, y: h / 3 });
      this.confetti.push(new ParticleOrigin(id, p, 75, GameContext.random(3)));
      id++;
    } while (id <= 4);

    do {
      let p = new Position({ x: (id - 4) * w / 4, y: 2 * h / 3 });
      this.confetti.push(new ParticleOrigin(id, p, 75, id + GameContext.random(3)));
      id++;
    } while (id <= 8);

    this.throwConfetti(ctx, w, h);
  }

  throwConfetti(ctx: CanvasRenderingContext2D, w: number, h: number) {
    this.shootParticles(ctx, w, h);

    this.confettiInterval = setInterval(() =>
      this.shootParticles(ctx, w, h), 2000);
  }

  shootParticles(ctx: CanvasRenderingContext2D, w: number, h: number) {
    this.confetti.forEach(po => {
      po.startAnimation(ctx, w, h);
    });
  }

  finishCelebration() {
    this.confetti.forEach(po => {
      po.stopAnimation();
    });
    this.confetti.length = 0;

    clearInterval(this.confettiInterval);

    this.restartGame();
    this.showCredits();
  }

  showCredits() {
    const dialogRef = this.dialog.open(AuthorsCreditsComponent, {
      data: this.gameContext.statusBarData,
      autoFocus: false
    });

    dialogRef.componentInstance.restartGame.subscribe(() => {
      this.restartGame();
    });

    dialogRef.componentInstance.switchCards.subscribe(() => {
      this.switchCards();
    })
  }

  showHint() {
    let cs = this.gameContext.guessCards.findFirstEmptySpace();

    if (cs) {
      this.gameContext.showHintWithoutSelection(cs.getColumnIndex());
    }
  }

  isCardWellPlaced(destCardSpace: CardSpace, numGuessCardsEmpty: number): boolean {
    let cardWellPlaced = false;
    let cardSpaceColumnIndex = destCardSpace.columnIndex;
    let cardColumnIndex = this.dragOrigin.getColumnIndex();
    let cardMuyscaNumber = this.dragOrigin.getMuyscaNumber();

    if (numGuessCardsEmpty == 5) {
      cardWellPlaced = (cardSpaceColumnIndex == cardColumnIndex)
    }
    else {
      let guessCard = this.gameContext.guessCards.findNonEmptySpace()!;
      cardWellPlaced = (guessCard.getMuyscaNumber() == cardMuyscaNumber) && (cardSpaceColumnIndex == cardColumnIndex)
    }

    return cardWellPlaced;
  }

  grantPoints(numGuessCardsEmpty: number) {
    this.gameContext.statusBarData.score += 50;
    this.gameContext.statusBarData.isGuessRowFull = (numGuessCardsEmpty == 0);
  }

  clearGuessRow() {
    this.gameContext.guessCards.clearCards();
    this.gameContext.statusBarData.score += 250;
    this.gameContext.statusBarData.rowScore++;
    this.gameContext.statusBarData.isGuessRowFull = false;

    if (this.gameContext.statusBarData.rowScore == 5) {
      this.startCelebration();
    }
  }

  findCardSpaceByCoordinates(customDragEvent: CustomDragEvent) {
    let cardSpaceFound: CardSpace | undefined;
    let distances: number[] = [];
    let dist: number;

    this.gameContext.allCardIds.forEach(cardId => {
      const elem = document.getElementById(cardId);

      if ((elem) && (customDragEvent.cardSpace.id !== cardId)) {
        const rect = elem.getBoundingClientRect();
        const cx = (rect.left + rect.right) / 2;
        const cy = (rect.top + rect.bottom) / 2;

        dist = Math.sqrt(Math.pow(customDragEvent.x - cx, 2) + Math.pow(customDragEvent.y - cy, 2));
      }
      else {
        dist = 9999;
      }

      distances.push(dist);
    });

    const mindist = Math.min(...distances);

    cardSpaceFound = this.gameContext.findCardSpace(this.gameContext.allCardIds[distances.indexOf(mindist)]);

    return cardSpaceFound
  }
}
