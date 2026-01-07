import { Component, inject } from '@angular/core';
import { AuthService } from '../../core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent {
  private readonly authService = inject(AuthService);

  readonly currentUser = this.authService.currentUser;
  readonly isAdmin = this.authService.isAdmin;

  /**
   * Estadísticas mock para el dashboard
   */
  stats = [
    { icon: '📦', label: 'Pedidos Totales', value: '1,234' },
    { icon: '✅', label: 'Completados', value: '1,089' },
    { icon: '⏳', label: 'Pendientes', value: '145' },
    { icon: '💰', label: 'Ingresos', value: '$45,678' },
  ];

  /**
   * Pedidos recientes mock
   */
  recentOrders = [
    {
      id: 'ORD-001',
      customer: 'Juan Pérez',
      status: 'completed',
      amount: '$150.00',
      date: '2024-01-07',
    },
    {
      id: 'ORD-002',
      customer: 'María García',
      status: 'pending',
      amount: '$89.99',
      date: '2024-01-07',
    },
    {
      id: 'ORD-003',
      customer: 'Carlos López',
      status: 'processing',
      amount: '$234.50',
      date: '2024-01-06',
    },
    {
      id: 'ORD-004',
      customer: 'Ana Martínez',
      status: 'completed',
      amount: '$67.00',
      date: '2024-01-06',
    },
    {
      id: 'ORD-005',
      customer: 'Pedro Sánchez',
      status: 'pending',
      amount: '$445.00',
      date: '2024-01-05',
    },
  ];

  getStatusClass(status: string): string {
    const classes: Record<string, string> = {
      completed: 'badge-success',
      pending: 'badge-warning',
      processing: 'badge-info',
    };
    return classes[status] || 'badge-primary';
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      completed: 'Completado',
      pending: 'Pendiente',
      processing: 'Procesando',
    };
    return labels[status] || status;
  }
}
