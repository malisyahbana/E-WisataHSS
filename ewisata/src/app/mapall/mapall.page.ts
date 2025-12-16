import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { PostProvider } from "../../providers/post.provider";
import { Router } from "@angular/router";
import { Geolocation } from "@ionic-native/geolocation/ngx";

declare var google;

@Component({
  selector: 'app-mapall',
  templateUrl: './mapall.page.html',
  styleUrls: ['./mapall.page.scss'],
})
export class MapallPage implements OnInit {
	idWt: string;
  jns: string;
	nama: string;
	alamat: string;
	harga: string;
	lat: string;
	lng: string;
  currentLocation: any = {
    lat: 0,
    lng: 0
  };
  marker: any;

	@ViewChild("map") mapRef: ElementRef;
	  map: any;
	  liss: any = [];
	  constructor(private postPvdr: PostProvider, private router: Router) { }

  ngOnInit() {
  	this.loadAll();
  }

  loadAll() {
    var position = { lat: -2.783330, lng: 115.266670 };
    const options = {
      center: position,
      zoom: 13
    };
    this.map = new google.maps.Map(this.mapRef.nativeElement, options);
    return new Promise(resolve => {
      let body = {
        aksi: "getwisata"
      };

      this.postPvdr.postData(body, "apiload.php").subscribe(data => {
        for (let kos of data.result) {
          this.liss.push(kos);
          // console.log(kos);
          this.setMarker(kos);
        }
        resolve(true);
      });
    });
  }

  setMarker(itemList) {
    var position = new google.maps.LatLng(itemList.lat, itemList.lng);
    const icon = {
      url: 'http://localhost/sigkdg/img/pin/'+itemList.jns+'.png',
      scaledSize: new google.maps.Size(50, 50)
    };
    const myMarker = new google.maps.Marker({
      position: position,
      icon: icon
    });
    this.addInfoWindow(
      myMarker,
      "<h4>" +
        itemList.nama +
        "</h4> <br> <b>Alamat : </b>" +
        itemList.alamat +
        "<br> <b>Kisaran Harga : </b>" +
        itemList.harga
      // +
      // "<hr> <ion-button size='small' expand='block' (click)='showDetail(itemList.id_kos, itemList.nm_kos, itemList.alamat, itemList.harga, itemList.fasilitas, itemList.jk, itemList.jml_kamar, itemList.foto, itemList.nm_pemilik, itemList.hp, itemList.nm_bank, itemList.no_rek, itemList.lat, itemList.lng)'> <ion-icon slot='start' name='eye'></ion-icon> <ion-label>Lihat Detail</ion-label></ion-button>"
    );
    myMarker.setMap(this.map);
    // this.setRute(itemList);
  }

  addInfoWindow(marker, content) {
    const infoWindow = new google.maps.InfoWindow({
      content
    });
    google.maps.event.addListener(marker, "click", () => {
      infoWindow.open(this.map, marker);
    });
  }

  findMe() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.showPosition(position);
      });
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  }
  showPosition(position) {
    this.currentLocation.lat = position.coords.latitude;
      this.currentLocation.lng = position.coords.longitude;

    let location = new google.maps.LatLng(position.coords.latitude, position.coords.longitude);
    this.map.panTo(location);
    if (!this.marker) {
      this.marker = new google.maps.Marker({
        position: location,
        map: this.map,
        title: "posisi saya"
      });
    }
  }

}
