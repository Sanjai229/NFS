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
   1: { name: "Nissan GT-R GT3", photo: "", model: "", frames: null, paint: "", power: "",
        sketchfab: "https://sketchfab.com/3d-models/nissan-gtr-gt3-12eb5aa466d64490943c6c5d5e60c660",
        credit: "Nissan GTR GT3 by blackdesignen" }, // VESPER
   2: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // KINGFISHER
   3: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // HALF-LIFE
   4: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // UNDERTOW
   5: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // NOVEMBER
   6: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // COLDSTART
   7: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // MERCY
   8: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // PARALLAX
   9: { name: "", photo: "", model: "", frames: null, paint: "", power: "" }, // BRASS
  10: { name: "BMW M5 Competition", photo: "", model: "", frames: null, paint: "", power: "" }, // SIXFOOT
  11: { name: "Mercedes-AMG GT", photo: "", model: "", frames: null, paint: "", power: "" }, // LOOPHOLE
  12: { name: "Honda Civic Type R", photo: "", model: "", frames: null, paint: "", power: "" }, // STATIC
  13: { name: "Subaru WRX", photo: "", model: "", frames: null, paint: "", power: "" }, // HYMN
  14: { name: "Ford Falcon", photo: "", model: "", frames: null, paint: "", power: "" }, // TINDER
  15: { name: "Holden Commodore", photo: "", model: "", frames: null, paint: "", power: "" }  // MERIDIAN
};
