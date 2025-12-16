import { Component, OnInit, ElementRef, ViewChild } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { Http } from "@angular/http";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Geolocation } from "@ionic-native/geolocation/ngx";
import "rxjs/add/operator/map";
import {
  LaunchNavigator,
  LaunchNavigatorOptions
} from "@ionic-native/launch-navigator/ngx";

declare var google;

@Component({
  selector: "app-mapwisata",
  templateUrl: "./mapwisata.page.html",
  styleUrls: ["./mapwisata.page.scss"]
})
export class MapwisataPage implements OnInit {
  idWt: number;
  nama: string;
  alamat: string;
  ket: string;
  foto: string;
  lat: string;
  lng: string;

  @ViewChild("map") mapRef: ElementRef;
  directionsService = new google.maps.DirectionsService();
  directionsDisplay = new google.maps.DirectionsRenderer();
  directionForm: FormGroup;
  map: any;
  currentLocation: any = {
    lat: 0,
    lng: 0
  };

  constructor(
    private fb: FormBuilder,
    private geolocation: Geolocation,
    public http: Http,
    private router: Router,
    private actRoute: ActivatedRoute,
    private launchNavigator: LaunchNavigator
  ) {
    this.createDirectionForm();
  }

  ngOnInit() {
    this.loadMap();
  }

  loadMap() {
    this.geolocation.getCurrentPosition().then(resp => {
      this.currentLocation.lat = resp.coords.latitude;
      this.currentLocation.lng = resp.coords.longitude;
    });
    this.actRoute.params.subscribe((data: any) => {
      this.idWt = data.idWt;
      this.nama = data.nama;
      this.alamat = data.alamat;
      this.lat = data.lat;
      this.lng = data.lng;
      this.setMarker(data);
      console.log(data);
    });
  }

  setMarker(itemList) {
    var position = new google.maps.LatLng(itemList.lat, itemList.lng);
    const myMarker = new google.maps.Marker({
      position: position
    });
    const options = {
      center: position,
      zoom: 14
    };
    this.map = new google.maps.Map(this.mapRef.nativeElement, options);
    this.addInfoWindow(
      myMarker,
      "<h4>" + itemList.nama + "</h4> <br> Alamat : " + itemList.alamat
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

  createDirectionForm() {
    this.directionForm = this.fb.group({
      lat: ["", Validators.required],
      lng: ["", Validators.required]
    });
  }

  // setRute(formValues) {
  //   // var position = new google.maps.LatLng(item.lat, item.lng);
  //   this.directionsDisplay.setMap(this.map);
  //   this.directionsService.route(
  //     {
  //       origin: this.currentLocation,
  //       destination: formValues.lat + "," + formValues.lng,
  //       travelMode: "DRIVING"
  //     },
  //     (response, status) => {
  //       if (status === "OK") {
  //         this.directionsDisplay.setDirections(response);
  //       } else {
  //         window.alert("Directions request failed due to " + status);
  //       }
  //     }
  //   );
  // }

  directToDestination(lat, long) {
    console.log(lat, long);
    this.geolocation
      .getCurrentPosition()
      .then(resp => {
        let latitude = resp.coords.latitude;
        let longitude = resp.coords.longitude;

        console.log(latitude, longitude);

        let options: LaunchNavigatorOptions = {
          start: `${latitude}, ${longitude}`,
          app: this.launchNavigator.APP.GOOGLE_MAPS
        };

        this.launchNavigator
          .navigate([lat, long], options)
          .then(
            success => console.log("Launched navigator"),
            error => console.log("Error launching navigator", error)
          );
      })
      .catch(error => {
        console.log("Error getting location", error);
      });
  }
}
