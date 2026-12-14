import { NgModule } from '@angular/core';
import { BrowserModule, HammerModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { CardSpaceComponent } from './components/card-space/card-space.component';
import { CardsRowComponent } from './components/cards-row/cards-row.component';
import 'hammerjs';
import { StatusBarComponent } from './components/status-bar/status-bar.component';
import { AuthorsCreditsComponent } from './components/authors-credits/authors-credits.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [
    AppComponent,
    CardSpaceComponent,
    CardsRowComponent,
    StatusBarComponent,
    AuthorsCreditsComponent,
  ],
  imports: [
    BrowserModule,
    HammerModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
