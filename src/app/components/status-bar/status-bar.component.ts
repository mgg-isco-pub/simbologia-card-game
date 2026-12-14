import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { GameContext } from 'src/app/models/GameContext';
import { StatusBar } from 'src/app/models/StatusBar';

@Component({
  selector: 'app-status-bar',
  templateUrl: './status-bar.component.html',
  styleUrls: ['./status-bar.component.scss']
})
export class StatusBarComponent implements OnInit {
  @Input() statusBarData: StatusBar;
  @Output() switchScreenMode = new EventEmitter();
  @Output() showHint = new EventEmitter();
  @Output() clearGuessRow = new EventEmitter();
  @Output() showCredits = new EventEmitter();

  constructor() { }

  ngOnInit(): void {
  }

  toggleScreenMode() {
    this.switchScreenMode.emit();
  }
  emitShowHint() {
    this.showHint.emit();
  }

  emitClearGuessRow() {
    this.clearGuessRow.emit();
  }

  emitShowCredits() {
    this.showCredits.emit();
  }
}
