import { Injectable, signal, computed } from '@angular/core';
import { Order, OrderItem, OrderStatus, OrderFilter } from '../models/order.model';

/**
 * Datos mock de pedidos
 */
const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Juan Pérez',
    customerEmail: 'juan.perez@email.com',
    items: [
      { id: '1', name: 'Laptop HP 15"', quantity: 1, unitPrice: 899.99 },
      { id: '2', name: 'Mouse inalámbrico', quantity: 2, unitPrice: 25.0 },
    ],
    status: 'delivered',
    total: 949.99,
    createdAt: new Date('2024-01-07T10:30:00'),
    updatedAt: new Date('2024-01-07T14:00:00'),
  },
  {
    id: 'ORD-002',
    customerName: 'María García',
    customerEmail: 'maria.garcia@email.com',
    items: [
      { id: '3', name: 'Monitor 27" 4K', quantity: 1, unitPrice: 450.0 },
      { id: '4', name: 'Cable HDMI', quantity: 1, unitPrice: 15.0 },
    ],
    status: 'shipped',
    total: 465.0,
    createdAt: new Date('2024-01-06T16:45:00'),
    updatedAt: new Date('2024-01-07T09:00:00'),
  },
  {
    id: 'ORD-003',
    customerName: 'Carlos López',
    customerEmail: 'carlos.lopez@email.com',
    items: [
      { id: '5', name: 'Teclado mecánico RGB', quantity: 1, unitPrice: 120.0 },
      { id: '6', name: 'Mousepad XL', quantity: 1, unitPrice: 35.0 },
      { id: '7', name: 'Webcam HD', quantity: 1, unitPrice: 89.0 },
    ],
    status: 'processing',
    total: 244.0,
    createdAt: new Date('2024-01-07T08:15:00'),
    updatedAt: new Date('2024-01-07T08:15:00'),
  },
  {
    id: 'ORD-004',
    customerName: 'Ana Martínez',
    customerEmail: 'ana.martinez@email.com',
    items: [{ id: '8', name: 'Auriculares Bluetooth', quantity: 1, unitPrice: 179.0 }],
    status: 'pending',
    total: 179.0,
    createdAt: new Date('2024-01-07T12:00:00'),
    updatedAt: new Date('2024-01-07T12:00:00'),
  },
  {
    id: 'ORD-005',
    customerName: 'Pedro Sánchez',
    customerEmail: 'pedro.sanchez@email.com',
    items: [
      { id: '9', name: 'SSD 1TB NVMe', quantity: 2, unitPrice: 120.0 },
      { id: '10', name: 'RAM 16GB DDR5', quantity: 2, unitPrice: 85.0 },
    ],
    status: 'pending',
    total: 410.0,
    createdAt: new Date('2024-01-07T11:30:00'),
    updatedAt: new Date('2024-01-07T11:30:00'),
  },
  {
    id: 'ORD-006',
    customerName: 'Laura Rodríguez',
    customerEmail: 'laura.rodriguez@email.com',
    items: [
      { id: '11', name: 'Impresora láser', quantity: 1, unitPrice: 299.0 },
      { id: '12', name: 'Tóner negro', quantity: 3, unitPrice: 45.0 },
    ],
    status: 'cancelled',
    total: 434.0,
    createdAt: new Date('2024-01-05T09:00:00'),
    updatedAt: new Date('2024-01-06T10:30:00'),
  },
  {
    id: 'ORD-007',
    customerName: 'Miguel Torres',
    customerEmail: 'miguel.torres@email.com',
    items: [
      { id: '13', name: 'Tablet 10"', quantity: 1, unitPrice: 350.0 },
      { id: '14', name: 'Funda protectora', quantity: 1, unitPrice: 29.0 },
      { id: '15', name: 'Stylus pen', quantity: 1, unitPrice: 49.0 },
    ],
    status: 'delivered',
    total: 428.0,
    createdAt: new Date('2024-01-04T14:20:00'),
    updatedAt: new Date('2024-01-06T16:00:00'),
  },
  {
    id: 'ORD-008',
    customerName: 'Carmen Díaz',
    customerEmail: 'carmen.diaz@email.com',
    items: [{ id: '16', name: 'Smartphone 128GB', quantity: 1, unitPrice: 699.0 }],
    status: 'processing',
    total: 699.0,
    createdAt: new Date('2024-01-07T07:45:00'),
    updatedAt: new Date('2024-01-07T10:00:00'),
  },
];

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  /**
   * Lista de pedidos
   */
  private readonly _orders = signal<Order[]>([...MOCK_ORDERS]);

  /**
   * Filtro actual
   */
  private readonly _filter = signal<OrderFilter>({ status: 'all', search: '' });

  /**
   * Pedido seleccionado para ver detalles
   */
  private readonly _selectedOrder = signal<Order | null>(null);

  /**
   * Estado de carga
   */
  private readonly _isLoading = signal(false);

  /**
   * Todos los pedidos
   */
  readonly orders = this._orders.asReadonly();

  /**
   * Filtro actual
   */
  readonly filter = this._filter.asReadonly();

  /**
   * Pedido seleccionado
   */
  readonly selectedOrder = this._selectedOrder.asReadonly();

  /**
   * Estado de carga
   */
  readonly isLoading = this._isLoading.asReadonly();

  /**
   * Pedidos filtrados
   */
  readonly filteredOrders = computed(() => {
    const orders = this._orders();
    const filter = this._filter();

    return orders.filter((order) => {
      // Filtrar por estado
      if (filter.status && filter.status !== 'all' && order.status !== filter.status) {
        return false;
      }

      // Filtrar por búsqueda
      if (filter.search) {
        const searchLower = filter.search.toLowerCase();
        return (
          order.id.toLowerCase().includes(searchLower) ||
          order.customerName.toLowerCase().includes(searchLower) ||
          order.customerEmail.toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  });

  /**
   * Estadísticas de pedidos
   */
  readonly stats = computed(() => {
    const orders = this._orders();
    return {
      total: orders.length,
      pending: orders.filter((o) => o.status === 'pending').length,
      processing: orders.filter((o) => o.status === 'processing').length,
      shipped: orders.filter((o) => o.status === 'shipped').length,
      delivered: orders.filter((o) => o.status === 'delivered').length,
      cancelled: orders.filter((o) => o.status === 'cancelled').length,
      totalRevenue: orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.total, 0),
    };
  });

  /**
   * Actualiza el filtro
   */
  setFilter(filter: Partial<OrderFilter>): void {
    this._filter.update((current) => ({ ...current, ...filter }));
  }

  /**
   * Selecciona un pedido para ver detalles
   */
  selectOrder(order: Order | null): void {
    this._selectedOrder.set(order);
  }

  /**
   * Obtiene un pedido por ID
   */
  getOrderById(id: string): Order | undefined {
    return this._orders().find((o) => o.id === id);
  }

  /**
   * Actualiza el estado de un pedido
   */
  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<boolean> {
    this._isLoading.set(true);

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500));

    const orderIndex = this._orders().findIndex((o) => o.id === orderId);
    if (orderIndex === -1) {
      this._isLoading.set(false);
      return false;
    }

    this._orders.update((orders) => {
      const updated = [...orders];
      updated[orderIndex] = {
        ...updated[orderIndex],
        status,
        updatedAt: new Date(),
      };
      return updated;
    });

    // Actualizar pedido seleccionado si es el mismo
    if (this._selectedOrder()?.id === orderId) {
      this._selectedOrder.set(this.getOrderById(orderId) ?? null);
    }

    this._isLoading.set(false);
    return true;
  }

  /**
   * Crea un nuevo pedido
   */
  async createOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    this._isLoading.set(true);

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500));

    const newOrder: Order = {
      ...order,
      id: `ORD-${String(this._orders().length + 1).padStart(3, '0')}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this._orders.update((orders) => [newOrder, ...orders]);
    this._isLoading.set(false);

    return newOrder;
  }

  /**
   * Elimina un pedido
   */
  async deleteOrder(orderId: string): Promise<boolean> {
    this._isLoading.set(true);

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500));

    this._orders.update((orders) => orders.filter((o) => o.id !== orderId));

    if (this._selectedOrder()?.id === orderId) {
      this._selectedOrder.set(null);
    }

    this._isLoading.set(false);
    return true;
  }
}
