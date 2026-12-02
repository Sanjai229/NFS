// YOUR CAR FEED - one slot per racer (number = rank).
// Fill in what you have. Leave "" for anything you don't have yet.
//
//   name   : the car, e.g. "2006 Example GT"
//   photo  : a picture for the card       -> "cars/01.jpg"
//   sketchfab : a Sketchfab model page link (easiest 360, nothing to download)
//               -> "https://sketchfab.com/3d-models/nissan-gtr-gt3-12eb5aa466d64490943c6c5d5e60c660"
//   credit : who made the Sketchfab model, shown on the site -> "Nissan GTR GT3 by blackdesignen"
//   model  : your own 3D model file for a true 360 -> "cars/01.glb"
//   frames : a turntable photo set instead -> { folder: "cars/01/", count: 36, ext: ".jpg" }
//            (files named 01.jpg, 02.jpg ... 36.jpg, photos taken all the way round)
//   paint  : colour for the placeholder car if you have no model yet, e.g. "#ff5a1f"
//   power  : optional, e.g. "510 hp"
//
// What shows in the 360 viewer:  model  >  sketchfab  >  frames  >  photo only  >  placeholder car
window.CARS = {
   1: { name: "Nissan GT-R GT3", photo: "cars/01.jpg", model: "", frames: null, paint: "", power: "",
        sketchfab: "https://sketchfab.com/3d-models/nissan-gtr-gt3-12eb5aa466d64490943c6c5d5e60c660",
        credit: "Nissan GTR GT3 by blackdesignen" }, // PAIN
   2: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // OYELARAN
   3: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // SANADA
   4: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // BELL
   5: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // VARGA
   6: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // LINDQVIST
   7: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // REYES
   8: { name: "BMW M6 GT3", photo: "cars/08.jpg", model: "", frames: null, paint: "", power: "",
        sketchfab: "https://sketchfab.com/3d-models/bmw-m6-gt3-2018-1cee0ef3cad2441b9972b8ba84fe0865",
        credit: "BMW M6 GT3 2018 by Alex.Ka." }, // CAIN
   9: { name: "Mercedes-AMG GT", photo: "cars/09.jpg", model: "", frames: null, paint: "", power: "",
        sketchfab: "https://sketchfab.com/3d-models/mercedes-benz-amg-gt-r-pro-2020-9fdb06fc4eab473ba03a77ebff527732",
        credit: "Mercedes-Benz AMG GT-R PRO 2020 by SQUIR3D" }, // WILLIAMS
  10: { name: "Chevy Camaro", photo: "cars/10.jpg", model: "", frames: null, paint: "", power: "",
        sketchfab: "https://sketchfab.com/3d-models/2019-chevrolet-camaro-88092013ed914de09b58dde1b39cbc16",
        credit: "2019 Chevrolet Camaro by IsaacOldton" }, // NAMIKAZE
  11: { name: "Mazda MX-5", photo: "cars/11.jpg", model: "", frames: null, paint: "#ff6fb5", power: "",
        sketchfab: "https://sketchfab.com/3d-models/mazda-mx-5-santi-pink-lady-621b0e8fc3f848d884f8e5db95c7cdb7",
        credit: "Mazda MX-5 SANTI Pink Lady by SÄNTI CUSTOMS" }, // MOONVEIL
  12: { name: "2023 Honda Civic Type R", photo: "cars/12.jpg", model: "", frames: null, paint: "", power: "",
        sketchfab: "https://sketchfab.com/3d-models/2023-honda-civic-type-r-0669147fb3ba4cca95ea942add743b2b",
        credit: "2023 Honda Civic Type R by OUTPISTON" }, // KAMIKAZE
  13: { name: "Subaru Impreza WRX STi 22B", photo: "cars/13.jpg", model: "", frames: null, paint: "", power: "",
        sketchfab: "https://sketchfab.com/3d-models/subaru-impreza-wrx-sti-22b-adbbfabf633f472185377c14d530dd0d",
        credit: "Subaru Impreza WRX STi 22B by MGR '99" }, // KING
  14: { name: "2016 Ford Falcon FG X", photo: "cars/14.jpg", model: "", frames: null, paint: "", power: "",
        sketchfab: "https://sketchfab.com/3d-models/2016-ford-falcon-fg-x-b9a1228fe8154a30be73a31cf1dff706",
        credit: "2016 Ford Falcon FG X by OUTPISTON" }, // ROURKE
  15: { name: "2016 Holden Commodore VF", photo: "cars/15.jpg", model: "", frames: null, paint: "", power: "",
        sketchfab: "https://sketchfab.com/3d-models/2016-holden-commodore-vf-c5c8e88fb0e244c387d07bf16b4d3477",
        credit: "2016 Holden Commodore VF by OUTPISTON" }  // STARLING
};
