import { createFeatureSelector, createSelector } from "@ngrx/store";
import { FavoritosActions, FavoritosActionTypes } from "./favoritos.actions";

export interface FavoritosState {
  leerAhoraList: string[];
}

export const initialFavoritosState: FavoritosState = {
  leerAhoraList: [],
};

export function favoritosReducer(
  state: FavoritosState = initialFavoritosState,
  action: FavoritosActions
): FavoritosState {
  switch (action.type) {
    case FavoritosActionTypes.LeerAhora: {
      const texto = (action.payload || "").trim();
      if (!texto || state.leerAhoraList.includes(texto)) {
        return state;
      }
      return {
        ...state,
        leerAhoraList: [...state.leerAhoraList, texto],
      };
    }
    case FavoritosActionTypes.EstablecerLeerAhora:
      return {
        ...state,
        leerAhoraList: Array.from(new Set(action.payload || [])),
      };
    default:
      return state;
  }
}

export const selectFavoritosState =
  createFeatureSelector<FavoritosState>("favoritos");

export const selectLeerAhoraList = createSelector(
  selectFavoritosState,
  (state) => state.leerAhoraList
);
