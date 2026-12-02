// HEATLIST 15 - the racers of Adelaide.
// Order = rank (first entry is #1). Edit any text freely.
// d    = home suburb (shown on the profile)
// main = the racer's main areas. Only these get a pin and a name on the map.
// turf = every suburb this racer owns on the map (home first). Use real suburb names
//        from the map (Gawler to Seaford).
//        Each suburb should belong to only one racer.
// f = strongest skill, w = weakest skill (spd, acc, hnd, ner, agg, eva)
// col = colour of the placeholder car until you add your own
// pic = portrait for the profile screen, e.g. "people/01.jpg" (leave "" for the silhouette)
// pos / ppos = optional photo framing on the cards / on the profile, e.g. "50% 0%" (top) or "50% 40%" (lower)
// b = bio. One paragraph as text, or several as a list: ["para 1","para 2"]
// t = quote shown under the bio (leave out for none), x = extra blind-spot line (optional)
// pol / crowd = optional "Attraction" section under the bounty
//        pol: police attraction, e.g. "Minimum"
//        crowd: crowd attraction, one of "Star", "Elite", "Royal", "Legend" (lowest to highest)
// o = optional fixed numbers that override the generated stats
window.RACERS = [
{a:"PAIN",n:"Real name unknown",d:"Adelaide",c:"No crew",e:"Sprint",f:"eva",w:"agg",col:"#e8e8e8",pic:"people/01.jpg",pos:"50% 40%",ppos:"50% 28%",
 main:["Adelaide"],
 turf:[
   "Adelaide","Ascot Park","Clarence Park","Dulwich","Eastwood","Edwardstown","Forestville","Glandore",
   "Goodwood","Kent Town","Keswick","Keswick Terminal","Kings Park","Kingswood","Mile End South",
   "Millswood","Netherby","Park Holme","Parkside","Plympton","Plympton Park","Rose Park","South Plympton",
   "Thebarton","Unley","Unley Park","Wayville"],
 t:"The list is not a ladder. It is a waiting room, and I am the door.",
 b:"Nobody knows where he lives or how he got his first car. He has not lost a race in four years, and he has never been caught. People say he only takes a challenge when he is bored.",
 x:"He hates traffic. Pull him into a crowded street and he gets careful."},
{a:"SILVERSTONE",n:"Isaac Silverstone",d:"Glen Osmond",c:"No crew",e:"Canyon",f:"hnd",w:"acc",col:"#1e7fd8",pic:"",
 main:["Glen Osmond","Mitcham"],
 turf:[
   "Glen Osmond","Mitcham","Beaumont","Belair","Brown Hill Creek","Burnside","Clapham","Clarence Gardens",
   "Colonel Light Gardens","Cumberland Park","Daw Park","Daw Park","Greenhill","Hawthorn","Leawood Gardens",
   "Lower Mitcham","Lynton","Melrose Park","Mount Osmond","Myrtle Bank","Panorama","Springfield",
   "St Georges","Torrens Park","Urrbrae","Waterfall Gully","Westbourne Park"],
 t:"Every corner asks a question. I answered all of them years ago.",
 b:"A former rally driver, banned for life after a crash that was never his fault. He came to Adelaide to prove the ban wrong. He drives the hills roads like he is reading them out loud.",
 x:"Slow off the line. Beat him in the first 300 metres or not at all."},
{a:"STEELE",n:"Ronnie Steele",d:"North Adelaide",c:"Wingfield Union",e:"Drag",f:"acc",w:"hnd",col:"#9be22d",pic:"",
 main:["North Adelaide"],
 turf:[
   "North Adelaide","Bowden","Brompton","College Park","Collinswood","Croydon","Devon Park","Dudley Park",
   "Evandale","Fitzroy","Gilberton","Hackney","Hindmarsh","Manningham","Medindie","Medindie Gardens",
   "Nailsworth","Norwood","Ovingham","Renown Park","Ridleyton","St Peters","Stepney","Thorngate",
   "Welland","West Hindmarsh"],
 t:"Fuel is just chemistry with a temper.",
 b:"Ronnie works in a lab by day and mixes her own fuel at night. Her car launches so hard it has bent two gearboxes this year. Mechanics all over the city call her before they call anyone else.",
 x:"Her setups are fragile. Long races break her car before they break her."},
{a:"BELL",n:"Marcus Bell",d:"Port Adelaide",c:"Port River Kings",e:"Drag",f:"spd",w:"hnd",col:"#0f5c5a",pic:"",
 main:["Port Adelaide","Semaphore"],
 turf:[
   "Port Adelaide","Semaphore","Alberton","Athol Park","Birkenhead","Cheltenham","Ethelton","Exeter",
   "Garden Island","Gillman","Glanville","Largs Bay","Largs North","New Port","North Haven","Osborne",
   "Ottoway","Outer Harbor","Pennington","Peterhead","Queenstown","Rosewater","Royal Park","Semaphore Park",
   "Semaphore South","Taperoo","Torrens Island","West Lakes Shore"],
 t:"The sea doesn't hurry. It just doesn't stop.",
 b:"A crane driver at the port for twenty years. He never seems fast until you look in your mirror and he is already there. He leads the Port River Kings and keeps them out of trouble.",
 x:"Tight streets. His car is built for the long straights by the water."},
{a:"VARGA",n:"Ilsa Varga",d:"Mile End",c:"No crew",e:"Checkpoint",f:"eva",w:"agg",col:"#2b2b2b",pic:"",
 main:["Mile End","Prospect"],
 turf:[
   "Mile End","Prospect","Allenby Gardens","Angle Park","Ashford","Black Forest","Blair Athol",
   "Croydon Park","Everard Park","Ferryden Park","Hilton","Kilburn","Kilkenny","Kurralta Park",
   "Mansfield Park","Marleston","Regency Park","Richmond","Sefton Park","St Clair","Torrensville",
   "West Croydon","Wingfield","Woodville","Woodville Gardens","Woodville North","Woodville Park"],
 t:"I used to write the chase plans. Now I read them backwards.",
 b:"Ilsa was a police pursuit driver for nine years. She quit on a Tuesday and was on the list by Friday. She knows every roadblock spot in the city, because she picked most of them.",
 x:"She still keeps rules she says she doesn't believe in. She will never run a light at a school crossing."},
{a:"LINDQVIST",n:"Theo Lindqvist",d:"Henley Beach",c:"No crew",e:"Sprint",f:"hnd",w:"spd",col:"#6fb7c9",pic:"",
 main:["Henley Beach","Adelaide Airport","Brooklyn Park"],
 turf:[
   "Henley Beach","Adelaide Airport","Brooklyn Park","Albert Park","Beverley","Camden Park","Cowandilla",
   "Findon","Flinders Park","Fulham","Fulham Gardens","Grange","Hendon","Henley Beach South","Kidman Park",
   "Lockleys","Netley","North Plympton","Novar Gardens","Seaton","Tennyson","Underdale","West Beach",
   "West Lakes","West Richmond","Woodville South","Woodville West"],
 t:"Dry roads are for people who need luck.",
 b:"Theo only races between 3 and 5 in the morning, and he likes it best when it rains. He moved from Sweden for a job he never started. His tyres are always a week away from bald.",
 x:"Give him a hot, dry afternoon and he is just another driver."},
{a:"REYES",n:"Joaquin Reyes",d:"Glenside",c:"Low Choir",e:"Circuit",f:"hnd",w:"agg",col:"#b8352b",pic:"",
 main:["Glenside","Trinity Gardens"],
 turf:[
   "Glenside","Trinity Gardens","Beulah Park","Erindale","Felixstow","Firle","Frewville","Fullarton",
   "Glenunga","Glynde","Hazelwood Park","Heathpool","Highgate","Hyde Park","Kensington","Kensington Gardens",
   "Kensington Park","Leabrook","Linden Park","Malvern","Marryatville","Maylands","Payneham","Payneham South",
   "St Morris","Toorak Gardens","Tusmore"],
 t:"If I have to hit you to win, I didn't win.",
 b:"Joaquin has never rammed anyone, never cut a corner and never been disqualified. Other racers trust him more than they trust each other. Some say that is why he has never reached the top five.",
 x:"He will brake to avoid a crash that you would happily cause."},
{a:"CAIN",n:"Joel Cain",d:"Mawson Lakes",c:"No crew",e:"Circuit",f:"hnd",w:"ner",col:"#f2c14e",pic:"people/08.jpg",
 main:["Mawson Lakes","Magill","Walkerville"],
 turf:[
   "Mawson Lakes","Magill","Walkerville","Auldana","Broadview","Cavan","Globe Derby Park","Green Fields",
   "Gulfview Heights","Hectorville","Ingle Farm","Joslin","Marden","Para Hills","Para Hills West",
   "Parafield","Pooraka","Rosslyn Park","Rostrevor","Royston Park","Skye","Stonyfell","Teringie",
   "Tranmere","Vale Park","Wattle Park","Wynn Vale"],
 pol:"Moderate",crowd:"Legend",
 t:"Let them think I just carry the water. On the road, I carry the crown.",
 b:["Joel looks like the easygoing guy at the local footy club. He plays sport, but he plays dumb, more like the water boy than the star. He keeps a Commodore for everyday driving, so nobody looks at him twice.",
    "Behind the wheel of his BMW M6 GT3, he is a king. Anyone who wants to get past him has to race him in Morphett Vale, on his terms. Only PAIN, Blacklist 1, has ever beaten him there, and even PAIN nearly lost. PAIN himself calls Joel the toughest rival he has ever faced.",
    "Almost 250 drivers working their way up from Blacklist 15 have been stopped by Joel. Most of them were forced to give up the Blacklist challenge for good."]},
{a:"WILLIAMS",n:"Matthew Williams",d:"Morphett Vale",c:"No crew",e:"Drag",f:"ner",w:"eva",col:"#b08d57",pic:"people/09.jpg",
 main:["Morphett Vale","Darlington"],
 turf:[
   "Morphett Vale","Darlington","Aberfoyle Park","Bedford Park","Blewitt Springs","Clovelly Park",
   "Flagstaff Hill","Hallett Cove","Happy Valley","Lonsdale","Marion","Mitchell Park","O'Halloran Hill",
   "Oaklands Park","Old Reynella","Reynella","Reynella East","Seacliff Park","Seacombe Gardens",
   "Seacombe Heights","Seaview Downs","Sheidow Park","St Marys","Sturt","Tonsley","Trott Park",
   "Woodcroft"],
 pol:"Moderate",crowd:"Legend",
 t:"I live like an ordinary man, but the streets know a different side of me.",
 b:["Matt lives an ordinary life on the surface. He works like any regular person, goes about his daily routine and doesn't attract much attention. But behind that everyday personality is a completely different story. When it comes to the streets, Matt has built a reputation that stretches across South Australia. His influence runs deep, and his power reaches far beyond his own territory.",
    "His Commodore is part of his everyday image, but don't let that fool you. He also has an AMG GT, a machine that makes him even harder to track down. He knows how to stay under the radar, and he certainly doesn't need to announce his arrival. To the outside world, he's just a retail worker. On the streets, he's a name you don't take lightly."]},
{a:"NAMIKAZE",n:"Minato Namikaze",d:"Seaford",c:"No crew",e:"Sprint",f:"ner",w:"hnd",col:"#4a4a3f",pic:"people/10.jpg",
 main:["Seaford","Noarlunga Centre"],
 turf:[
   "Seaford","Noarlunga Centre","Christie Downs","Christies Beach","Hackham","Hackham West","Huntfield Heights",
   "Moana","Noarlunga Downs","O'Sullivan Beach","Old Noarlunga","Port Noarlunga","Port Noarlunga South",
   "Seaford Heights","Seaford Meadows","Seaford Rise"],
 pol:"Moderate",crowd:"Elite",
 t:"You won't see the flash coming. You'll only know I was there.",
 b:["Minato is a troublesome guy who originally came all the way from Seoul and somehow ended up making Adelaide his playground. His past is anything but clean. He's rumoured to have taken countless lives and claimed territories wherever he went. But there's more to him than trouble and violence. Just like his name suggests, he's known as the Yellow Flash. When he makes his move, things happen before anyone even realises he's there.",
    "He drives an imported Camaro, a car that's almost impossible to mistake for anything else on the streets. That's exactly why he rarely shows up unless someone gives him a reason to. He doesn't go looking for attention, and you won't see him cruising around just for fun. But once you get his attention, expect the Yellow Flash to arrive."]},
{a:"MOONVEIL",n:"Hana Moonveil",d:"Lightsview",c:"The Ledger",e:"Checkpoint",f:"eva",w:"spd",col:"#5b3fa8",pic:"people/11.jpg",
 main:["Lightsview","Dernancourt"],
 turf:[
   "Lightsview","Dernancourt","Banksia Park","Campbelltown","Clearview","Enfield","Fairview Park",
   "Gepps Cross","Gilles Plains","Greenacres","Hampstead Gardens","Highbury","Hillcrest","Holden Hill",
   "Hope Valley","Klemzig","Modbury","Newton","Northfield","Northgate","Oakden","Paradise","St Agnes",
   "Tea Tree Gully","Vista","Windsor Gardens","Yatala Vale"],
 pol:"Minimum",crowd:"Star",
 t:"I might not be the fastest on the track, but I'm definitely not the one you want to mess with.",
 b:["Hana is easily one of the most badass girls you'll ever come across. She isn't someone who needs to prove herself with a loud engine or a big reputation. She's got an attitude of her own, and she's not afraid to show it. She's also the partner of Blacklist #3 Ronnie, who happens to be one of Isaac Silverstone's (Blacklist #2) mates. With those connections, it's no surprise that Hana found her way onto Blacklist #11.",
    "However, let's be honest: when it comes to driving skills, she's still got a long way to go. Compared to the other Blacklist members, her driving isn't quite on their level, and she's not exactly the strongest character on the grid. But one thing's for sure: underestimate her attitude, and you might regret it."]},
{a:"KAMIKAZE",n:"Jayde Kamikaze",d:"Salisbury",c:"Wingfield Union",e:"Checkpoint",f:"eva",w:"hnd",col:"#d9e021",pic:"people/12.jpg",
 main:["Salisbury"],
 turf:[
   "Salisbury","Bolivar","Brahma Lodge","Burton","Direk","Golden Grove","Greenwith","Modbury Heights",
   "Modbury North","Para Vista","Parafield Gardens","Paralowie","Redwood Park","Ridgehaven","Salisbury Downs",
   "Salisbury East","Salisbury Heights","Salisbury North","Salisbury Park","Salisbury Plain","Salisbury South",
   "St Kilda","Surrey Downs","Valley View","Walkley Heights"],
 pol:"Minimum",crowd:"Elite",
 t:"An angel on the outside, a fighter on the track, and always ready for the next trip to Europe.",
 b:["Jayde is known as the Walking Angel. Behind that innocent smile and angelic personality is someone who has worked incredibly hard to earn her place in the racing world. Don't mistake her kindness for weakness. She didn't get this far by luck, and she certainly isn't someone you can easily defeat or mess with.",
    "She may look sweet and approachable, but once race night begins, that angel shows a different side. Outside the racing scene, though, there's another way to win her over: Europe! She absolutely loves European trips, exploring new places and making memories. So, if racing isn't your thing, forget the competition and ask her about a European getaway. You might just become good friends!"]},
{a:"KING",n:"Rhylee Bhatia King",d:"Glenelg",c:"Low Choir",e:"Circuit",f:"hnd",w:"agg",col:"#7a1f3d",pic:"people/13.jpg",
 main:["Glenelg","Blackwood","Brighton"],
 turf:[
   "Glenelg","Blackwood","Brighton","Bellevue Heights","Chandlers Hill","Cherry Gardens","Coromandel East",
   "Coromandel Valley","Craigburn Farm","Dover Gardens","Eden Hills","Glenalta","Glenelg East",
   "Glenelg North","Glenelg South","Glengowrie","Hawthorndene","Hove","Kingston Park","Marino",
   "Morphettville","North Brighton","Pasadena","Seacliff","Somerton Park","South Brighton","Warradale"],
 pol:"Minimum",crowd:"Royal",
 t:"I left my old zone behind, but I never left my loyalty behind.",
 b:["Rhylee started out as an ordinary retail worker at Seaford Turf, living a life far away from the racing spotlight. But everything changed when rumours began spreading that his best friend, Tye, had mysteriously vanished. What happened next became the stuff of legend. Tye was no longer just a name people remembered; he became known as The King. Rhylee eventually left his old territory, moved beyond his zone and rose to become a star in the racing scene.",
    "Among all the names on the Blacklist, Rhylee stands apart. He might have a mysterious past, but unlike the others, he is the one guy you can actually trust. No fake promises, no betrayal, no unnecessary drama. When everyone else has an agenda, Rhylee keeps it real."]},
{a:"ROURKE",n:"Callie Rourke",d:"Smithfield",c:"No crew",e:"Drag",f:"agg",w:"hnd",col:"#ff5a1f",pic:"people/14.jpg",pos:"50% 0%",
 main:["Smithfield","Elizabeth"],
 turf:[
   "Smithfield","Elizabeth","Andrews Farm","Angle Vale","Blakeview","Craigmore","Davoren Park",
   "Edinburgh","Edinburgh North","Elizabeth Downs","Elizabeth East","Elizabeth Grove","Elizabeth North",
   "Elizabeth Park","Elizabeth South","Elizabeth Vale","Gawler River","Gould Creek","Hillbank",
   "Macdonald Park","Munno Para","Munno Para West","One Tree Hill","Penfield","Penfield Gardens",
   "Smithfield Plains","Uleybury"],
 pol:"Minimum",crowd:"Star",
 t:"Don't judge the driver by her beauty. Wait until you see what she does behind the wheel.",
 b:["Callie is a beautiful angel, and so is her car. Everything about her looks innocent, elegant and effortlessly stunning. But don't let the pretty face and beautiful ride fool you. Behind that angelic smile is a driver with absolutely no mercy.",
    "She doesn't need to look dangerous to be dangerous. The moment the engine starts, the angel disappears and the beast takes over. Tyres scream, smoke fills the streets, and everyone else is left watching her disappear."]},
{a:"STARLING",n:"Aiko Starling",d:"Gawler",c:"No crew",e:"Sprint",f:"hnd",w:"acc",col:"#2f6e3b",pic:"people/15.jpg",
 main:["Gawler"],
 turf:[
   "Gawler","Bibaringa","Buchfelde","Evanston","Evanston Gardens","Evanston Park","Evanston South",
   "Gawler Belt","Gawler East","Gawler South","Gawler West","Hewett","Hillier","Kudla","Munno Para Downs",
   "Reid","Willaston"],
 pol:"Minimum",crowd:"Star",
 b:["Aiko has never needed GPS in her life. She knows over 400 shortcuts around Adelaide, and some of them probably aren't even legally considered roads. She used to deliver bread at 4 am, so don't mistake her smoking while driving for a lack of driving skills. She can smoke a cigarette, take a shortcut through somewhere Google Maps wouldn't dare to go, and still leave you wondering what just happened.",
    "And let's not forget the Commodore. Rear-wheel drive, raw power, and a driver who knows every corner of Adelaide. On a closed circuit, those shortcuts might be useless, but trust me, you don't want to underestimate Aiko. She doesn't just drive the Commodore... she makes it look like an extension of herself."]}
];
