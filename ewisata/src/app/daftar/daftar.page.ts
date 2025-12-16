import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { PostProvider } from "../../providers/post.provider";
import { ToastController } from "@ionic/angular";

@Component({
  selector: "app-daftar",
  templateUrl: "./daftar.page.html",
  styleUrls: ["./daftar.page.scss"]
})
export class DaftarPage implements OnInit {
  nama: string = "";
  telp: string = "";
  tanggal: string = "";
  username: string = "";
  password: string = "";
  confirm_password: string = "";
  status: string = "";

  constructor(
    private router: Router,
    private postPvdr: PostProvider,
    public toastController: ToastController
  ) {}

  ngOnInit() {}

  formLogin() {
    this.router.navigate(["/login"]);
  }
  async prosesRegister() {
    if (this.nama == "") {
      const toast = await this.toastController.create({
        message: "Nama Lengkap Harus Di isi",
        duration: 3000
      });
      toast.present();
    } else if (this.username == "") {
      const toast = await this.toastController.create({
        message: "Username Harus Di isi",
        duration: 3000
      });
      toast.present();
    } else if (this.password == "") {
      const toast = await this.toastController.create({
        message: "Password Harus Di isi",
        duration: 3000
      });
      toast.present();
    } else if (this.password != this.confirm_password) {
      const toast = await this.toastController.create({
        message: "Password Salah",
        duration: 3000
      });
      toast.present();
    } else if (this.status == "") {
      const toast = await this.toastController.create({
        message: "Status Harus Di isi",
        duration: 3000
      });
      toast.present();
    } else if (this.telp == "") {
      const toast = await this.toastController.create({
        message: "No Telpon Harus Di isi",
        duration: 3000
      });
      toast.present();
    } else if (this.tanggal == "") {
      const toast = await this.toastController.create({
        message: "Tanggal Harus Di isi",
        duration: 3000
      });
      toast.present();
    }  else {
      let body = {
        nama: this.nama,
        telp: this.telp,
        tanggal: this.tanggal,
        username: this.username,
        password: this.password,
        status: this.status,

        aksi: "register"
      };
      this.postPvdr.postData(body, "apiload.php").subscribe(async data => {
        var alertmsg = data.msg;
        if (data.success) {
          this.router.navigate(["/login"]);
          const toast = await this.toastController.create({
            message: "Register Sukses",
            duration: 2000
          });
          toast.present();
        } else {
          const toast = await this.toastController.create({
            message: alertmsg,
            duration: 2000
          });
          toast.present();
        }
      });
    }
  }
}
