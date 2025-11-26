import type { IPokemon } from "../entities/Pokemon";

export interface ModalRepository{
  render(fieds: IPokemon): void,
  open(): void,
  close(): void,
  onSave(handler: (data: IPokemon) => void): void
  onClose(handler: () => void): void
}