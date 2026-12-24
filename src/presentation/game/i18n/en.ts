import type { GeologicPart, GeologicUnit } from "@/domain/creature/geologicTime";
import type { GrowthStage } from "@/domain/creature/species";
import type { PlaytimeParts } from "../text/format";

const groupThousands = (digits: string, separator: string): string =>
  digits.replace(/\B(?=(\d{3})+(?!\d))/g, separator);

/** Formats numbers the English way: 1,500 and 8.5. */
export function englishNumber(value: number): string {
  const [whole = "0", fraction] = String(value).split(".");
  return fraction === undefined
    ? groupThousands(whole, ",")
    : `${groupThousands(whole, ",")}.${fraction}`;
}

const UNITS: Readonly<Record<GeologicUnit, string>> = {
  cambrian: "Cambrian",
  ordovician: "Ordovician",
  silurian: "Silurian",
  devonian: "Devonian",
  carboniferous: "Carboniferous",
  permian: "Permian",
  triassic: "Triassic",
  jurassic: "Jurassic",
  cretaceous: "Cretaceous",
  paleocene: "Paleocene",
  eocene: "Eocene",
  oligocene: "Oligocene",
  miocene: "Miocene",
  pliocene: "Pliocene",
  pleistocene: "Pleistocene",
};

const PARTS: Readonly<Record<GeologicPart, string>> = {
  early: "Early",
  middle: "Middle",
  late: "Late",
};

const STAGES: Readonly<Record<GrowthStage, string>> = {
  hatchling: "Hatchling",
  juvenile: "Juvenile",
  adult: "Adult",
};

const STAGES_WITH_ARTICLE: Readonly<Record<GrowthStage, string>> = {
  hatchling: "a hatchling",
  juvenile: "a juvenile",
  adult: "an adult",
};

export const en = {
  languageName: "English",
  number: englishNumber,
  geologicUnit: (unit: GeologicUnit, part: GeologicPart | null): string =>
    part === null ? UNITS[unit] : `${PARTS[part]} ${UNITS[unit]}`,
  millionYearsAgo: (from: string, to: string): string =>
    from === to ? `~${from} million years ago` : `~${from}–${to} million years ago`,
  stage: (stage: GrowthStage): string => STAGES[stage],
  common: {
    yes: "Yes",
    no: "No",
    back: "Back",
    /** What a button does, in the hint line at the foot of a screen. */
    hints: { browse: "Browse", choose: "Choose", team: "Team" },
    level: (level: number): string => `Lv${level}`,
    hp: "HP",
    sp: "SP",
    xp: "XP",
    noEffect: "It won't have any effect.",
    unknown: "???",
  },
  title: {
    pressStart: "PRESS START",
    continue: "Continue",
    newGame: "New Game",
    language: (name: string): string => `Language: ${name}`,
    saveSummary: (player: string, dexCount: number, time: string): string =>
      `${player}   Dex ${dexCount}   ${time}`,
    unreadableSave:
      "Your saved game could not be read, so a new game will begin. Saving will replace the damaged save.",
    storageBlocked:
      "This browser is blocking storage for this site, so your progress cannot be saved.",
    confirmNewGame: "Start a new game? Your saved game stays until you save the new one over it.",
  },
  starter: {
    heading: "Choose a hatchling to raise as your partner.",
    confirm: (species: string): string => `Raise ${species} as your partner?`,
  },
  overworld: {
    rested: "Your team is fully rested!",
    tooWornOutToFace: "Your team is too worn out to face it. Rest first.",
    gather: {
      took: (spot: string, items: string): string => `${spot}. You take ${items}.`,
      levelUp: (profession: string, level: number): string =>
        `${profession} rises to level ${level}!`,
      needsMaster: (profession: string): string =>
        `That's as far as ${profession} goes on practice alone. A master could teach you more.`,
      regrowing: {
        herbalism: "It has been picked clean. It will grow back in a while.",
        mining: "It has been dug out. More will show in a while.",
        digging: "Freshly dug. The rain will wash more out of the ground in a while.",
      },
      skillTooLow: (spot: string, profession: string, level: number): string =>
        `${spot}. You need ${profession} level ${level} to gather here.`,
      bagFull: (item: string): string => `Your bag can't hold any more ${item}.`,
      newFossil: (species: string): string =>
        `A shape in the rock: ${species}, kept in stone! A stone-reader could tell you more.`,
      knownFossil: (species: string): string => `Another ${species}, kept in stone.`,
    },
    signs: {
      "page-stair.page":
        "The wall is made of pages, and somebody lies on nearly every one. A ribbed shield. A row of spikes. Something with too many eyes, looking back.",
      "stairfoot.camp":
        "STAIRFOOT\nTwo huts on the last dry sand. Every straw of the thatch was carried down the stair.",
      "stairfoot.fire":
        "A small fire, and every stick of it came down on someone's back. There's no wood here. There has never been any wood here.",
      "stairfoot.hut": "Skerry's hut. Six basket handles hang by the door, with no baskets.",
      "stairfoot.shelter":
        "Corin's hut. Outside there's only the sea: no crickets, no birds, no leaves. You've never slept so well. You rest a while.",
      "landfall.camp":
        "LANDFALL\nBuilt above the tide line. The tide line is marked. So are the places where something has crossed it.",
      "landfall.fire":
        "The first firewood in the world, cut from the first trees. It burns badly. It isn't used to it.",
      "landfall.hut": "Reva's hut. Half a net hangs on the wall, cut as straight as cloth.",
      "landfall.trader": "Bram's hut. One boot stands by the door, the right one.",
      "landfall.shelter":
        "Marl's hut. Eight pebbles are laid out in a row on the sill, counted and counted again. You rest a while.",
      "hollowlog.camp":
        "HOLLOWLOG\nTwo huts in the gap one great tree left when it fell. The tree is still here. Nothing has come to eat it.",
      "hollowlog.fire":
        "The flames stand tall and very bright, and the wet wood burns as if it were dry. There's a stone ring round it three deep.",
      "hollowlog.hut":
        "Lorn's hut. Maps on bark cover the wall. On every one of them, the paths are in a different place.",
      "hollowlog.log":
        "The fallen tree. Its bark is all diamonds, one for every leaf it ever dropped.",
      "hollowlog.shelter":
        "Oona's hut. The rain drips off scales instead of leaves, and it makes a different sound. You rest a while.",
      "scale-forest.stump":
        "A hollow stump, dry inside. A lizard no longer than your hand is curled at the bottom, round a few pale eggs. The eggs are dry too.",
      "peatlight.camp":
        "PEATLIGHT\nTwo huts on the only dry bank in the swamp. Bricks of cut peat are stacked under the eaves.",
      "peatlight.fire":
        "A slow fire of cut peat. It gives more smoke than flame, and it has been burning for years.",
      "peatlight.hut":
        "Fenn's hut. A huge skull, all jaw, hangs over the door. It has worn a dent in the thatch.",
      "peatlight.shelter":
        "Noor's hut. Rain drums on the leaves, and the peat glows all night. You rest a while.",
      "grey-band.skull":
        "A giant's skull, sunk in the red rock just under the grey line. It is the last one. You have looked, and there are none above it.",
      "grey-band.clay":
        "A line of grey clay no thicker than a finger, black with soot along its foot. It runs through the rock as far as you can see on both sides.",
      "grey-band.ferns":
        "Young ferns, curled tight, coming up through the ash. Nothing else grows here yet.",
      "tallgate.camp":
        "TALLGATE\nThe palisade is ordinary. The gateposts are twice as high as they need to be, for people.",
      "tallgate.fire":
        "A fire of dry dung and grass. It burns hot and quick, and smells better than you'd expect.",
      "tallgate.trader":
        "Dov's hut. Jawbones hang along the wall in order, from short teeth to tall.",
      "tallgate.hut":
        "Joss's hut. A tally is cut into the doorpost: one notch for each quiet night. There are a great many.",
      "tallgate.shelter":
        "Halla's hut. Part of the thatch has been eaten, very neatly, from above. You rest a while.",
      "longgrass.burrow":
        "A tunnel dug straight into the bank, high enough to stand in. Claw marks run along the walls, three by three. Something warm is asleep at the back.",
      "bonehall.camp":
        "BONEHALL\nThree round huts of mammoth bone and hide, close under the front of the ice.",
      "bonehall.fire":
        "There is little wood here, so they burn bone. It takes a while to catch, and then it lasts the night.",
      "bonehall.hut":
        "Vigg's hut. Two tusks cross over the door, polished where hands have touched them going in.",
      "bonehall.store":
        "The store hut, dug down to the frozen ground, where meat keeps until spring. An enormous pair of antlers lies across the roof.",
      "bonehall.shelter":
        "Anouk's hut. It is dark, warm and quiet inside, like being held. You rest a while.",
      "cave-of-hands.beasts":
        "A herd in black and red, one whole beast and then only backs, one behind the other. In the moving light they seem to walk.",
      "cave-of-hands.hands":
        "Hands, dozens of them, large and small, each one ringed in red. You hold yours up beside one. It almost fits.",
      "cave-of-hands.place": "The middle of the wall, where the hands leave room for one more.",
      "stonestep.camp":
        "STONESTEP\nA palisade on the first rise past the river. The giants walk past it every day.",
      "stonestep.fire":
        "A fire ringed with smooth round stones, picked up from where the giants rested.",
      "stonestep.hut":
        "A plains hut, its walls made of dried red clay. The ground trembles faintly underfoot.",
      "stonestep.shelter":
        "Aska's hut. Smooth stones are stacked along every wall, each from a different heap. You rest a while.",
      "titan-plains.nest":
        "A shallow scrape in the dust, full of round eggs as big as a head. Rows of scrapes like it stretch away across the flats.",
      "titan-plains.last-heap":
        "The last heap of smooth round stones, at the foot of the mesa. Past it there are no more, only the giants walking on the red plain.",
      "reedraft.camp":
        "REEDRAFT\nTwo huts on the north bank. Bundles of reeds lie drying everywhere, waiting to become rafts.",
      "reedraft.fire": "A smoky fire of reed stalks, with fish split and drying on racks above it.",
      "reedraft.hut":
        "Sula's hut, walled with woven reeds. Fishing spears are stuck in the thatch.",
      "reedraft.shelter":
        "Mira's hut. The river murmurs under the floor all night. You rest a while.",
      "greatriver.heap":
        "A heap of smooth round stones on the far bank. Beyond it the land opens out, red and flat, as far as you can see.",
      "duneholm.camp":
        "DUNEHOLM\nA fence of driftwood and bone round three huts. The egg-readers live here.",
      "duneholm.fire":
        "A low fire of dried scrub. Eggshells are laid out round it in rows, sorted by thickness.",
      "duneholm.hut": "A dune-folk hut, its walls packed with red sand against the heat.",
      "duneholm.shelter":
        "Yara's hut. It is cool inside, and shelves of shell fragments line the walls. You rest a while.",
      "flaming-cliffs.fighters":
        "Two skeletons in the sandstone, locked together: a little hunter's foot claw in a frilled grazer's throat, the grazer's beak clamped on the hunter's arm.",
      "flaming-cliffs.clutch":
        "A ring of long eggs laid in pairs, points inward, round an empty middle where something once sat.",
      "flaming-cliffs.eggs":
        "Round eggs as big as a head, half sunk in the sand. Their shells are thick and rough as sandstone.",
      "flaming-cliffs.heap":
        "A heap of smooth round stones beside the giant eggs. The next heap is a long way off, to the east.",
      "hornwatch.camp":
        "HORNWATCH\nA palisade on a rise above the plain. From here you can count every herd.",
      "hornwatch.fire":
        "A fire of dry grass and dung, burning low. Horn tips are lined up along the stones round it.",
      "hornwatch.hut": "A plains hut, its doorposts carved with frills and horns.",
      "hornwatch.shelter":
        "Brisa's hut. Through the gaps in the wall the whole plain murmurs and lows all night. You rest a while.",
      "hornfield.heap":
        "A heap of smooth round stones by the path. Beyond it the grass gives way to red sand, and the path goes on south.",
      "hornfield.skull":
        "A great horned skull, bleached white. One brow horn has a row of deep bite marks, and the bone has grown back over them.",
      "longhearth.camp":
        "LONGHEARTH\nTwo huts round a fire that has not gone out in three lifetimes.",
      "longhearth.fire":
        "A great fire of pine logs, banked high. Someone feeds it even now, in the light season.",
      "longhearth.hut":
        "Taavi's hut. The walls are stuffed with moss against the cold, and spears lean by the door.",
      "longhearth.shelter":
        "Hesk's hut. The fire's warmth comes in through the wall, and pine smoke hangs in the thatch. You rest a while.",
      "longnight-forest.heap":
        "A heap of smooth round stones, half sunk in thick moss. The heaps go on to the west, one after another.",
      "longnight-forest.bones":
        "A huge horned skull lies in the mud of the bank, its nose a rough flat lump. More bones are packed in the bank behind it.",
      "firstbloom.camp":
        "FIRSTBLOOM\nThe forest's capital, round the first tree to flower. Its petals drift over the palisade.",
      "firstbloom.tree":
        "A broad grey tree, its branches heavy with big white cups of flowers. Beetles crawl in every one.",
      "firstbloom.fire": "A cookfire of cone-wood. Petals have fallen in the ash.",
      "firstbloom.speaker": "Onni's hut. Knotted cords hang from the rafters, one for every song.",
      "firstbloom.trader": "Sela's hut. Baskets of cones, salt and amber are stacked to the roof.",
      "firstbloom.carver":
        "Tama's hut. Over the door, an old carving of a grazer with a spike on its nose.",
      "firstbloom.hut":
        "A forest home, thatched with broad leaves. A cup of water with a flower in it stands by the door.",
      "firstbloom.longhouse":
        "Firstbloom's longhouse. Travellers sleep under drying herbs, and the smell of blossom comes in all night. You rest a while.",
      "chalkmouth.camp":
        "CHALKMOUTH\nTwo huts above the river mouth, under the white cliffs. Nets dry on every post.",
      "chalkmouth.fire": "A driftwood fire. A flint blade lies by it, half knapped.",
      "chalkmouth.hut":
        "Ama's hut. Bones too big for any fish you know are stacked under the floor.",
      "chalkmouth.shelter":
        "Haru's hut. It smells of smoke and fish, and the sea is loud all night. You rest a while.",
      "chalk-coast.cliffs":
        "White cliffs, soft as old bone, banded with black rows of flint. Your fingers come away white.",
      "chalk-coast.nest":
        "A great hollow scooped in the sand, with a furrow from the sea on either side, wide as a cart.",
      "spraycliff.reef":
        "A post driven into the rock at the end of the beach, notched at every height the sea has gone out to. The lowest notch is fresh.",
      "stepping-isles.first-heap":
        "A heap of smooth round stones on a reef in the open sea, like the ones on the Redbed flats. Something very big rested here.",
      "stepping-isles.last-heap":
        "The last heap. West of it the reef runs out into firm wet sand, and white cliffs shine low across the water.",
      "highnest.camp":
        "Highnest. The nest-wardens' village, at the end of the long-necks' road. The post is carved with rows of tiny eggs, more than anyone could count.",
      "highnest.fire":
        "A fire of fern stems that smokes more than it burns. The smoke keeps the biting flies off the nests downwind.",
      "highnest.hut":
        "A nest-warden's hut. A string of empty eggshells, each as big as a fist, hangs across the door.",
      "highnest.shelter":
        "Teru's hut. A tally of notched sticks lines the walls, one for every summer of laying. You rest a while.",
      "fernwall.oldest-nest":
        "A nest scraped in the fern litter, wide as a hut floor. Under it, older nests; under those, older still.",
      "fernwall.tarn":
        "A cold tarn under the ledges. At dusk, insects rise off it in clouds, and small fliers drop from the rocks to meet them.",
      "first-wall.leaving":
        "The oldest painting: small giants coming out of eggs, then grown, walking away in two lines. One line goes into smoke. The other goes into waves.",
      "first-wall.nests":
        "Rows of nests painted in red earth, and over them, hand after hand pressed into the paint. Some are very small.",
      "fernhollow.camp": "FERNHOLLOW\nA camp at the jungle's edge. Fossils sleep under every fern.",
      "fernhollow.elder":
        "The elder is out tracking. Claw marks on the doorpost say she left before dawn.",
      "fernhollow.hut": "Drying herbs hang from the rafters. It smells of smoke and resin.",
      "fernhollow.hunters": "The hunters' hut. Spears and nets lean beside the door.",
      "fernhollow-cave.bed": "Your bed of furs. Your team curls up beside you for a nap...",
      "fernhollow-cave.painting":
        "Paintings cover the wall: long-necked giants, and a small figure running between their legs.",
      "fernhollow.fire":
        "The campfire crackles. Someone left a half-carved bone flute by the stones.",
      "fernhollow.waymark":
        "West, along the lake shore: Greatroot, the great camp of the Hollow.\nSouth: the old caves.",
      "greatroot.camp":
        "GREATROOT\nThe great camp of the Hollow, gathered round the oldest tree in the jungle.",
      "greatroot.lodge":
        "The Speaker's lodge. Notches on the doorpost count every season the camp has seen.",
      "greatroot.healer": "Roots hang from every beam, each bundle tied with a different knot.",
      "greatroot.trader":
        "Duna's trading hut. Baskets of nuts, lures and salves are stacked to the roof.",
      "greatroot.weaver":
        "Half-woven mats hang from a frame. The pattern is a river, seen from above.",
      "greatroot.fire":
        "The great fire never goes out. Someone feeds it before they sleep, every night.",
      "greatroot.tree":
        "The great tree. Its bark is ringed with scars of branches that fell long before anyone here was born.",
      "greatroot.longhouse":
        "The longhouse, open to every traveller. Your team curls up on the warm mats...",
      "sapwell.camp": "SAPWELL\nResin-tappers' camp. Mind the pots: the sap is sticky.",
      "sapwell.fire": "Pots of resin warm by the fire, slowly turning to gold.",
      "hollow.bones":
        "Ribs taller than you, and a skull you could sit in. Ferns grow through the eye sockets.",
      "hollow.pool": "Cold water seeps from the rock into a clear pool. Ferns crowd its edge.",
      "mossbank.camp":
        "MOSSBANK\nA stilt-dry camp in the heart of the fen, where every trail meets.",
      "mossbank.shelter":
        "A ranger's shelter, open to all travellers. Your team rests by the fire...",
      "mossbank.house":
        "Ren's hut. A fly-net full of holes hangs over the bed. Nobody could sleep under that.",
      "mossbank.trader": "A trader's hut. Shells, amber and dried fish hang in neat rows.",
      "mossbank.fire": "Reed smoke keeps the biting flies away. Mostly.",
      "mirefen.rockslide":
        "A rockslide buries the trail north. Nobody is getting through here yet.",
      "saltreef.shore":
        "SALTREEF COAST\nCareful in the shallows: some of what swims there is older than the sea.",
      "saltreef.rock": "Tiny spiral shells are pressed into this rock, like a frozen whirlpool.",
      "redcrag.gate":
        "REDCRAG\nThe hunters' home under the Crag, first among the red canyons. Leave your quarrels at the gate.",
      "redcrag.longhouse":
        "The hunters' longhouse. Travellers sleep on warm stones round the hearth. You rest a while...",
      "redcrag.crag":
        "THE CRAG\nA red spire the canyons were named after. A seam of dark flint runs along its foot.",
      "redcrag.trader":
        "Vado's hut. Hides, flint and strings of shells hang from the roof, all of it for trade.",
      "redcrag.home":
        "A hunter's hut. A spear leans by the door, and a hide is drying on the roof.",
      "redcrag.elder":
        "Horns and skulls line the walls. The chieftain will see you when you're ready.",
      "redcrag.hut":
        "Oskel's hut. Flint chips crunch underfoot, and half-made spearheads line the sill.",
      "redcrag.fire": "Meat sizzles on the fire. A hunter waves you away from her share.",
      "redcrag.rift": "Hot smoke pours from cracks in the earth. It's far too dangerous to go on.",
      "smoke-road.bones":
        "Old bones, half buried in the ash. Keep them at your left hand, the song says.",
      "smoke-road.stone":
        "A red stone, standing alone in the grey. Beyond it the smoke opens, and the air smells of rain on hot rock.",
      "stonefire.camp":
        "Stonefire. The Gate-folk's town, built round the old lava tower: a fire that turned to stone.",
      "painted-hollow.painting":
        "Giants painted on the black rock, a long line of them, walking into a cloud of smoke.",
      "stonefire.fire":
        "A fire of black stones that hold the heat all night. Nobody here ever lets it go out.",
      "stonefire.digger":
        "Tesh's hut. Shards of bone are laid out by the door in rows, oldest first.",
      "stonefire.trader": "Pahi's hut. Baskets of salt, salve and lures are stacked to the roof.",
      "stonefire.hut": "A Gate-folk hut, its walls plastered with grey ash.",
      "stonefire.longhouse":
        "The longhouse. Travellers sleep here, out of the ash. You rest a while.",
      "cinder-gate.smoke":
        "A stone at the mouth of the smoke, carved with a long-neck walking out of it.",
      "redfold.camp": "Redfold. The herd-singers' village, which moves when the long-necks do.",
      "redfold.fire":
        "A fire of dry dung, the only fuel on the flats. It burns low and smells of the herd.",
      "redfold.hut":
        "A herd-singer's hut. Its poles are lashed, not dug in, so it can be packed up in a morning.",
      "redfold.shelter": "Ebba's hut. Herd-singers rest here between songs. You rest a while.",
      "redbed-flats.heap":
        "A heap of round stones, far smoother than any other stone on the flats. Nobody piled them up.",
      "rainmark.camp": "Rainmark. The fen-folk's village, on the one rise the floods never reach.",
      "rainmark.fire": "A fire of tree-fern stalks. In a wet year they would never burn this well.",
      "rainmark.post":
        "Kiri's post. A notch for every day without rain, in rows that go nearly to the top.",
      "rainmark.hut":
        "A fen-folk hut, raised on a ring of stones against the floods that haven't come.",
      "rainmark.shelter":
        "Kiri's hut. The roof is woven to shed the heaviest rain. You rest a while.",
      "stilthaven.camp":
        "Stilthaven. The reef-gatherers' village, standing out over the warm sea on legs.",
      "stilthaven.hut":
        "A stilt hut. A ladder hangs from its floor down to the water, for low tide.",
      "stilthaven.shelter":
        "Pesa's hut. The sea slaps softly against the stilts below. You rest a while.",
      "spraycliff.camp":
        "Spraycliff. The tide-readers' hamlet, on the clifftop above the world ocean. On a rough day the spray comes over the huts.",
      "spraycliff.fire": "A fire of driftwood, burning green and blue with the salt in it.",
      "spraycliff.hut":
        "Imke's hut, roofed with driftwood. A long bone from something huge holds up the door.",
      "warmwell.camp":
        "Warmwell. Two huts by the only water for days in any direction. Someone has carved a spring into the post, worn smooth by the wind.",
      "warmwell.fire": "A small fire of dry scrub. Out here, wood is worth more than food.",
      "warmwell.spring":
        "The spring breathes steam through the salt. The water underneath is warm to the elbow, and tastes of stone.",
      "warmwell.hut":
        "A hut of sandstone slabs, roofed with scrub. Nobody lives in it; travellers do.",
      "warmwell.shelter":
        "Sabu's hut. The floor is warm from the spring beneath it. You rest a while.",
      "dry-heart.bone-spring":
        "Bones in the dry crust, all lying the same way: towards where the water was.",
      "spraycliff.bone-cliff":
        "The cliff is banded with bones: round discs as wide as a palm, laid end to end in rows. Some rows are a calf's length. Some are longer than a raft.",
      "spraycliff.shelter":
        "Wenna's hut. Through the gaps in the wall you can hear the sea, all night long. You rest a while.",
      "saltreef.hut": "Ketu's hut. Strings of drying fish sway in the sea wind.",
      "saltreef.hammock":
        "A hammock of woven palm hangs in the shade. Your team dozes to the sound of the waves...",
      "drumstone.camp":
        "DRUMSTONE\nHerd-keepers' camp. When the stone drum sounds, the giants come home.",
      "drumstone.drum":
        "A hollow stone, worn smooth by mallets. Its boom carries across the whole plain.",
      "drumstone.fire":
        "Cycad nuts roast in the embers. Someone is counting tally marks on a bone.",
      "drumstone.hut": "Rows of knotted cords hang inside, one knot for every calf born this year.",
      "drumstone.shelter": "The herd-keepers' shelter. Your team sleeps to the hum of the herd...",
      "longneck.nest":
        "A hollow scraped into the warm sand, ringed with shards of thick shell. Small tracks lead out of it, every one heading south into the bracken.",
      "coldspring.camp":
        "COLDSPRING\nWatchers of the heights. Speak softly: the pines carry every sound.",
      "coldspring.lodge": "A lodge warmed by the hot spring under its floor. Your team rests...",
      "coldspring.fire": "Pine resin crackles in the fire and fills the camp with a sharp smell.",
      "coldspring.paintings":
        "The walls are covered in fresh paintings of creatures, each one in its true colours.",
      "greypine.signal":
        "The watchers' signal fire. From here the plains, the red cliffs and the smoke beyond all lie below you.",
      "flatstone.camp":
        "FLATSTONE\nStone-readers of the lagoon. Mind where you step: some stones are older than the sea.",
      "flatstone.hut":
        "A hut of driftwood and palm. Your team sleeps to the hush of still water...",
      "flatstone.maren":
        "Maren's hut. Split stones are stacked to the roof, each with a scratch on its edge saying where it was found.",
      "flatstone.fire":
        "Fish bake on a flat stone over the coals. The stone is older than the fish.",
      "flatstone.slab-bird":
        "A split stone. Inside, a small creature with feathered wings, clawed fingers and a long bony tail, every feather pressed sharp.",
      "flatstone.slab-fish":
        "A split stone. A whole shoal of tiny fish lies inside, all facing the same way, as if they died in a single breath.",
      "flatstone.slab-crawler":
        "A split stone. A crab-like creature's trail winds across it and stops at the creature itself, right where it lay down.",
      "stillwater.gate":
        "Fallen rock fills the Reef Gate. Through the cracks you can hear the sea, but it no longer reaches the lagoon.",
      "shellmound.camp":
        "SHELLMOUND\nHome of the shell-folk. Every shell in this hill was somebody's dinner.",
      "shellmound.fire": "Shellfish steam open on hot stones. The empty shells go on the mound.",
      "shellmound.hut":
        "Strings of shells hang in the doorway and clack in the sea wind. Nobody here has ever seen a tall tree.",
      "shellmound.shelter":
        "A hut of driftwood and woven palm. Your team sleeps to the hush of the tide going out...",
      "tidewalk.post":
        "A post of bleached driftwood, notched from top to bottom: one notch for every year's lowest tide. The notches step down slowly at first, then faster and faster.",
      "tidewalk.cropwood":
        "This tree has been stripped bare up to the height of a hut. Above that line, its fronds are thick and green. Every tree in the wood is the same.",
      "sandwell.camp": "SANDWELL\nThe well-diggers' camp. Where the river ends, we dig.",
      "sandwell.fire":
        "A pot of well water simmers over the fire. Nobody here wastes a drop, not even the steam.",
      "sandwell.well":
        "A well, deeper than three people standing on each other's shoulders. Far down, something glints: the river, still running, under the sand.",
      "sandwell.hut":
        "Digging sticks lean by the door, their tips worn down to stubs. Every one has dug a well.",
      "sandwell.shelter":
        "A hut of dry branches and hides. Your team sleeps to the scrape of the diggers working through the night...",
      "lastwater.river-end":
        "The river comes this far and no further. A step downstream, the water sinks into the sand and is gone.",
      "lastwater.pit":
        "The skull of a big hunter, sunk to the eyes in pale mud. Around it, the mud is full of bones. Hardly any of them are long-necks'.",
      "lastwater.spike-bone":
        "A hunter's tail bone, sticking out of the mud. Right through the middle of it is a hole, round and smooth-edged, as wide as your thumb. It healed over: whatever made it, the hunter lived.",
      "torchreed.camp": "TORCHREED\nThe night-fishers' camp. Sweep before you sleep.",
      "torchreed.fire":
        "The fire is banked low through the day. At dusk, the night-fishers light their torches from it, one by one.",
      "torchreed.nets":
        "Nets hang to dry between two forked poles. Their knots are grey with ash, and a few are bitten clean through.",
      "torchreed.garden":
        "Ferns and horsetails grow behind the fence, swept clean of ash: the only green square in a grey wood.",
      "torchreed.hut":
        "Torches lie stacked by the door, their heads wrapped in resin-soaked bark, ready for the night.",
      "torchreed.shelter":
        "A hut of pine poles and bark, swept every morning. Your team sleeps through the grey afternoon...",
      "ashmere.glade":
        "A cone-flower, bowed under the ash. Brush it off: the cone at its heart is shut tight, and nothing sweet comes out.",
      "ashmere.bands":
        "The lake has cut its bank back into a low cliff. Thick dark lake mud, layer on layer, and between the layers, thin pale bands of old grey snow. You count eleven before the water.",
      "driftwall.camp": "DRIFTWALL\nThe sand-watchers' camp. One egg in ten.",
      "driftwall.fire":
        "The fire on the seaward side is heaped high with driftwood. Someone keeps it burning all night.",
      "driftwall.store":
        "Baskets of grey salt and dried fish. Under them, the sand has been scooped into a smooth hollow, warm to the touch, the size of two cupped hands.",
      "driftwall.hut":
        "Woven mats hang in the doorway, gritty with black sand however often they're shaken.",
      "driftwall.shelter":
        "A hut with a floor of warm sand. Your team sleeps soundly to the sound of the waves...",
      "driftwall.wall":
        "The driftwood is scored with long claw marks at knee height, and the sand along the wall is trodden flat into a path, as if something walks round and round it.",
      "emberstrand.nest":
        "A ring of hollows in the hot black sand, each one full of long pale eggs. More than you could count before the mother on guard noticed you.",
      "emberstrand.vent":
        "Steam breathes out of a crack ringed with cinders. Deep down, something glows. The sand around it is too hot to stand on for long.",
      "emberstrand.tracks":
        "Turtle tracks criss-cross the black sand: big ones climbing up from the sea and back down, and tiny ones from the buried nests, all heading for whatever shines brightest.",
      "saltreef.spirals":
        "A block of pale rock fallen from the headland. A coiled, ribbed shell is set in its face, turned to stone. Above, in the broken cliff, a band of them runs higher than any wave.",
      "lastwater.greenline":
        "The reeds here are still green. Press your hand to the sand between them: it is cool, and comes up damp.",
      "stillwater.bitter":
        "The water here is clear and dead still, and it smells of salt. On the bottom, fish lie whole, as if asleep. Nothing has come to eat them.",
    },
  },
  battle: {
    commands: { fight: "Fight", bag: "Bag", team: "Team", run: "Run" },
    wildAppears: (name: string): string => `A wild ${name} blocks your way!`,
    standsItsGround: (name: string): string => `${name} will not give way!`,
    cannotFlee: "There's no running from this one!",
    wildName: (name: string): string => `Wild ${name}`,
    goOut: (name: string): string => `Go, ${name}!`,
    comeBack: (name: string): string => `Come back, ${name}!`,
    whatWillDo: (name: string): string => `What will ${name} do?`,
    tooTiredForMoves: (name: string): string => `${name} is too tired for any of its moves!`,
    moveInfo: (
      cost: number,
      stamina: number,
      type: string,
      power: number,
      effect: string,
    ): string => `SP ${cost}/${stamina}\n${type}\nPower ${power}\n${effect}`,
    effects: {
      recoil: "Recoil",
      drain: "Feeds",
      quick: "Strikes first",
      keen: "Lucky",
      wind: "Winds",
      lastStand: "Last stand",
    },
    recoiled: (name: string): string => `${name} is shaken by its own blow!`,
    drained: (name: string, amount: number): string => `${name} took back ${amount} HP.`,
    winded: (name: string): string => `${name} is left short of breath!`,
    typeless: "None",
    notEnoughStamina: "Not enough\nstamina!",
    bagEmpty: "Nothing in your bag can help here.",
    bagTitle: "BAG",
    whoNext: "Who goes out next?",
    whoStepsIn: "Who should step in?",
    useOnWhom: (item: string): string => `Use the ${item} on whom?`,
    nobodyThere: "Nobody is there.",
    alreadyOut: (name: string): string => `${name} is already out there!`,
    tooWornOut: (name: string): string => `${name} is too worn out to fight.`,
    outOfStamina: (name: string): string => `${name} is out of stamina!`,
    usedMove: (name: string, move: string): string => `${name} used ${move}!`,
    missed: "The attack missed!",
    critical: "A lucky strike!",
    superEffective: "It hits a weak spot!",
    notVeryEffective: "It barely leaves a mark...",
    collapsed: (name: string): string => `${name} collapsed!`,
    threwLure: (item: string): string => `You threw an ${item}!`,
    usedItem: (item: string): string => `You used a ${item}.`,
    recoveredHp: (name: string, amount: number): string => `${name} recovered ${amount} HP.`,
    regainedSp: (name: string, amount: number): string => `${name} regained ${amount} SP.`,
    revived: (name: string, hp: number): string => `${name} is back on its feet with ${hp} HP!`,
    escaped: "You slipped away safely!",
    noEscape: "No escape this time!",
    gainedXp: (name: string, amount: number): string => `${name} gained ${amount} XP.`,
    levelUp: (name: string, level: number): string => `${name} reached Lv${level}!`,
    grewInto: (name: string, stage: GrowthStage): string =>
      `${name} grew into ${STAGES_WITH_ARTICLE[stage]}!`,
    learned: (name: string, move: string): string => `${name} learned ${move}!`,
    wantsToLearn: (name: string, move: string, max: number): string =>
      `${name} wants to learn ${move}, but it already knows ${max} moves.`,
    forgetPrompt: (move: string): string => `Forget a move to make room for ${move}?`,
    didNotLearn: (name: string, move: string): string => `${name} did not learn ${move}.`,
    forgetWhich: (move: string): string => `Forget which\nmove for\n${move}?`,
    forgotAndLearned: (name: string, forgotten: string, move: string): string =>
      `${name} forgot ${forgotten} and learned ${move}!`,
    tamed: (name: string): string => `${name} was tamed!`,
    shookOff: (name: string): string => `${name} shook off the lure at once!`,
    brokeFree: "So close! It broke free.",
    joinedTeam: (name: string): string => `${name} joined your team!`,
    sentToStorage: (name: string): string => `Your team is full, so ${name} was sent to storage.`,
    released: (name: string): string => `There is no room left, so ${name} returned to the wild.`,
    newDexPage: (name: string): string => `${name} has a page in the Dino-Dex now.`,
    prize: (amount: string): string => `Your purse grows by ${amount}.`,
    teamWornOut: "Your team is worn out...",
    hurryHome: "You hurry home, where everyone gets some rest.",
    hurryToShelter: "You hurry back to your shelter, where everyone gets some rest.",
  },
  menu: {
    entries: {
      team: "Team",
      storage: "Storage",
      quests: "Quests",
      dex: "Dino-Dex",
      fossils: "Fossils",
      bag: "Bag",
      map: "Map",
      save: "Save",
      options: "Options",
      crafts: "Crafts",
      about: "About",
      link: "Link here",
      close: "Close",
    },
    shelter: {
      linked: "You're linked to this shelter now. If your team is beaten, you'll wake up here.",
      alreadyLinked: "You're already linked to this shelter.",
    },
    played: {
      title: "Time played",
      value: ({ days, hours, minutes }: PlaytimeParts): string =>
        [days > 0 ? `${days} d` : "", days + hours > 0 ? `${hours} h` : "", `${minutes} min`]
          .filter((part) => part !== "")
          .join(" "),
    },
    about: {
      music: "Music",
      sounds: "Sounds",
      excerpt: "(excerpt)",
      licence: "CC BY 4.0: creativecommons.org/licenses/by/4.0",
    },
    options: {
      checking: "Checking your account...",
      fullScreen: (on: boolean): string => `Full screen: ${on ? "on" : "off"}`,
      music: (percent: number): string => `Music: ${percent === 0 ? "off" : `${percent}%`}`,
      effects: (percent: number): string => `Sounds: ${percent === 0 ? "off" : `${percent}%`}`,
      fullScreenFailed: "The browser did not allow full screen.",
      back: "Back",
      signInQuestion: "Back your game up online? You will get a sign-in link by email.",
      signOutQuestion: "Sign out? Your game stays saved on this device.",
      signedOut: "Signed out. Your game is now saved on this device only.",
    },
    team: {
      choose: "Choose a team member.",
      options: { summary: "Summary", recall: "Moves", move: "Move", store: "Store", back: "Back" },
      nothingForgotten: (name: string): string => `${name} has forgotten none of its moves.`,
      recallWhich: (name: string): string => `Which move should ${name} take up again?`,
      insteadOf: (move: string): string => `Which move makes room for ${move}?`,
      recalled: (name: string, move: string): string => `${name} took up ${move} again!`,
      whatAbout: (name: string): string => `What about ${name}?`,
      moveWhere: (name: string): string => `Move ${name} where?`,
    },
    storage: {
      title: "Storage",
      count: (stored: number, max: number): string => `${stored}/${max}`,
      empty: "Nobody is in storage.",
      choose: "Choose a creature to bring into the team.",
      options: { take: "Take", swap: "Swap", back: "Back" },
      swapWith: (name: string): string => `Swap ${name} with which team member?`,
      taken: (name: string): string => `${name} joined the team.`,
      swapped: (joined: string, left: string): string =>
        `${joined} joined the team, and ${left} went to storage.`,
      stored: (name: string): string => `${name} went to storage.`,
      errors: {
        noneStanding: "Your team must keep one member who can still battle.",
        storageFull: "Storage is full.",
        teamFull: "Your team is full.",
      },
    },
    summary: {
      stageAndSpecies: (stage: string, species: string): string => `${stage} ${species}`,
      stats: (
        hp: string,
        stamina: string,
        attack: number,
        defense: number,
        speed: number,
      ): string =>
        [
          `HP       ${hp}`,
          `Stamina  ${stamina}`,
          `Attack   ${attack}`,
          `Defense  ${defense}`,
          `Speed    ${speed}`,
        ].join("\n"),
      growth: (xp: number, toNext: string): string => `Exp      ${xp}\nNext Lv  ${toNext}`,
      moves: "MOVES",
      move: (name: string, type: string, power: number, cost: number, effect: string): string =>
        `${name.padEnd(21)}${type.padEnd(12)}Pow ${String(power).padEnd(5)}SP ${String(cost).padEnd(4)}${effect}`.trimEnd(),
    },
    fossils: {
      title: "KEPT IN STONE",
      total: (count: number): string => `Found ${count}`,
      empty: "You haven't found anything kept in stone yet. Dig where the ground is old.",
      unread: (name: string): string =>
        `${name}, kept in stone. A stone-reader could tell you more about it.`,
    },
    dex: {
      title: "DINO-DEX",
      totals: (seen: number, caught: number): string => `Seen ${seen}   Caught ${caught}`,
      caught: (name: string, types: string): string => `${name}: ${types}. Tamed!`,
      seen: (name: string): string => `${name} has been seen, but not tamed yet.`,
      unknown: "Not discovered yet.",
      number: (number: string): string => `No.${number}`,
      facts: (types: string, sizeLabel: string, size: string, weight: string): string =>
        [`Type     ${types}`, `${sizeLabel.padEnd(9)}${size}`, `Weight   ${weight}`].join("\n"),
      period: "Period",
      length: "Length",
      wingspan: "Wingspan",
      meters: (value: string): string => `${value} m`,
      kilograms: (value: string): string => `${value} kg`,
      tameToLearn: "Tame one to learn more about it.",
    },
    crafts: {
      title: "CRAFTS",
      skill: (
        profession: string,
        level: number,
        into: number,
        span: number | null,
        needsMaster: boolean,
      ): string =>
        `${profession} Lv${level}  ${needsMaster ? "MASTER" : span === null ? "MAX" : `${into}/${span}`}`,
      make: "Make",
      needs: "Needs",
      makes: "Makes",
      made: (items: string): string => `You made ${items}.`,
      skillTooLow: (profession: string, level: number): string =>
        `You need ${profession} level ${level} to make this.`,
      missingIngredients: "You don't have everything this needs. Gather some more first.",
      bagFull: "Your bag has no room for it.",
    },
    bag: {
      money: "Money",
      empty: "Your bag is empty.",
      lureHint: "Save it for when a wild creature shows up.",
      materialHint: "Something to craft with. Open Crafts from the menu.",
      errandHint: "Somebody is waiting for this.",
      useOnWhom: (item: string): string => `Use the ${item} on whom?`,
      recovered: (name: string, amount: number, stat: string): string =>
        `${name} recovered ${amount} ${stat}.`,
      collapsed: (name: string): string =>
        `${name} is too worn out. Rest in a camp, or wake it with a tonic.`,
      revived: (name: string, hp: number): string => `${name} is back on its feet with ${hp} HP!`,
    },
    save: {
      summary: (player: string, dex: number, team: number, time: string): string =>
        [
          `Player      ${player}`,
          `Dino-Dex    ${dex}`,
          `Team        ${team}`,
          `Time        ${time}`,
        ].join("\n"),
      question: "Save your progress?",
      saving: "Saving...",
      saved: (player: string): string => `${player} saved the game.`,
      failed: "The game could not be saved. Your browser may be blocking storage for this site.",
      cloud: {
        synced: "It is also backed up to your account.",
        signedOut: null,
        unreachable: "The online backup failed. It will be tried again on your next save.",
        newerElsewhere:
          "Your account holds a newer save from another device, so the online copy was kept.",
        rejected: "The server refused the online backup of this save.",
      },
    },
  },
  professions: {
    herbalism: "Herbalism",
    mining: "Mining",
    digging: "Digging",
  },
  board: {
    title: "ASKED OF PASSERS-BY TODAY",
    wiped: "The board is wiped clean every day.",
    beat: (count: number, species: string): string => `Beat ${count} ${species}`,
    tame: (species: string): string => `Tame a ${species}`,
    states: { open: "New", active: "", ready: "Done!", claimed: "Paid" },
    hints: {
      open: (pay: string): string =>
        `A: take it on. Pays ${pay}. Only creatures met in this region from now on count.`,
      active: "Under way. Only creatures met in this region count.",
      ready: (pay: string): string => `A: rub the line out and take your ${pay}.`,
      claimed: "Done and paid. Something else will be asked tomorrow.",
    },
    taken: "You scratch your mark beside the line.",
    done: "You rub the line out. The camp's share is left under the board for you.",
  },
  quests: {
    acceptPrompt: (title: string): string => `Take on "${title}"?`,
    accepted: (title: string): string => `New quest: ${title}`,
    declined: "Come back if you change your mind.",
    completed: (title: string): string => `Quest complete: ${title}`,
    placeReached: "Quest objective reached",
    money: (amount: string): string => `Your purse grows by ${amount}.`,
    item: (item: string, count: number): string => `You received ${item} x${count}.`,
    handedOver: (name: string, item: string, count: number): string =>
      `You give ${name} ${item} x${count}.`,
    mastery: (profession: string, level: number): string =>
      `${profession} can now grow up to level ${level}!`,
    log: {
      title: "QUESTS",
      empty: "No quests under way. Those with a ! over their head may need your help.",
      defeat: (species: string | null, done: number, count: number): string =>
        `Beat ${species === null ? "wild creatures" : `wild ${species}`}: ${done}/${count}`,
      catch: (species: string | null, done: number, count: number): string =>
        `Tame ${species === null ? "wild creatures" : `wild ${species}`}: ${done}/${count}`,
      visit: (area: string, done: number, count: number): string =>
        `Reach ${area}: ${done}/${count}`,
      setBattle: (species: string, done: number, count: number): string =>
        `Beat or tame the ${species}: ${done}/${count}`,
      gather: (item: string, done: number, count: number): string =>
        `Gather ${item}: ${done}/${count}`,
      craft: (item: string, done: number, count: number): string =>
        `Make ${item}: ${done}/${count}`,
      deliver: (item: string, done: number, count: number): string =>
        `Bring ${item}: ${done}/${count}`,
      show: (species: string, done: number, count: number): string =>
        `Have a ${species} in your team: ${done}/${count}`,
      team: (done: number, count: number): string =>
        `Have ${count} creatures in your team: ${done}/${count}`,
      dig: (species: string | null, done: number, count: number): string =>
        `Dig ${species === null ? "creatures" : species} out of the stone: ${done}/${count}`,
      perform: (tune: string, area: string, done: number, count: number): string =>
        `Play ${tune} at ${area}: ${done}/${count}`,
      reportTo: (name: string): string => `Report to ${name}.`,
    },
  },
  tune: {
    keys: "▲ higher   ▼ lower   ▶ the same\nB: put the pipe away",
    lowered: "You lower the pipe.",
    known: "Your fingers know the way now. You play it through, from the first note to the last.",
    listening: "B: stop listening",
  },
  shop: {
    browse: "Have a look at my wares?",
    title: "WARES",
    purse: (amount: string): string => `Purse ${amount}`,
    howMany: "How many?",
    count: (count: number, cost: string): string => `x${count}\n= ${cost}`,
    buy: "Buy",
    more: "More",
    bought: (item: string, count: number, cost: string): string =>
      `You bought ${item} x${count} for ${cost}.`,
    cannotAfford: "You can't afford that.",
    bagFull: "Your bag has no room for more of those.",
    farewell: "Safe travels. Come back when your bag is light.",
  },
  worldMap: {
    title: (continent: string, periods: readonly GeologicUnit[]): string =>
      `${continent} – ${new Intl.ListFormat("en").format(periods.map((period) => UNITS[period]))}`,
    youAreHere: (name: string): string => `You are here: ${name}`,
    levels: (min: number, max: number): string => (min === max ? `Lv ${min}` : `Lv ${min}–${max}`),
  },
  account: {
    deviceOnly: "Your game is saved on this device only.",
    signIn: "Back up online",
    email: "Email address",
    send: "Send link",
    cancel: "Cancel",
    sending: "Sending...",
    linkSent: (email: string): string =>
      `A sign-in link is on its way to ${email}. Open it on this device.`,
    signedIn: (email: string): string => `Backed up online as ${email}`,
    signOut: "Sign out",
    invalidEmail: "That email address does not look right.",
    disposableEmail: "Throwaway email addresses can't hold a backup. Use one you keep.",
    noMailServer: "That email domain doesn't receive mail. Check the address.",
    unverifiedEmail: "That address couldn't be checked just now. Try again in a moment.",
    tooManyRequests: "Too many attempts. Wait a minute, then try again.",
    unreachable: "The server cannot be reached right now.",
    linkFailed: "That sign-in link has expired or was already used. Ask for a new one.",
  },
};

export type Messages = typeof en;
