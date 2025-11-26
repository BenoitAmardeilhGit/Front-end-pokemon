import type { IPokemon, Pokemon } from "../../core/entities/Pokemon";
import { initRouter } from "../../core/Router/Routes";
import { createModal } from "../../core/use-cases/CreateModal";

export class PokemonView{

  constructor(private readonly pokemon: Pokemon){}

  render(){
    let div = document.createElement('div');
    div.id = "container"
    div.innerHTML = `
      <div id="buttons_information">
        <button id="return">Retour</button>
        <button id="modify">Modifier</button>
        <p>Identifiant : ${this.pokemon.id}</p>
      </div>

      <div id="pokemon-view-container">

        <div id="pokemon-title">
          <h1>${this.pokemon.name}</h1>
          <div>
            <img src="${this.pokemon.picture}"/>
          </div>
        </div>

        <div id="pokemon-informations"/>
          <div id="pokemon-description">
            <h2> Description </h2>
            <div id="description">
              ${this.pokemon.description}
            </div>
          </div>

          <div id="pokemon-types">
            <h2> Types </h2>
            <div></div>
          </div>

          <div id="pokemon-stats">
            <h2> Statistiques </h2>
            <div id="stats">
              <ul>
                <li>hp</li>
                <li>${this.pokemon.hp}</li>
              </ul>
              <ul>
                <li>cp</li>
                <li>${this.pokemon.cp}</li>
              </ul>
              <ul>
                <li>taille</li>
                <li>${this.pokemon.taille}</li>
              </ul>
              <ul>
                <li>poids</li>
                <li>${this.pokemon.poids}</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    `;

    const types = this.pokemon.types.map(type => {
      const p = document.createElement('p');
      p.id = type;
      p.classList.add('type')
      p.innerHTML = type;
      return p;
    })

    const node = div.querySelector('#pokemon-types > div');
    if(node)  node.append(...types)

    const buttonReturn = div.querySelector('#buttons_information #return');
    if(buttonReturn)  buttonReturn.addEventListener('click', () => { initRouter('/pokemons') })

    const buttonModify = div.querySelector('#buttons_information #modify');
    if(buttonModify)  buttonModify.addEventListener('click', this.openModal.bind(this, this.pokemon.toObject()))

    return div
  }

  openModal = (pokemon: IPokemon) => {
    const modal = createModal();
    modal.edit(pokemon).then(response => {
      if(response.ok)
        initRouter(`/pokemon/${(response as {ok: boolean, data: IPokemon}).data.id}`)
    })
  }
}