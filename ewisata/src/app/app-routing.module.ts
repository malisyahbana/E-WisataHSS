import { NgModule } from "@angular/core";
import { PreloadAllModules, RouterModule, Routes } from "@angular/router";

const routes: Routes = [
  {
    path: "",
    redirectTo: "login",
    pathMatch: "full"
  },
  {
    path: "home",
    loadChildren: "./home/home.module#HomePageModule"
  },
  {
    path: "list",
    loadChildren: "./list/list.module#ListPageModule"
  },
  {
    path: "lwisata",
    loadChildren: "./lwisata/lwisata.module#LwisataPageModule"
  },
  {
    path: "swisata/:idWt/:nama/:alamat/:ket/:harga/:foto/:lat/:lng",
    loadChildren: "./swisata/swisata.module#SwisataPageModule"
  },
  {
    path: "pengipan",
    loadChildren: "./pengipan/pengipan.module#PengipanPageModule"
  },
  {
    path: "spengipan/:idWt/:nama/:alamat/:ket/:harga/:foto/:lat/:lng",
    loadChildren: "./spengipan/spengipan.module#SpengipanPageModule"
  },
  { path: "rmakan", loadChildren: "./rmakan/rmakan.module#RmakanPageModule" },
  {
    path: "srmakan/:idWt/:nama/:alamat/:ket/:foto/:lat/:lng",
    loadChildren: "./srmakan/srmakan.module#SRmakanPageModule"
  },
  {
    path: "mapwisata/:idWt/:nama/:alamat/:ket/:foto/:lat/:lng",
    loadChildren: "./mapwisata/mapwisata.module#MapwisataPageModule"
  },
  {
    path: "mappeng/:idWt/:nama/:alamat/:ket/:foto/:lat/:lng",
    loadChildren: "./mappeng/mappeng.module#MappengPageModule"
  },
  {
    path: "maprm/:idWt/:nama/:alamat/:ket/:foto/:lat/:lng",
    loadChildren: "./maprm/maprm.module#MaprmPageModule"
  },
  { path: "daftar", loadChildren: "./daftar/daftar.module#DaftarPageModule" },
  { path: "login", loadChildren: "./login/login.module#LoginPageModule" },
  { path: 'mapall', loadChildren: './mapall/mapall.module#MapallPageModule' },
  { path: 'fav', loadChildren: './fav/fav.module#FavPageModule' }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
