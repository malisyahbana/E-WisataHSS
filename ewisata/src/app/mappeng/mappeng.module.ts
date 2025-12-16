import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { Routes, RouterModule } from "@angular/router";

import { IonicModule } from "@ionic/angular";

import { MappengPage } from "./mappeng.page";
import { Geolocation } from "@ionic-native/geolocation/ngx";

const routes: Routes = [
  {
    path: "",
    component: MappengPage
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
  declarations: [MappengPage],
  providers: [Geolocation]
})
export class MappengPageModule {}
