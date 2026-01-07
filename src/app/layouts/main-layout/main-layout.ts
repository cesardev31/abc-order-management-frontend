import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService, ThemeService } from '../../core';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  adminOnly?: boolean;
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayoutComponent {
  private readonly authService = inject(AuthService);
  private readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  /**
   * Usuario actual
   */
  readonly currentUser = this.authService.currentUser;

  /**
   * Verifica si es admin
   */
  readonly isAdmin = this.authService.isAdmin;

  /**
   * Tema oscuro activo
   */
  readonly isDark = this.themeService.isDark;

  /**
   * Estado del sidebar (móvil)
   */
  isSidebarOpen = false;

  /**
   * Items del menú lateral
   * Los primeros 3 son accesibles por todos
   * Los demás solo por administradores
   */
  menuItems: MenuItem[] = [
    { icon: '📊', label: 'Dashboard', route: '/dashboard' },
    { icon: '📦', label: 'Pedidos', route: '/orders' },
    { icon: '🌐', label: 'API Demo', route: '/api-demo' },
    { icon: '👥', label: 'Usuarios', route: '/users', adminOnly: true },
    { icon: '📈', label: 'Reportes', route: '/reports', adminOnly: true },
    { icon: '⚙️', label: 'Configuración', route: '/settings', adminOnly: true },
  ];

  /**
   * Filtra los items del menú según el rol del usuario
   */
  get visibleMenuItems(): MenuItem[] {
    if (this.isAdmin()) {
      return this.menuItems;
    }
    // Usuario normal solo ve los primeros 3 items
    return this.menuItems.filter((item) => !item.adminOnly);
  }

  /**
   * Toggle del tema oscuro/claro
   */
  toggleTheme(): void {
    this.themeService.toggle();
  }

  /**
   * Toggle del sidebar (móvil)
   */
  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  /**
   * Cierra el sidebar
   */
  closeSidebar(): void {
    this.isSidebarOpen = false;
  }

  /**
   * Cerrar sesión
   */
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
