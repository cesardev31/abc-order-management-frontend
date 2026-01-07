import { Injectable, signal, computed } from '@angular/core';
import { User, UserRole, UserStatus, CreateUserDTO, UpdateUserDTO } from '../models/user.model';

/**
 * Datos mock iniciales de usuarios
 */
const INITIAL_MOCK_USERS: User[] = [
  {
    id: 'u1',
    username: 'admin',
    email: 'admin@abc.com',
    role: 'admin',
    status: 'active',
    phone: '+1 (555) 123-4567',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'u2',
    username: 'usuario',
    email: 'user@abc.com',
    role: 'user',
    status: 'active',
    phone: '+1 (555) 987-6543',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'u3',
    username: 'lrodriguez',
    email: 'laura.r@example.com',
    role: 'user',
    status: 'inactive',
    phone: '+1 (555) 456-7890',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-10'),
  },
  {
    id: 'u4',
    username: 'cgarcia',
    email: 'carlos.g@example.com',
    role: 'admin',
    status: 'suspended',
    phone: '+1 (555) 111-2233',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-03-05'),
  },
  {
    id: 'u5',
    username: 'amartinez',
    email: 'ana.m@example.com',
    role: 'user',
    status: 'active',
    phone: '+1 (555) 999-8888',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01'),
  },
];

@Injectable({
  providedIn: 'root',
})
export class UserService {
  /**
   * Estado de los usuarios usando signals
   */
  private readonly _users = signal<User[]>([...INITIAL_MOCK_USERS]);
  private readonly _isLoading = signal(false);
  private readonly _filter = signal({ search: '', role: 'all' as UserRole | 'all' });

  /**
   * Exponer señales de solo lectura
   */
  readonly users = this._users.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();
  readonly filter = this._filter.asReadonly();

  /**
   * Usuarios filtrados dinámicamente
   */
  readonly filteredUsers = computed(() => {
    const users = this._users();
    const { search, role } = this._filter();

    return users.filter((user) => {
      const matchesSearch =
        user.username.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole = role === 'all' || user.role === role;

      return matchesSearch && matchesRole;
    });
  });

  /**
   * Estadísticas de usuarios
   */
  readonly stats = computed(() => {
    const users = this._users();
    return {
      total: users.length,
      active: users.filter((u) => u.status === 'active').length,
      inactive: users.filter((u) => u.status === 'inactive').length,
      admins: users.filter((u) => u.role === 'admin').length,
    };
  });

  /**
   * Métodos CRUD
   */
  async addUser(data: CreateUserDTO): Promise<User> {
    this._isLoading.set(true);
    await new Promise((r) => setTimeout(r, 600)); // Simular red

    const newUser: User = {
      ...data,
      id: `u${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this._users.update((users) => [newUser, ...users]);
    this._isLoading.set(false);
    return newUser;
  }

  async updateUser(id: string, data: UpdateUserDTO): Promise<User> {
    this._isLoading.set(true);
    await new Promise((r) => setTimeout(r, 600));

    let updatedUser: User | undefined;

    this._users.update((users) =>
      users.map((u) => {
        if (u.id === id) {
          updatedUser = { ...u, ...data, updatedAt: new Date() };
          return updatedUser;
        }
        return u;
      })
    );

    this._isLoading.set(false);
    if (!updatedUser) throw new Error('Usuario no encontrado');
    return updatedUser;
  }

  async deleteUser(id: string): Promise<void> {
    this._isLoading.set(true);
    await new Promise((r) => setTimeout(r, 600));
    this._users.update((users) => users.filter((u) => u.id !== id));
    this._isLoading.set(false);
  }

  setSearchFilter(search: string): void {
    this._filter.update((f) => ({ ...f, search }));
  }

  setRoleFilter(role: UserRole | 'all'): void {
    this._filter.update((f) => ({ ...f, role }));
  }
}
