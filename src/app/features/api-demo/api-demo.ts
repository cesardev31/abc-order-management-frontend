import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Pokemon {
  name: string;
  url: string;
}

interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
}

@Component({
  selector: 'app-api-demo',
  standalone: true,
  imports: [],
  templateUrl: './api-demo.html',
  styleUrl: './api-demo.css',
})
export class ApiDemoComponent implements OnInit {
  private readonly http = inject(HttpClient);

  /**
   * Estado de la carga
   */
  readonly isLoading = signal(true);
  readonly error = signal<string | null>(null);

  /**
   * Lista de Pokémon
   */
  readonly pokemonList = signal<PokemonDetail[]>([]);

  /**
   * Pokémon seleccionado para ver detalles
   */
  readonly selectedPokemon = signal<PokemonDetail | null>(null);

  /**
   * Paginación
   */
  readonly currentPage = signal(1);
  readonly itemsPerPage = 12;

  ngOnInit(): void {
    this.loadPokemon();
  }

  /**
   * Carga la lista de Pokémon desde la API
   */
  async loadPokemon(): Promise<void> {
    this.isLoading.set(true);
    this.error.set(null);

    const offset = (this.currentPage() - 1) * this.itemsPerPage;

    this.http
      .get<{ results: Pokemon[] }>(
        `https://pokeapi.co/api/v2/pokemon?limit=${this.itemsPerPage}&offset=${offset}`
      )
      .subscribe({
        next: async (response) => {
          try {
            // Obtener detalles de cada Pokémon
            const detailPromises = response.results.map((pokemon) =>
              this.http.get<PokemonDetail>(pokemon.url).toPromise()
            );

            const details = await Promise.all(detailPromises);
            this.pokemonList.set(details.filter((p): p is PokemonDetail => p !== undefined));
          } catch (err) {
            this.error.set('Error al cargar detalles de Pokémon');
          } finally {
            this.isLoading.set(false);
          }
        },
        error: () => {
          this.error.set('Error al conectar con la API de Pokémon');
          this.isLoading.set(false);
        },
      });
  }

  /**
   * Selecciona un Pokémon para ver detalles
   */
  selectPokemon(pokemon: PokemonDetail): void {
    this.selectedPokemon.set(pokemon);
  }

  /**
   * Cierra el modal de detalles
   */
  closeDetails(): void {
    this.selectedPokemon.set(null);
  }

  /**
   * Cambia de página
   */
  goToPage(page: number): void {
    if (page < 1) return;
    this.currentPage.set(page);
    this.loadPokemon();
  }

  /**
   * Obtiene el color del tipo de Pokémon
   */
  getTypeColor(type: string): string {
    const colors: Record<string, string> = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC',
    };
    return colors[type] || '#777777';
  }

  /**
   * Capitaliza un texto
   */
  capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}
