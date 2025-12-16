import { Component } from "@angular/core";

import { Platform } from "@ionic/angular";
import { SplashScreen } from "@ionic-native/splash-screen/ngx";
import { StatusBar } from "@ionic-native/status-bar/ngx";

import { Storage } from "@ionic/storage";
import { Router } from "@angular/router";
import { ToastController } from "@ionic/angular";


@Component({
  selector: "app-root",
  templateUrl: "app.component.html"
})
export class AppComponent {
  username: string;
  anggota: any;
  public appPages = [
    {
      title: "Home",
      url: "/home",
      icon: "aperture"
    },
    {
      title: "Object Wisata",
      url: "/lwisata",
      icon: "image"
    },
    {
      title: "Penginapan",
      url: "/pengipan",
      icon: "home"
    },
    {
      title: "Rumah Makan",
      url: "/rmakan",
      icon: "restaurant"
    },
    {
      title: "Peta Wisata",
      url: "/mapall",
      icon: "map"
    },
    {
      title: "Wisata Terfavorit",
      url: "/fav",
      icon: "star"
    },
    {
      title: "Nomor Penting",
      url: "/list",
      icon: "call"
    }
  ];

  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    private router: Router,
    private storage: Storage,
    public toastController: ToastController,
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.platform.backButton.subscribeWithPriority(9999, () => {
        document.addEventListener(
          "backbutton",
          function(event) {
            event.preventDefault();
            event.stopPropagation();
            console.log("hello");
          },
          false
        );
      });
      this.statusBar.styleLightContent();
      this.splashScreen.hide();
    });
    this.storage.get('session_storage').then((res)=>{
    if(res == null){
      this.router.navigate(["/login"]);
    }else{
      this.router.navigate(["/home"]);
    }
  })
  }
  async prosesLogout(){
    this.storage.clear();
    this.router.navigate(["/login"]);
    const toast = await this.toastController.create({
         message: "Logout Sukses",
         duration: 2000
          });
          toast.present();
  }

  
}
