import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-sidebar',
  imports: [RouterModule, CommonModule, LucideAngularModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent implements OnChanges {
  @Input() isPinned = false; // Controlled by header button
  isHovered = false; // Hover state

  // Sidebar is open if either pinned OR hovered
  get isOpen(): boolean {
    return this.isPinned || this.isHovered;
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isPinned']) {
      console.log(this.isPinned);
    }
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
