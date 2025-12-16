import { Component, OnInit } from '@angular/core';
import { Router } from "@angular/router";
import { PostProvider } from "../../providers/post.provider";
import { ToastController, MenuController } from "@ionic/angular";
import { Storage } from "@ionic/storage";

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

	username: string;
	anggota: any;
  constructor(
    private router: Router,
    private postPvdr: PostProvider,
    public toastController: ToastController,
    private storage: Storage,
    private menuCtrl: MenuController
  ) {}
  ngOnInit(){}

  showWisata() {
    this.router.navigate(["/lwisata"]);
  }
  showFav() {
    this.router.navigate(["/fav"]);
  }
  showPenginapan() {
    this.router.navigate(["/pengipan"]);
  }
  showRm() {
    this.router.navigate(["/rmakan"]);
  }
  showMap() {
    this.router.navigate(["/mapall"]);
  }
  showKontak() {
    this.router.navigate(["/list"]);
  }

  ionViewWillEnter(){
    this.menuCtrl.enable(true);
  	this.storage.get('session_storage').then((res)=>{
  		this.anggota = res;
  		this.username = this.anggota.username;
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
