import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { StatusBar } from 'src/app/models/StatusBar';

@Component({
  selector: 'app-authors-credits',
  templateUrl: './authors-credits.component.html',
  styleUrls: ['./authors-credits.component.scss']
})
export class AuthorsCreditsComponent implements OnInit {

  @Output() restartGame = new EventEmitter();
  @Output() switchCards = new EventEmitter<boolean>();
  firstFive: boolean = true;
  cardModeText: string = "6 al 10";
  confirmAction: boolean = false;
  isRestartAction: boolean;

  constructor(@Inject(MAT_DIALOG_DATA) public data: StatusBar, public dialogRef: MatDialogRef<AuthorsCreditsComponent>) { }

  ngOnInit(): void {
  }

  emitRestartGame() {
    if (this.data.hasGameStarted) {
      this.showConfirmation();
      this.isRestartAction = true;
    }
    else {
      this.restartGame.emit();
    }
  }

  switchCardMode() {
    if (this.data.hasGameStarted) {
      this.showConfirmation();
      this.isRestartAction = false;
    }
    else {
      this.doCardSwitch();
    }
  }

  doCardSwitch() {
    this.firstFive = !this.firstFive;
    this.cardModeText = (this.firstFive) ? "6 al 10" : "1 al 5"
    this.switchCards.emit(this.firstFive);
  }

  closeDialog() {
    this.dialogRef.close();
  }

  showConfirmation() {
    this.confirmAction = true;
  }

  hideConfirmation() {
    this.confirmAction = false;
  }

  performAction() {
    if (this.isRestartAction) {
      this.restartGame.emit();
    }
    else {
      this.doCardSwitch();
    }
    this.hideConfirmation();
  }
}
