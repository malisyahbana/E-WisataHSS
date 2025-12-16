import { Component, OnInit } from "@angular/core";
import { PostProvider } from "../../providers/post.provider";
import { Router } from "@angular/router";

@Component({
  selector: "app-lwisata",
  templateUrl: "./lwisata.page.html",
  styleUrls: ["./lwisata.page.scss"]
})
export class LwisataPage implements OnInit {
  wisatas: any = [];
  constructor(private postPvdr: PostProvider, private router: Router) {}

  ngOnInit() {
    this.wisatas = [];
    this.loadWisata();
  }

  showDetail(idWt, nama, alamat, ket, harga, foto, lat, lng) {
    this.router.navigate([
      "/swisata/" +
        idWt +
        "/" +
        nama +
        "/" +
        alamat +
        "/" +
        ket +
        "/" +
        harga +
        "/" +
        foto +
        "/" +
        lat +
        "/" +
        lng
    ]);
  }

  ionViewWillEnter(){
    this.loadWisata();
    this.wisatas=[];
  }

  loadWisata() {
    return new Promise(resolve => {
      let body = {
        aksi: "getdata"
      };
      this.postPvdr.postData(body, "apiload.php").subscribe(data => {
        for (let list of data.result) {
          this.wisatas.push(list);
        }
        resolve(true);
      });
    });
  }

  initiazileItems(){
   this.wisatas= this.wisatas;
 }

 cariWisata(ev: any) {
   // this.loadWisata();
   this.initiazileItems();
    let val = ev.target.value;
    if (val && val.trim() != '') {
      this.wisatas = this.wisatas.filter((list) => {
        return (list.nama.toLowerCase().indexOf(val.toLowerCase()) != -1);
          // list.style.display = shouldShow ? 'block' : 'none';
      });
    } else {
      this.ionViewWillEnter();
    }
  }

  doRefresh(event) {
   // this.loadWisata();
   setTimeout(() => {
      console.log("Async operation has ended");
      event.target.complete();
    }, 1000);
  }

  loadData(event: any) {
    this.loadWisata().then(() => {
      event.target.complete();
    });
  }
}
