/**
 * Modelo de usuario para la aplicación
 */
export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  phone?: string;
  avatar?: string;
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Roles de usuario disponibles
 */
export type UserRole = 'admin' | 'user';

/**
 * Estados posibles de un usuario
 */
export type UserStatus = 'active' | 'inactive' | 'suspended';

/**
 * Interface para crear un nuevo usuario
 */
export type CreateUserDTO = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Interface para actualizar un usuario existente
 */
export type UpdateUserDTO = Partial<CreateUserDTO>;

/**
 * Credenciales para el login
 */
export interface LoginCredentials {
  username: string;
  password: string;
}

/**
 * Respuesta de autenticación
 */
export interface AuthResponse {
  user: User;
  token: string;
}

/**
 * Estado de autenticación
 */
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
