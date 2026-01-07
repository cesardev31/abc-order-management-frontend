import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../core/services/order.service';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class ReportsComponent {
  private readonly orderService = inject(OrderService);
  private readonly userService = inject(UserService);

  // Estadísticas básicas
  readonly orderStats = this.orderService.stats;
  readonly userStats = this.userService.stats;

  // KPIs dinámicos
  readonly kpis = computed(() => [
    {
      label: 'Ingresos Totales',
      value: this.orderStats().totalRevenue,
      icon: '💰',
      color: 'success',
    },
    { label: 'Pedidos Totales', value: this.orderStats().total, icon: '📦', color: 'primary' },
    { label: 'Usuarios Activos', value: this.userStats().active, icon: '👥', color: 'info' },
    { label: 'Tasa de Conversión', value: '4.2%', icon: '📈', color: 'warning' },
  ]);

  // Datos para gráficos de barras CSS
  readonly monthlyPerformance = [
    { month: 'Ene', value: 65, label: '$6.5k' },
    { month: 'Feb', value: 45, label: '$4.5k' },
    { month: 'Mar', value: 85, label: '$8.5k' },
    { month: 'Abr', value: 70, label: '$7.0k' },
    { month: 'May', value: 95, label: '$9.5k' },
    { month: 'Jun', value: 80, label: '$8.0k' },
  ];

  readonly categoriesData = [
    { name: 'Electrónica', percentage: 40, color: 'var(--color-primary-500)' },
    { name: 'Ropa', percentage: 25, color: 'var(--color-success-500)' },
    { name: 'Hogar', percentage: 20, color: 'var(--color-warning-500)' },
    { name: 'Libros', percentage: 15, color: 'var(--color-error-500)' },
  ];

  readonly topProducts = [
    { name: 'Smartphone Pro Max', sales: 124, revenue: 124000, growth: '+12%' },
    { name: 'Auriculares Wireless', sales: 85, revenue: 12750, growth: '+5%' },
    { name: 'Teclado Mecánico RGB', sales: 64, revenue: 9600, growth: '+18%' },
    { name: 'Monitor 4K 27"', sales: 42, revenue: 21000, growth: '-2%' },
  ];
}
