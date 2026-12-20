import { Component } from "@angular/core";
import { ImageSource } from "@nativescript/core";
import * as camera from "nativescript-camera";
import * as SocialShare from "nativescript-social-share";

@Component({
  selector: "ns-camara",
  templateUrl: "./camara.component.html",
})
export class CamaraComponent {
  ultimaFoto: ImageSource | null = null;
  estadoPermiso = "";

  async tomarYCompartirFoto(): Promise<void> {
    try {
      await camera.requestPermissions();
      this.estadoPermiso = "Permiso concedido";

      const options = {
        width: 800,
        height: 800,
        keepAspectRatio: true,
        saveToGallery: true,
      };

      const imageAsset = await camera.takePicture(options);
      const imageSource = await ImageSource.fromAsset(imageAsset);
      this.ultimaFoto = imageSource;

      await SocialShare.shareImage(
        imageSource,
        "Asunto: compartido desde el curso!"
      );
    } catch (err: any) {
      const mensaje = err?.message || String(err);
      this.estadoPermiso = `Error: ${mensaje}`;
      console.log("Error -> " + mensaje);
    }
  }
}
