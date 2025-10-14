import { Component, output } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
  <mat-toolbar class="shadow-sm">
    <button mat-icon-button (click)="onToggle.emit()">
      <mat-icon>menu</mat-icon>
    </button>
  </mat-toolbar>`
})
export class Header {
  onToggle = output();
}
