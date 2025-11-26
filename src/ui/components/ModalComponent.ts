import type { IPokemon } from "../../core/entities/Pokemon";
import type { ModalRepository } from "../../core/repository/ModalRepository";

export class ModalComponent implements ModalRepository{

  private aside: HTMLElement = document.createElement('aside');
  private saveHandler: Array<(data: any) => void> = [];
  private closeHandler: Array<() => void> = [];
  private pokemon: IPokemon = {} as IPokemon;
  
  constructor(){
    this.aside.id = "modal-update";
    this.aside.classList.add('modal');
    this.aside.innerHTML = `
      <div id="modal-wrapper">

        <div id="title-content">
          <div id="title">
            <h3>Modification</h3>
            <p id="content-id">Identifiant : <span></span></p>
          </div>
          <div id="button-content">
          <svg class="js-close-modal" width="20px" height="20px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z"/>
          </svg>
          </div>
        </div>

        <div id="form-content">
          <div id="scroll">
            <form>
              <div id="content">

              </div>
              <div id="form-buttons-content">
                <button class="js-close-modal">Fermer</button>
                <button id="button-save">Sauvegarder</button>
              </div>
            </form>
          </div>
        </div>

      </div>
    `;

    const save = this.aside.querySelector('#button-save') as HTMLElement;
    save.addEventListener('click', (e) => {
      e.preventDefault()
      const form = this.aside.querySelector('form') as HTMLFormElement;
      const data = this.formDataToPokemon(form);
      this.saveHandler.forEach(f => f(data))
    })
  }

  render(pokemon: IPokemon){
    this.pokemon = pokemon;
    (this.aside.querySelector('#content-id > span') as HTMLSpanElement).innerHTML = pokemon.id?.toString() as string;
    const close = this.aside.querySelector('.js-close-modal') as HTMLElement;
    close.addEventListener('click', this.cancel);
    const formContent = this.aside.querySelector('#content') as HTMLDivElement;
    const inputs = (Object.keys(pokemon) as Array<keyof IPokemon>)
              .filter(key => (key !== 'id' && key !== 'created'))
              .map(key => this.getInput(key, pokemon[key]))
        
    formContent.append(...inputs)
  }

  getInput(key: string, value: string | number | string[]): HTMLDivElement{
    if(!key || !value) throw new Error(`Les propriétés permettant de créer un input sont manquantes`)
    const div = document.createElement('div');
    div.innerHTML = `
      <label for="${key}">${key}</label>
      <input type="text" name="${key}" value="${value}"/>
    `;
    return div;
  }

  open(): void { 
    document.querySelector('body')?.append(this.aside) 
  }

  close(): void { 
    this.aside.remove() 
  }

  onSave(handler: (data: IPokemon) => void): void { 
    this.saveHandler.push(handler) 
  }

  onClose(handler: () => void): void { 
    this.closeHandler.push(handler); 
  }

  formDataToPokemon(form: HTMLFormElement): Omit<IPokemon,'created'> {
    const formData = new FormData(form);
    return {
      id: this.pokemon.id,
      name: formData.get('name') as string,
      hp: Number(formData.get('hp')),
      cp: Number(formData.get('cp')),
      taille: Number(formData.get('taille')),
      poids: Number(formData.get('poids')),
      picture: formData.get('picture') as string,
      description: formData.get('description') as string,
      types: formData.getAll('types') as string[],
    };
  }

  private cancel = () => { 
    this.closeHandler.forEach(f => f()) 
  }
}