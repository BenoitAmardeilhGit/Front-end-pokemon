import type { IPokemon, Pokemon } from "../../core/entities/Pokemon";
import { initRouter } from "../../core/Router/Routes";
import { createModal } from "../../core/use-cases/CreateModal";

export class PokemonsListView{

  constructor(private readonly pokemons: Pokemon[]){}

  render(){
    let div = document.createElement('div');
    div.id = "container-table"

    /**
     * --- HEADER ---
     */

    let head: string = `<tr>` + (Object.keys(this.pokemons[0].toObject()) as Array<keyof IPokemon>)
    .filter(key => (key !== 'description' && key !== 'taille' && key !== 'poids'))
    .map((key) => {
      return `<th>${key}</th>`
    }).join('') + `</tr>`;

    div.innerHTML = `
      <div>
        <table>
          <thead> ${head} </thead>
          <tbody> </tbody>
        </table>
      </div>
    `;

    /**
     * --- BODY ---
     */
    this.pokemons.forEach(pokemon => {
      const entry = new Entry(pokemon);
      div.querySelector('tbody')?.append(entry.element)
    })

    return div
  }
}

class Entry{

  #element: HTMLElement;

  constructor(pokemon: Pokemon){
    const tr = document.createElement('tr');

    tr.innerHTML = (Object.keys(pokemon.toObject()) as Array<keyof IPokemon>)
    .filter(key => (key !== 'description' && key !== 'taille' && key !== 'poids'))
    .map(key => {
      let html = ``;
      if(key === 'picture') html = `<td> <img src="${pokemon[key]}"/> </td>`
      else html = `<td> ${pokemon[key]} </td>`
      return html
    }).join('')

    tr.addEventListener('click', (e) => {
      initRouter(`/pokemon/${pokemon.id}`)
    })

    this.#element = tr;
  }

  get element(){
    return this.#element;
  }

}