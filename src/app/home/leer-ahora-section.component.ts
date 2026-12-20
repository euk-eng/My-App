import { Component, OnInit } from "@angular/core";
import { Store, select } from "@ngrx/store";
import { Observable } from "rxjs";
import {
  CargarLeerAhoraAction,
  FavoritosState,
  selectLeerAhoraList,
} from "../store/favoritos";

@Component({
  selector: "ns-home-leer-ahora",
  templateUrl: "./leer-ahora-section.component.html",
})
export class LeerAhoraSectionComponent implements OnInit {
  leerAhoraList$: Observable<string[]>;

  constructor(private store: Store<{ favoritos: FavoritosState }>) {}

  ngOnInit(): void {
    this.leerAhoraList$ = this.store.pipe(select(selectLeerAhoraList));
    this.store.dispatch(new CargarLeerAhoraAction());
  }
}
