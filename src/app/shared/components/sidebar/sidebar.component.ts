import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterModule,
    CommonModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  @Input() isPinned = false; // Controlled by header button
  isHovered = false;         // Hover state

  // Sidebar is open if either pinned OR hovered
  get isOpen(): boolean {
    return this.isPinned || this.isHovered;
  }

  onMouseEnter() {
    if (!this.isPinned) {
      this.isHovered = true;
    }
  }

  onMouseLeave() {
    if (!this.isPinned) {
      this.isHovered = false;
    }
  }
}
