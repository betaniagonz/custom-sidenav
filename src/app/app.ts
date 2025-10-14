import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Header } from './components/header/header';
import { CustomSidenav } from './components/custom-sidenav/custom-sidenav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSidenavModule, Header, CustomSidenav],
  template: ` <mat-sidenav-container class="h-screen">
    <mat-sidenav
      class="!bg-black/5 !rounded-none border-r !border-gray-200 custom-animation"
      [style.width.px]="width()"
      mode="side"
      opened
    >
      <app-custom-sidenav [collapsed]="collapse()"/>
    </mat-sidenav>
    <mat-sidenav-content [style.margin-left.px]="width()">
      <app-header (onToggle)="collapse.set(!collapse())"/>
      <router-outlet/>
    </mat-sidenav-content>
  </mat-sidenav-container>`,
  styleUrl: './app.css',
})
export class App {
  collapse = signal(false);
  width = computed(() => (this.collapse() ? 64 : 250));
}
