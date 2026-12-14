import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CardRow } from 'src/app/models/CardRow';
import { CardSpace } from 'src/app/models/CardSpace';
import { CustomDragEvent } from 'src/app/models/CustomDragEvent';
import { GameContext } from 'src/app/models/GameContext';
import { StatusBar } from 'src/app/models/StatusBar';

@Component({
  selector: 'app-cards-row',
  templateUrl: './cards-row.component.html',
  styleUrls: ['./cards-row.component.scss']
})
export class CardsRowComponent implements OnInit {
  @Input() cardRow: CardRow;
  @Input() gameContext: GameContext;
  @Output() dragStart = new EventEmitter<CustomDragEvent>();
  @Output() dragEnd = new EventEmitter<CustomDragEvent>();
  @Output() screenModeChange = new EventEmitter();
  @Output() switchCards = new EventEmitter();
  @Output() restartGame = new EventEmitter();
  @Output() showHint = new EventEmitter();

  constructor() { }

  ngOnInit(): void { }

  dragStarted(customDragEvent: CustomDragEvent) {
    this.dragStart.emit(customDragEvent);
  }

  dragFinished(customDragEvent: CustomDragEvent) {
    this.dragEnd.emit(customDragEvent);
  }

  emitSwitchCards() {
    this.switchCards.emit();
  }

  emitScreenModeChange() {
    this.screenModeChange.emit();
  }

  emitRestartGame() {
    this.restartGame.emit();
  }

  emitShowHint() {
    this.showHint.emit();
  }
}
