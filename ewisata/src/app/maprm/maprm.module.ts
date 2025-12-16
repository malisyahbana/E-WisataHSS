import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { Routes, RouterModule } from "@angular/router";

import { IonicModule } from "@ionic/angular";

import { MaprmPage } from "./maprm.page";
import { Geolocation } from "@ionic-native/geolocation/ngx";

const routes: Routes = [
  {
    path: "",
    component: MaprmPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule
  ],
  declarations: [MaprmPage],
  providers: [Geolocation]
})
export class MaprmPageModule {}
