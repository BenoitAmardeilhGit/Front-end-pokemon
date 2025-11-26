import type { IPokemon } from "../entities/Pokemon";

export interface PokemonRepository {
  /**
   * Ajoute un nouveau Pokémon dans le système de persistance.
   * @param pokemon - Les données du Pokémon à ajouter.
   * @throws Peut lever une erreur si un Pokémon avec le même identifiant existe déjà.
   */
  add(pokemon: IPokemon): Promise<void>;

  /**
   * Met à jour les données d’un Pokémon existant.
   * @param props - Les nouvelles données du Pokémon.
   * @throws Peut lever une erreur si le Pokémon n’existe pas.
   */
  update(props: IPokemon): Promise<{ok: boolean, data: IPokemon }>;

  /**
   * Supprime un Pokémon du système de persistance.
   * @param pokemon - Le Pokémon à supprimer.
   * @throws Peut lever une erreur si le Pokémon n’existe pas.
   */
  delete(pokemon: IPokemon): Promise<void>;

  /**
   * Récupère un Pokémon spécifique via son id.
   * @returns Le Pokémon correspondant
   */
  get(id: string): Promise<{message: string, data: IPokemon}>;

  /**
   * Récupère la liste complète de tous les Pokémon.
   * @returns Un tableau contenant tous les Pokémon.
   */
  getAll(): Promise<{message: string, data: IPokemon[]}>;
}