import type { IPokemon } from "../entities/Pokemon";
import type { ModalRepository } from "../repository/ModalRepository";
import type { PokemonRepository } from "../repository/PokemonRepository";

export class ModalController{

  constructor(
    private readonly view: ModalRepository,
    private readonly repo: PokemonRepository
  ){}

  edit(entite: IPokemon): Promise<{ok: boolean, data: IPokemon } | {ok: boolean, content: string }>{
    return new Promise(resolve =>{
      this.view.render(entite);
      this.view.onSave((data) => {
        this.view.close();
        const response = this.repo.update(data);
        resolve(response)
      })
      this.view.onClose(() => {
        this.view.close();
        resolve({ok: false, content: 'fermer'})
      })
      this.view.open();
    })
  }
}