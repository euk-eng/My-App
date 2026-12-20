import { Component, OnInit } from "@angular/core";
import * as Toast from "nativescript-toast";

declare const require: any;
const firebase = require("nativescript-plugin-firebase");

@Component({
  selector: "ns-app",
  templateUrl: "./app.component.html",
})
export class AppComponent implements OnInit {
  ngOnInit(): void {
    firebase
      .init({
        showNotifications: true,
        showNotificationsWhenInForeground: true,
        onPushTokenReceivedCallback: (token: string) => {
          console.log("FCM TOKEN:", token);
        },
        onMessageReceivedCallback: (message: any) => {
          const texto =
            message?.body ||
            message?.title ||
            JSON.stringify(message);
          console.log("FCM MESSAGE:", texto);
          Toast.makeText(texto, "long").show();
        },
      })
      .then(() => console.log("Firebase inicializado"))
      .catch((err: any) => console.error("Error Firebase init:", err));
  }
}
