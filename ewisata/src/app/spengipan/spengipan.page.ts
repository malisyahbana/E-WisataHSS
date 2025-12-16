import { Component, OnInit } from "@angular/core";
import { PostProvider } from "../../providers/post.provider";
import { Router, ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-spengipan",
  templateUrl: "./spengipan.page.html",
  styleUrls: ["./spengipan.page.scss"]
})
export class SpengipanPage implements OnInit {
  idWt: number;
  nama: string;
  alamat: string;
  ket: string;
  harga: string;
  foto: string;
  lat: string;
  lng: string;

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
      "/mappeng/" +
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
}
