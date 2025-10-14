import { Component, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  path: string;
  icon: string;
  label: string;
}

@Component({
  selector: 'app-custom-sidenav',
  imports: [MatIconModule, RouterLink, RouterLinkActive],
  template: `
    <h2 class="text-xl font-semibold p-2 mb-1 ml-2 mt-2"
    [class.text-center]="collapsed()">
      {{ collapsed() ? 'M' : 'My Application' }}
    </h2>
    <ul class="p-2 flex flex-col w-full gap-2">
      @for (item of items(); track item.label) {
      <li>
        <a
          [routerLink]="item.path"
          routerLinkActive="!bg-black !text-white"
          class="hover:bg-black/5 w-full p-2 items-center gap-2 flex rounded-md"
          [class.justify-center]="collapsed()"
        >
          <mat-icon class="!text-[20px] !size-5">{{ item.icon }}</mat-icon>
          @if (!collapsed()) {
            <span>{{ item.label }}</span>
          }
        </a>
      </li>
      }
    </ul>
  `,
})
export class CustomSidenav {
  items = signal<MenuItem[]>([
    {
      path: '/dashboard',
      icon: 'dashboard',
      label: 'Dashboard',
    },
    {
      path: '/videos',
      icon: 'video_library',
      label: 'Videos',
    },
    {
      path: '/analytics',
      icon: 'bar_chart',
      label: 'Analytics',
    },
    {
      path: '/settings',
      icon: 'settings',
      label: 'Settings',
    },
  ]);

  collapsed = input.required<boolean>();
}
