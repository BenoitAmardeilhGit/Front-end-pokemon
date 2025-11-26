import { ModalComponent } from "../../ui/components/ModalComponent";
import { ModalController } from "../controllers/ModalController";
import { PokemonRequests } from "../requests/PokemonRequests";

export function createModal(){
  const view = new ModalComponent();
  return new ModalController(view, new PokemonRequests())
}