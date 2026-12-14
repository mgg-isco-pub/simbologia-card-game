import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AnimationType } from 'src/app/models/AnimationType';
import { CardSpace } from 'src/app/models/CardSpace';
import { CustomDragEvent, DragEventDetail } from 'src/app/models/CustomDragEvent';
import { GameContext } from 'src/app/models/GameContext';

@Component({
  selector: 'app-card-space-component',
  templateUrl: './card-space.component.html',
  styleUrls: ['./card-space.component.scss']
})
export class CardSpaceComponent implements OnInit {
  @Input() cardSpace: CardSpace;
  @Input() placeHolder: string;
  @Input() gameContext: GameContext;
  @Output() dragStarted = new EventEmitter<CustomDragEvent>();
  @Output() dragFinished = new EventEmitter<CustomDragEvent>();
  isDragging: boolean = false;
  isBeingMoved: boolean = false;
  left = 0;
  top = 0
  lastPosX: number;
  lastPosY: number;
  animationType = AnimationType;

  constructor() { }

  ngOnInit(): void {
  }

  //mobile drag - hammer events https://hammerjs.github.io/api/
  onPan(event: any) {

    if (this.cardSpace.hasCard) {
      const elem = event.target;

      if (!this.isDragging) {
        this.isDragging = true;

        this.lastPosX = elem.offsetLeft;
        this.lastPosY = elem.offsetTop;

        this.dragStarted.emit(new CustomDragEvent({ cardSpace: this.cardSpace, detail: DragEventDetail.CARDSPACE }));
      }

      // move our element to that position
      this.left = event.deltaX + this.lastPosX;
      this.top = event.deltaY + this.lastPosY;

      if (event.isFinal) {
        this.isDragging = false;
        this.dragFinished.emit(new CustomDragEvent({ x: this.left, y: this.top, cardSpace: this.cardSpace, detail: DragEventDetail.POSITION }));
      }

      this.isBeingMoved = this.isDragging;
    }
  }

  getImagePath(): string {
    let path = '';

    if (this.cardSpace.card) {
      path = this.cardSpace.card.isCovered ? this.cardSpace.card.backImage : this.cardSpace.card?.frontImage;
    }
    return path;
  }

  clickOnSpace() {
    let card = this.cardSpace.card;

    if (card) {
      if (this.gameContext.selectingFlipsCard) {
        card.flip();
        this.gameContext.selectCard(card);
      }
      else {
        if (card.isSelected) {
          card.flip();
        }
        else {
          this.gameContext.selectCard(card);
        }
      }
      this.drag();
    }
    else {
      this.dropFinished(this.cardSpace.id);
    }
  }

  drag() {
    this.dragStarted.emit(new CustomDragEvent({ cardSpace: this.cardSpace, detail: DragEventDetail.CARDSPACE }));
  }

  allowDrop(event: any) {
    event.preventDefault();
  }

  drop(event: any) {
    event.preventDefault();
    this.dropFinished(event.target.id);
  }

  dropFinished(divId: string) {
    this.dragFinished.emit(new CustomDragEvent({ divId: divId, detail: DragEventDetail.DIV_ID }));
  }
}
