import { Component, OnInit } from "@angular/core";
import { PostProvider } from "../../providers/post.provider";
import { Router, ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-swisata",
  templateUrl: "./swisata.page.html",
  styleUrls: ["./swisata.page.scss"]
})
export class SwisataPage implements OnInit {
  // idWt: number;
  nama: string;
  alamat: string;
  ket: string;
  harga: string;
  foto: string;
  lat: string;
  lng: string;

  fav: string = "";
  idWt: string = "";
  constructor(
    private router: Router,
    private postPvdr: PostProvider,
    private actRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    this.actRoute.params.subscribe((data: any) => {
      this.idWt = data.idWt;
      this.nama = data.nama;
      this.alamat = data.alamat;
      this.ket = data.ket;
      this.harga = data.harga;
      this.foto = data.foto;
      this.lat = data.lat;
      this.lng = data.lng;
    });
  }

  showMap(idWt, nama, alamat, ket, foto, lat, lng) {
    this.router.navigate([
      "/mapwisata/" +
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

  async createdProses(){
      let body = {
        idWt : this.idWt,
        fav : this.fav,
        aksi : "berfav"
      };
      this.postPvdr.postData(body, 'apiload.php').subscribe(data => {
        this.router.navigate(['/lwisata']);
        console.log('Ok');
      });
    
  }
}
