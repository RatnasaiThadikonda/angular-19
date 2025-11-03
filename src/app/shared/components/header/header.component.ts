import { Component, EventEmitter, Output } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { ThemeService } from '../../services/theme.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-header',
  imports: [FormsModule, LucideAngularModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();

  selectedTheme: 'light' | 'dark' | 'system';

  constructor(private themeService: ThemeService) {
    this.selectedTheme = this.themeService.getTheme();
  }

  change() {
    this.toggleSidebar.emit();
  }

  changeTheme() {
    this.themeService.setTheme(this.selectedTheme);
  }
}
