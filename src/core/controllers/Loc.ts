/**
 * Centraliser les instances dans un Loc.ts, afin de plus jamais instancier PokemonService ou PokemonController 
 * à la main dans les routes.
 */

import { PokemonRequests } from "../requests/PokemonRequests";
import { PokemonService } from "../services/PokemonService";
import { PokemonController } from "./PokemonController";

const pokemonRequests = new PokemonRequests();
const pokemonService = new PokemonService(pokemonRequests);
const pokemonController = new PokemonController(pokemonService);

/**
 * Avec as const 
 * type = { readonly pokemonController: PokemonController }
 * plus précis : aucune propriété ne peut être réassignée
 * 
 * Sans as const 
 * type = { pokemonController: PokemonController }
 * les propriétés sont modifiables
 */
export const Loc = {
  pokemonController
} as const;
