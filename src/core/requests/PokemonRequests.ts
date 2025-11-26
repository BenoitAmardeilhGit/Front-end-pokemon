import type { IPokemon } from "../entities/Pokemon";
import type { PokemonRepository } from "../repository/PokemonRepository";

export class PokemonRequests implements PokemonRepository{

  constructor(){}

  /**
   * Ajoute un nouveau Pokémon via l’API distante.
   * @param pokemon Les données du Pokémon à ajouter au format IPokemon.
   * @returns 
   */
  async add(pokemon: IPokemon): Promise<void> {
    const response = await fetch('http://localhost:3000/api/pokemons', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pokemon)
    });
    if(!response.ok)
      throw new Error('Erreur')

    return response.json();
  }

  async update(pokemon: IPokemon): Promise<{ok: boolean, data: IPokemon}> {
    const response = await fetch(`http://localhost:3000/api/pokemons/${pokemon.id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pokemon)
    });

    if(!response.ok)
      throw new Error('Erreur dans Update');

    return response.json();
  }

  async delete(pokemon: IPokemon): Promise<void> {
    return
  }

  async get(id: string): Promise<{message: string, data: IPokemon}> {
    const response = await fetch(`http://localhost:3000/api/pokemons/${id}`, {
      method: 'GET'
    })
    if(!response.ok)
      throw new Error('Erreur');

    return response.json()
  }

  async getAll(): Promise<{message: string, data: IPokemon[]}> {
    const response = await fetch('http://localhost:3000/api/pokemons');
    if(!response.ok)
      throw new Error('Erreur')

    return response.json();
  }
}