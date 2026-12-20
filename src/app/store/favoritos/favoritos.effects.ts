import { Injectable } from "@angular/core";
import { Actions, Effect, ofType } from "@ngrx/effects";
import { Store, select } from "@ngrx/store";
import { of } from "rxjs";
import { map, switchMap, tap, withLatestFrom } from "rxjs/operators";
import { ApplicationSettings } from "@nativescript/core";
import {
  CargarLeerAhoraAction,
  EstablecerLeerAhoraAction,
  FavoritosActionTypes,
} from "./favoritos.actions";
import { FavoritosState, selectLeerAhoraList } from "./favoritos.reducer";

const STORAGE_KEY = "myApp_leerAhoraList_v1";

@Injectable()
export class FavoritosEffects {
  @Effect()
  cargar$ = this.actions$.pipe(
    ofType<CargarLeerAhoraAction>(FavoritosActionTypes.CargarLeerAhora),
    switchMap(() => {
      const raw = ApplicationSettings.getString(STORAGE_KEY, "[]");
      let parsed: string[] = [];
      try {
        const data = JSON.parse(raw);
        if (Array.isArray(data)) {
          parsed = data.filter((item) => typeof item === "string");
        }
      } catch {
        parsed = [];
      }
      return of(new EstablecerLeerAhoraAction(parsed));
    })
  );

  @Effect({ dispatch: false })
  persistir$ = this.actions$.pipe(
    ofType(
      FavoritosActionTypes.LeerAhora,
      FavoritosActionTypes.EstablecerLeerAhora
    ),
    withLatestFrom(this.store.pipe(select(selectLeerAhoraList))),
    tap(([, lista]) => {
      ApplicationSettings.setString(STORAGE_KEY, JSON.stringify(lista));
    })
  );

  constructor(
    private actions$: Actions,
    private store: Store<{ favoritos: FavoritosState }>
  ) {}
}
