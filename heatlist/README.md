# HEATLIST 50

A street racing site: 50 wanted drivers in the made-up city of Port Varrow. Each racer has a profile, race stats, driver ratings, a head-to-head race and a 360 car viewer.

## Files

- `index.html` - the site
- `racers.js` - the 50 racers (names, bios, thoughts, blind spots)
- `cars.js` - your car feed, one slot per racer
- `cars/` - put your car photos and 3D models here

## Adding a car

Open `cars.js` and fill in the slot with the racer's rank number:

```js
7: { name: "2006 Example GT", photo: "cars/07.jpg", model: "cars/07.glb", frames: null, paint: "", power: "480 hp" },
```

The 360 viewer uses the best thing you give it:

1. `model` - a `.glb` 3D model. Full 360 you can drag and zoom. Best option.
2. `frames` - a set of photos taken all the way round the car: `{ folder: "cars/07/", count: 36, ext: ".jpg" }` with files `01.jpg` to `36.jpg`.
3. `photo` only - shows the photo, no 360.
4. Nothing - a placeholder car in the racer's colour.

Keep `.glb` files small (under about 10 MB) so the page loads fast. If a model comes as `.gltf` with extra files, convert it to one `.glb` first.

## Going live on GitHub Pages

1. Create a repo (for example `heatlist-50`) and upload all files, keeping the `cars/` folder.
2. Settings > Pages > Deploy from branch > `main` / root.
3. Each racer has its own link: `.../#racer-12`.
