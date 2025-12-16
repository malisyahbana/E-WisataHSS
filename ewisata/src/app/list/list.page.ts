import { Component, OnInit } from "@angular/core";
import { PostProvider } from "../../providers/post.provider";
import { Router } from "@angular/router";

@Component({
  selector: "app-list",
  templateUrl: "list.page.html",
  styleUrls: ["list.page.scss"]
})
export class ListPage implements OnInit {
  telpons: any = [];
  constructor(private postPvdr: PostProvider, private router: Router) {}

  ngOnInit() {
    this.telpons = [];
    this.loadTelepon();
  }

  ionViewWillEnter(){
    this.loadTelepon();
    this.telpons=[];
  }

  loadTelepon() {
    return new Promise(resolve => {
      let body = {
        aksi: "getkontak"
      };
      this.postPvdr.postData(body, "apiload.php").subscribe(data => {
        for (let list of data.result) {
          this.telpons.push(list);
        }
        resolve(true);
      });
    });
  }
  initiazileItems(){
   this.telpons= this.telpons;
 }

 cariWisata(ev: any) {
   // this.loadWisata();
   this.initiazileItems();
    let val = ev.target.value;
    if (val && val.trim() != '') {
      this.telpons = this.telpons.filter((list) => {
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
    this.loadTelepon().then(() => {
      event.target.complete();
    });
  }

}
