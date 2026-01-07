import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../core/services/user.service';
import { User, UserRole, UserStatus, CreateUserDTO } from '../../../core/models/user.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class UsersComponent {
  private readonly userService = inject(UserService);

  // Signals para el estado de la UI
  readonly users = this.userService.filteredUsers;
  readonly isLoading = this.userService.isLoading;
  readonly stats = this.userService.stats;
  readonly filter = this.userService.filter;

  readonly isModalOpen = signal(false);
  readonly isEditing = signal(false);
  readonly selectedUserId = signal<string | null>(null);

  // Modelo para el formulario
  userModel: CreateUserDTO = this.getEmptyUserModel();

  /**
   * Manejadores de filtros
   */
  onSearchChange(search: string): void {
    this.userService.setSearchFilter(search);
  }

  onRoleFilterChange(role: string): void {
    this.userService.setRoleFilter(role as UserRole | 'all');
  }

  /**
   * Acciones de usuario
   */
  openAddModal(): void {
    this.isEditing.set(false);
    this.selectedUserId.set(null);
    this.userModel = this.getEmptyUserModel();
    this.isModalOpen.set(true);
  }

  openEditModal(user: User): void {
    this.isEditing.set(true);
    this.selectedUserId.set(user.id);
    this.userModel = {
      username: user.username,
      email: user.email,
      role: user.role,
      status: user.status,
      phone: user.phone,
      avatar: user.avatar,
    };
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }

  async saveUser(): Promise<void> {
    try {
      if (this.isEditing() && this.selectedUserId()) {
        await this.userService.updateUser(this.selectedUserId()!, this.userModel);
      } else {
        await this.userService.addUser(this.userModel);
      }
      this.closeModal();
    } catch (error) {
      console.error('Error saving user:', error);
      alert('Error al guardar el usuario');
    }
  }

  async deleteUser(id: string): Promise<void> {
    if (confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      await this.userService.deleteUser(id);
    }
  }

  /**
   * Helpers de visualización
   */
  getStatusLabel(status: UserStatus): string {
    const labels: Record<UserStatus, string> = {
      active: 'Activo',
      inactive: 'Inactivo',
      suspended: 'Suspendido',
    };
    return labels[status];
  }

  getStatusClass(status: UserStatus): string {
    const classes: Record<UserStatus, string> = {
      active: 'status-active',
      inactive: 'status-inactive',
      suspended: 'status-suspended',
    };
    return classes[status];
  }

  private getEmptyUserModel(): CreateUserDTO {
    return {
      username: '',
      email: '',
      role: 'user',
      status: 'active',
      phone: '',
    };
  }
}
