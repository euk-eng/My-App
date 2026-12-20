import { NgModule } from "@angular/core";
import { NativeScriptCommonModule } from "@nativescript/angular";
import { SettingsRoutingModule } from "./settings-routing.module";
import { SettingsComponent } from "./settings.component";

@NgModule({
  imports: [
    NativeScriptCommonModule,
    SettingsRoutingModule,
    SettingsComponent,
  ],
})
export class SettingsModule {}
