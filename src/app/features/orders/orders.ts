import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService, Order, OrderStatus } from '../../core';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class OrdersComponent {
  private readonly orderService = inject(OrderService);

  /**
   * Señales que vienen del servicio
   */
  readonly orders = this.orderService.filteredOrders;
  readonly isLoading = this.orderService.isLoading;
  readonly filter = this.orderService.filter;
  readonly stats = this.orderService.stats;
  readonly selectedOrder = this.orderService.selectedOrder;

  /**
   * Término de búsqueda local para el input
   */
  searchTerm = '';

  /**
   * Opciones de estados para el filtro
   */
  statusOptions: { label: string; value: OrderStatus | 'all' }[] = [
    { label: 'Todos', value: 'all' },
    { label: 'Pendiente', value: 'pending' },
    { label: 'Procesando', value: 'processing' },
    { label: 'Enviado', value: 'shipped' },
    { label: 'Entregado', value: 'delivered' },
    { label: 'Cancelado', value: 'cancelled' },
  ];

  /**
   * Maneja el cambio de búsqueda con un pequeño retraso
   */
  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm = value;
    this.orderService.setFilter({ search: value });
  }

  /**
   * Maneja el cambio de filtro por estado
   */
  onStatusFilterChange(status: OrderStatus | 'all'): void {
    this.orderService.setFilter({ status });
  }

  /**
   * Abre los detalles de un pedido
   */
  viewDetails(order: Order): void {
    this.orderService.selectOrder(order);
  }

  /**
   * Cierra el modal de detalles
   */
  closeDetails(): void {
    this.orderService.selectOrder(null);
  }

  /**
   * Actualiza el estado de un pedido desde los detalles
   */
  async updateStatus(orderId: string, status: OrderStatus): Promise<void> {
    await this.orderService.updateOrderStatus(orderId, status);
  }

  /**
   * Elimina un pedido
   */
  async deleteOrder(orderId: string): Promise<void> {
    if (confirm('¿Estás seguro de que deseas eliminar este pedido?')) {
      await this.orderService.deleteOrder(orderId);
    }
  }

  /**
   * Obtiene la clase CSS para el badge de estado
   */
  getStatusClass(status: OrderStatus): string {
    const classes: Record<OrderStatus, string> = {
      pending: 'badge-warning',
      processing: 'badge-info',
      shipped: 'badge-primary',
      delivered: 'badge-success',
      cancelled: 'badge-error',
    };
    return classes[status] || 'badge-primary';
  }

  /**
   * Traduce el estado a español
   */
  getStatusLabel(status: OrderStatus): string {
    const labels: Record<OrderStatus, string> = {
      pending: 'Pendiente',
      processing: 'Procesando',
      shipped: 'Enviado',
      delivered: 'Entregado',
      cancelled: 'Cancelado',
    };
    return labels[status] || status;
  }
}
