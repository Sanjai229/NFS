# HEATLIST 50

A street racing site: 15 wanted drivers across inner Adelaide. It opens with a police-radio intro, then a turf map of 70 real suburbs. Each racer owns 4-5 suburbs. The map is a live 3D night city. Click a turf or name to open a game-style profile screen: 1 Profile, 2 Race stats, 3 View car (keys or buttons). Members and Cars tabs list everyone by rank.

## Files

- `index.html` - the site
- `racers.js` - the 15 racers (names, turf suburbs, bios, thoughts, blind spots)
- `map.js` - Adelaide suburb shapes (don't edit)
- `cars.js` - your car feed, one slot per racer
- `cars/` - put your car photos and 3D models here
- `people/` - put racer portraits here

## Changing a racer's suburb

In `racers.js`, each racer has a `turf:` list, for example `turf:["Norwood","Kent Town","Kensington"]`. Move suburb names between racers and the map recolours itself. `d:` is the home suburb shown on the profile. Only the 70 inner suburbs on the map can be used, and each suburb should belong to one racer.

## Adding a portrait

Put the image in the `people/` folder (for example `people/07.jpg`) and set `pic:"people/07.jpg"` for that racer in `racers.js`. A tall image (portrait shape) works best. The site adds the green colour grade by itself.

## Adding a car

Open `cars.js` and fill in the slot with the racer's rank number:

```js
7: { name: "2006 Example GT", photo: "cars/07.jpg", model: "cars/07.glb", frames: null, paint: "", power: "480 hp" },
```

The 360 viewer uses the best thing you give it:

1. `sketchfab` - paste the Sketchfab model page link, plus `credit` (model name and maker). Easiest real 360, nothing to download. Only works on the live site, not in the Claude preview.
1. `model` - your own `.glb` 3D model. Full 360 you can drag and zoom. Best option.
2. `frames` - a set of photos taken all the way round the car: `{ folder: "cars/07/", count: 36, ext: ".jpg" }` with files `01.jpg` to `36.jpg`.
3. `photo` only - shows the photo, no 360.
4. Nothing - a placeholder car in the racer's colour.

Keep `.glb` files small (under about 10 MB) so the page loads fast. If a model comes as `.gltf` with extra files, convert it to one `.glb` first.

## Going live on GitHub Pages

1. Create a repo (for example `heatlist-50`) and upload all files, keeping the `cars/` folder.
2. Settings > Pages > Deploy from branch > `main` / root.
3. Each racer has its own link: `.../#racer-12`.
