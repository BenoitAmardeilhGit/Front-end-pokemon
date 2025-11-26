import { Pokemon, type IPokemon } from "../entities/Pokemon";
import type { PokemonRepository } from "../repository/PokemonRepository";

export class PokemonService{

  constructor(private readonly repo: PokemonRepository){}

  async createPokemons(): Promise<Pokemon[]>{
    const response: IPokemon[] = (await this.repo.getAll()).data;
    const pokemons: Pokemon[] = response.map(resp => new Pokemon(resp))
    return pokemons;
  }

  async createPokemon(id: string): Promise<Pokemon>{
    const response: IPokemon = (await this.repo.get(id)).data
    const pokemon: Pokemon = new Pokemon(response)
    return pokemon;
  }
}