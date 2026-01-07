import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class SettingsComponent {
  readonly activeTab = signal<'general' | 'notifications' | 'security'>('general');
  readonly isSaving = signal(false);

  // Mock Settings
  settings = {
    storeName: 'ABC Mega Store',
    contactEmail: 'admin@abc-store.com',
    currency: 'USD',
    taxRate: 15,
    notifications: {
      newOrder: true,
      lowStock: true,
      userRegistration: false,
      weeklyReport: true,
    },
    security: {
      twoFactor: false,
      sessionTimeout: 30,
      minPasswordLength: 8,
    },
  };

  async saveSettings(): Promise<void> {
    this.isSaving.set(true);
    // Simular guardado
    await new Promise((r) => setTimeout(r, 1200));
    this.isSaving.set(false);
    alert('Configuración guardada correctamente ✨');
  }
}
