import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { PostProvider } from "../../providers/post.provider";
import { ToastController, MenuController } from "@ionic/angular";
import { Storage } from "@ionic/storage";

@Component({
  selector: "app-login",
  templateUrl: "./login.page.html",
  styleUrls: ["./login.page.scss"]
})
export class LoginPage implements OnInit {
  username: string;
  password: string;

  constructor(
    private router: Router,
    private postPvdr: PostProvider,
    public toastController: ToastController,
    private storage: Storage,
    private menuCtrl: MenuController
  ) {}

  ngOnInit() {}

  ionViewWillEnter(){
    this.menuCtrl.enable(false);
  }
  formRegister() {
    this.router.navigate(["/daftar"]);
  }

  async prosesLogin() {
    if (this.username != "" && this.username != "") {
      let body = {
        username: this.username,
        password: this.password,

        aksi: "login"
      };
      this.postPvdr.postData(body, "apiload.php").subscribe(async data => {
        var alertmsg = data.msg;
        if (data.success) {
          this.storage.set("session_storage", data.result);
          this.router.navigate(["/home"]);
          const toast = await this.toastController.create({
            message: "Login Sukses",
            duration: 2000
          });
          toast.present();
          console.log(data);
        } else {
          const toast = await this.toastController.create({
            message: alertmsg,
            duration: 2000
          });
          toast.present();
        }
      });
    } else {
      const toast = await this.toastController.create({
        message: "Username atau Password Salah.",
        duration: 2000
      });
      toast.present();
    }
  }
}
