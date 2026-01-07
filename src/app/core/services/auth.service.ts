import { Injectable, signal, computed } from '@angular/core';
import { User, UserRole, LoginCredentials, AuthState } from '../models/user.model';

/**
 * Usuarios simulados para la autenticación mock
 */
const MOCK_USERS: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@abc.com',
    role: 'admin',
    status: 'active',
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    username: 'usuario',
    email: 'usuario@abc.com',
    role: 'user',
    status: 'active',
    createdAt: new Date('2024-01-15'),
  },
];

/**
 * Contraseña mock para todos los usuarios
 */
const MOCK_PASSWORD = '123456';

/**
 * Clave para almacenar el estado de autenticación en localStorage
 */
const AUTH_STORAGE_KEY = 'abc_auth_state';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  /**
   * Estado interno de autenticación usando signals
   */
  private readonly _authState = signal<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  });

  /**
   * Signal computado para el usuario actual
   */
  readonly currentUser = computed(() => this._authState().user);

  /**
   * Signal computado para verificar si está autenticado
   */
  readonly isAuthenticated = computed(() => this._authState().isAuthenticated);

  /**
   * Signal computado para el estado de carga
   */
  readonly isLoading = computed(() => this._authState().isLoading);

  /**
   * Signal computado para el rol del usuario
   */
  readonly userRole = computed(() => this._authState().user?.role ?? null);

  /**
   * Signal computado para verificar si es administrador
   */
  readonly isAdmin = computed(() => this._authState().user?.role === 'admin');

  constructor() {
    this.loadFromStorage();
  }

  /**
   * Carga el estado de autenticación desde localStorage
   */
  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.user) {
          this._authState.set({
            user: parsed.user,
            isAuthenticated: true,
            isLoading: false,
          });
        }
      }
    } catch (error) {
      console.error('Error loading auth state from storage:', error);
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }

  /**
   * Guarda el estado de autenticación en localStorage
   */
  private saveToStorage(user: User | null): void {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user }));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }

  /**
   * Simula el inicio de sesión con credenciales
   * @param credentials Credenciales del usuario
   * @returns Promise con el resultado del login
   */
  async login(credentials: LoginCredentials): Promise<{ success: boolean; error?: string }> {
    this._authState.update((state) => ({ ...state, isLoading: true }));

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 800));

    const user = MOCK_USERS.find((u) => u.username === credentials.username);

    if (!user) {
      this._authState.update((state) => ({ ...state, isLoading: false }));
      return { success: false, error: 'Usuario no encontrado' };
    }

    if (credentials.password !== MOCK_PASSWORD) {
      this._authState.update((state) => ({ ...state, isLoading: false }));
      return { success: false, error: 'Contraseña incorrecta' };
    }

    this._authState.set({
      user,
      isAuthenticated: true,
      isLoading: false,
    });

    this.saveToStorage(user);
    return { success: true };
  }

  /**
   * Cierra la sesión del usuario
   */
  logout(): void {
    this._authState.set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
    this.saveToStorage(null);
  }

  /**
   * Verifica si el usuario tiene un rol específico
   * @param role Rol a verificar
   */
  hasRole(role: UserRole): boolean {
    return this._authState().user?.role === role;
  }

  /**
   * Verifica si el usuario tiene acceso a una ruta basado en su rol
   * @param requiredRole Rol requerido para acceder
   */
  canAccess(requiredRole?: UserRole): boolean {
    const user = this._authState().user;
    if (!user) return false;
    if (!requiredRole) return true;
    if (user.role === 'admin') return true; // Admin tiene acceso a todo
    return user.role === requiredRole;
  }
}
