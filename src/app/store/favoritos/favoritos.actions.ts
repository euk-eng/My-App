import { Action } from "@ngrx/store";

export enum FavoritosActionTypes {
  LeerAhora = "[Favoritos] Leer Ahora",
  CargarLeerAhora = "[Favoritos] Cargar Leer Ahora",
  EstablecerLeerAhora = "[Favoritos] Establecer Leer Ahora",
}

export class LeerAhoraAction implements Action {
  readonly type = FavoritosActionTypes.LeerAhora;
  constructor(public payload: string) {}
}

export class CargarLeerAhoraAction implements Action {
  readonly type = FavoritosActionTypes.CargarLeerAhora;
}

export class EstablecerLeerAhoraAction implements Action {
  readonly type = FavoritosActionTypes.EstablecerLeerAhora;
  constructor(public payload: string[]) {}
}

export type FavoritosActions =
  | LeerAhoraAction
  | CargarLeerAhoraAction
  | EstablecerLeerAhoraAction;
