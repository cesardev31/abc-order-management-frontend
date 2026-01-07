import { Injectable, signal, computed, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Tipos de tema disponibles
 */
export type Theme = 'light' | 'dark' | 'system';

/**
 * Clave para almacenar el tema en localStorage
 */
const THEME_STORAGE_KEY = 'abc_theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  /**
   * Tema actual seleccionado por el usuario
   */
  private readonly _theme = signal<Theme>(this.getInitialTheme());

  /**
   * Signal público para el tema
   */
  readonly theme = this._theme.asReadonly();

  /**
   * Tema efectivo (resuelve 'system' al tema real)
   */
  readonly effectiveTheme = computed<'light' | 'dark'>(() => {
    const theme = this._theme();
    if (theme === 'system') {
      return this.getSystemTheme();
    }
    return theme;
  });

  /**
   * Verifica si el tema oscuro está activo
   */
  readonly isDark = computed(() => this.effectiveTheme() === 'dark');

  constructor() {
    // Efecto para aplicar el tema al DOM
    effect(() => {
      this.applyTheme(this.effectiveTheme());
    });

    // Escuchar cambios en la preferencia del sistema
    if (this.isBrowser) {
      this.watchSystemTheme();
    }
  }

  /**
   * Obtiene el tema inicial desde localStorage o usa el del sistema
   */
  private getInitialTheme(): Theme {
    if (!this.isBrowser) return 'light';

    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
      if (stored && ['light', 'dark', 'system'].includes(stored)) {
        return stored;
      }
    } catch (error) {
      console.error('Error reading theme from storage:', error);
    }

    return 'system';
  }

  /**
   * Detecta el tema preferido del sistema operativo
   */
  private getSystemTheme(): 'light' | 'dark' {
    if (!this.isBrowser) return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  /**
   * Escucha cambios en la preferencia del sistema
   */
  private watchSystemTheme(): void {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    mediaQuery.addEventListener('change', () => {
      // Solo actualizar si estamos en modo 'system'
      if (this._theme() === 'system') {
        this.applyTheme(this.getSystemTheme());
      }
    });
  }

  /**
   * Aplica el tema al documento HTML
   */
  private applyTheme(theme: 'light' | 'dark'): void {
    if (!this.isBrowser) return;
    document.documentElement.setAttribute('data-theme', theme);
  }

  /**
   * Cambia el tema actual
   * @param theme Tema a aplicar
   */
  setTheme(theme: Theme): void {
    this._theme.set(theme);

    if (this.isBrowser) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (error) {
        console.error('Error saving theme to storage:', error);
      }
    }
  }

  /**
   * Alterna entre tema claro y oscuro
   */
  toggle(): void {
    const current = this.effectiveTheme();
    this.setTheme(current === 'dark' ? 'light' : 'dark');
  }
}
