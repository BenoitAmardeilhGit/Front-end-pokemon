import { Pokemon } from "../entities/Pokemon";
import type { PokemonService } from "../services/PokemonService";

export class PokemonController{

  constructor(private readonly pokemonService: PokemonService){}

  async all(): Promise<Pokemon[]>{
    return this.pokemonService.createPokemons()
  }

  async one(id: string): Promise<Pokemon>{
    return this.pokemonService.createPokemon(id)
  }
}