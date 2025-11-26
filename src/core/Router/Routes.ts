import { PokemonsListView } from "../../ui/pages/PokemonsListView";
import { PokemonView } from "../../ui/pages/PokemonView";
import { Loc } from "../controllers/Loc";



export interface IRoute{
  path: RegExp,
  handler: (url:string) => Promise<void>
}

/**
 * Table de routage de l’application.
 * Chaque entrée associée à une expression régulière possède un « handler » asynchrone
 * chargé de construire et d’injecter le contenu correspondant dans l’élément
 * `<app-list>`.
 */
export const routes: IRoute[] = [
  /**
   * Route racine « / »
   * Affiche une simple bannière d’accueil.
   */
  {
    path: /^\/$/, 
    handler: async (url) => {
      const div = document.createElement('div');
      div.innerHTML = '<h1>Accueil</h1>';
      (document.querySelector('app-list') as HTMLElement).innerHTML = '';
      (document.querySelector('app-list') as HTMLElement).append(div)
    }
  },

  /**
   * Route « /pokemon/:id »
   * :id – nombre entier capturé par le groupe (\d+)
   * TODO : utiliser l’ID capturé pour afficher le détail du Pokémon.
   */ 
  {
    path: /^\/pokemon\/(\d+)$/, 
    handler: async (url) => {
      const id = url.match(/^\/pokemon\/(\d+)$/)![1];
      const pokemonView = new PokemonView(await Loc.pokemonController.one(id))
      const node = pokemonView.render();
      (document.querySelector('app-list') as HTMLElement).innerHTML = '';
      (document.querySelector('app-list') as HTMLElement).append(node)
    }
  },

  /**
   * Route « /pokemons »
   * Récupère l’intégralité de la liste des Pokémon via PokemonController
   * et l’affiche à l’aide de PokemonsListView.
   */
  {
    path: /^\/pokemons$/, 
    handler: async (url) => {
      const pokemonList = new PokemonsListView(await Loc.pokemonController.all());
      const nodes = pokemonList.render();
      (document.querySelector('app-list') as HTMLElement).innerHTML = '';
      (document.querySelector('app-list') as HTMLElement).append(nodes)
    }
  },

  /**
   * Route « /parameters »
   * Page de configuration générale de l’application.
   */
  {
    path: /^\/parameters$/, 
    handler: async (url) => {
      const div = document.createElement('div');
      div.innerHTML = '<h1>Paramètres</h1>';
      (document.querySelector('app-list') as HTMLElement).innerHTML = '';
      (document.querySelector('app-list') as HTMLElement).append(div)
    }
  },
]

export function initRouter(path: string){
  history.pushState({}, '', path)
  for(const route of routes){
    const m = path.match(route.path)
    if(m) route.handler(path)
  }
}