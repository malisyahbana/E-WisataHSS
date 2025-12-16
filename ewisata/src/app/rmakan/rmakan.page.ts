import { Component, OnInit } from "@angular/core";
import { PostProvider } from "../../providers/post.provider";
import { Router } from "@angular/router";

@Component({
  selector: "app-rmakan",
  templateUrl: "./rmakan.page.html",
  styleUrls: ["./rmakan.page.scss"]
})
export class RmakanPage implements OnInit {
  lists: any = [];
  constructor(private postPvdr: PostProvider, private router: Router) {}

  ngOnInit() {
    this.lists = [];
    this.loadWisata();
  }

  showDetail(idWt, nama, alamat, ket, foto, lat, lng) {
    this.router.navigate([
      "/srmakan/" +
        idWt +
        "/" +
        nama +
        "/" +
        alamat +
        "/" +
        ket +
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
    this.lists=[];
  }

  loadWisata() {
    return new Promise(resolve => {
      let body = {
        aksi: "getrm"
      };
      this.postPvdr.postData(body, "apiload.php").subscribe(data => {
        for (let list of data.result) {
          this.lists.push(list);
        }
        resolve(true);
      });
    });
  }

  initiazileItems(){
   this.lists= this.lists;
 }

 cariWisata(ev: any) {
   // this.loadWisata();
   this.initiazileItems();
    let val = ev.target.value;
    if (val && val.trim() != '') {
      this.lists = this.lists.filter((list) => {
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
