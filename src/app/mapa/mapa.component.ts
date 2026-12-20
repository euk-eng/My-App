import { Component, NO_ERRORS_SCHEMA } from "@angular/core";
import { registerElement } from "@nativescript/angular";
import { MapView, Marker, Position } from "nativescript-google-maps-sdk";

registerElement("MapView", () => MapView);

@Component({
  selector: "ns-mapa",
  templateUrl: "./mapa.component.html",
  schemas: [NO_ERRORS_SCHEMA],
})
export class MapaComponent {
  latitude = 20.6767;
  longitude = -103.3475;
  zoom = 14;

  onMapReady(args: any): void {
    const mapView: MapView = args.object;
    const marker = new Marker();
    marker.position = Position.positionFromLatLng(20.6767, -103.3475);
    marker.title = "Guadalajara";
    marker.snippet = "Jalisco";
    marker.userData = { index: 1 };
    mapView.addMarker(marker);
  }
}
