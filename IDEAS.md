# Ideas

The roadmap first, then loose notes for later.

## Roadmap

Built in this order:

1. **World structure.** Continents, regions, themes and level bands (see "World: continents"). Done.
2. **Cave start.** The player starts in a cave home next to Fernhollow camp. Done.
3. **Navigation.** A minimap, and region level ranges on the region banner and the world map. Done.
4. **Quests.** The main progression, which gives the world its direction. Started: the system, place objectives, set battles, the whole Red Cliffs story, the Stillwater Lagoon, Tidewalk Isle, Lastwater Basin, Ashmere Woods and Emberstrand chains, and the first side quests.
5. **Species by period.** Each continent hosts the species of its period. Fossil dig sites, dex filters per period. Started: Longneck Plains, Greypine Heights, Stillwater Lagoon, Tidewalk Isle, Lastwater Basin, Ashmere Woods and Emberstrand host only Jurassic species.
6. **Scale-egg catching.** An egg made of scales replaces the Amber Lure.
7. **Professions and crafting.**
8. **More continents.** One per period.
9. **Multiplayer.**

Music comes later, as audio files made outside the code: one track per theme, played in every region of that theme.

## Setting: a Jurassic world

- The world feels Jurassic. The player starts out living in a cave; villages only appear later in the journey.
- Fernhollow camp gets a cave home next to it. That needs cave tiles (rock walls, cave floor, entrance, torches) and probably darkness with torchlight.
- Decided: the Jurassic is the home continent, where the game starts. The other periods are other continents, reached later.

## World: continents

Several continents, each with its own regions and camps, like the zones of a large online RPG.

Decided:

- Each continent belongs to one geological period. The Jurassic continent comes first. Other candidates: Triassic, Cretaceous, Ice Age, and one for the older eras (Cambrian to Permian) so every species has a home.
- A continent has several regions. Each region keeps roughly the same creature level band throughout, so its level range can be shown ("Mirefen · Lv 5–9").
- Each region has a theme that sets its look (tiles, battle background) and its music. Themes are shared between regions and continents: sand and bones, jungle, marsh, shore, and so on. There is one theme per kind of land, not one per region.

Open:

- Are level bands only guidance, with quests doing the real gating (blocked passes, places that need a quest done first)?

## Maps and navigation UI

Built: a minimap with the nearby exits, a key and a touch button for the world map, and level ranges on the region banner and the world map.

- Still open: a hand-drawn world overview per continent, on top of the map painted from the Tiled maps.
- Once there are several continents, the world map could switch between them.

## Quests

Decided:

- Quests lead the player through every region, like the zone quests of a large online RPG, and speed up experience. They stay optional: they never close off a place, and a player who would rather battle alone can ignore them all.
- Every quest is a small written scene, tied to the Jurassic, its dinosaurs and the tribe's life. No "kill 10 rats" without a reason in the story.
- Built: quests unlock in chains, objectives to beat or tame creatures (by species and map) or to reach a named place, rewards (experience for every standing team member, money, items), characters with markers (! new, ? hand in, grey ? waiting), conversations, a quest log in the start menu, and the first chain in Verdant Hollow.

### Main story: the Red Cliffs (Laurasia)

An Allosaurus has come down from the red cliffs of Redcrag and is pushing creatures out of their homes. Each region tells part of why.

1. **Verdant Hollow (Lv 2–5), built.** Before Dawn (Tavo sends you after Elder Ysa), Small Teeth (beat 4 Compsognathus, which turn out to be fleeing), A Second Partner (tame a creature), Word for the Warden (carry the news to Mirefen).
2. **Mirefen (Lv 5–9), built.** Warden Ossa says the herds left the fen three nights ago.
   - Empty Reeds: follow the herds' trail to the Far Lake, where the Lystrosaurus huddle facing away from the cliffs.
   - Stuck in the Mud: a young Diplocaulus is caught in the deep mud the stampede churned up; tame it to bring it out.
   - The Rockslide: Ossa thinks the beast's passing brought down the rocks over the north trail. Its tracks in the rubble turn east.
   - Smoke from the East: Ossa sends you to Chieftain Varga of the Redcrag hunters, who know the cliffs.
3. **Saltreef Coast (Lv 8–12).** A side road: something big has been eating stranded fish on the shore at night.
   - Night Thieves, built: Ketu the fisher asks you to find out what. Not the Allosaurus: a starving pack of Rhamphorhynchus that lost their cliff nests to it.
   - Eye of the Deep, built: the Ichthyosaurus come close to shore because they follow fish driven in by warming deep water. The sea is waking too.
   - The spiral shells in the rocks (ammonites) lead to the first fossil dig, as a lead-in to fossils (roadmap step 5).
4. **Redcrag Badlands (Lv 11–15).** The hunters want to kill the beast; the player's tribe wants to understand it.
   - A Share of the Fire, built: prove yourself to the hunters by beating a Gorgonops.
   - The Smoking Rift, built: the earth is waking up in the canyon, and the heat drove the Allosaurus out. The beast is not the real threat.
   - Where the Giants Went, built: the long-necks fled south and the beast followed; Varga sends you to the herd-keepers.
5. **Longneck Plains (Lv 15–19), built.** Herd-keeper Hadu at Drumstone follows the long-neck herds.
   - Night Raiders: Ornitholestes packs panic the herd at night; beat five.
   - Counting Heads: count the stragglers at Bonewater Ford and the Cycad Grove. The herd's old bull is missing, and the beast's tracks follow him east.
   - The Long Tracks: Hadu sends you to Ilka the Watcher in the heights.
6. **Greypine Heights (Lv 19–23), built.** Ilka paints every creature that passes, in its true colours.
   - Signal Fire: from Signal Ridge, the beast and the old bull are seen walking west side by side, heading home to the burning cliffs.
   - Crested Raiders: Guanlong came down from the peaks while the beast was there; beat four.
   - Painted Wings: tame an Anchiornis so Ilka can paint it.
7. **Back to Redcrag (Lv 23–26), built.** Ilka's last words point back to Varga.
   - Home Is Burning: Ilka sends you to warn Varga, whose hunters go up to the rift at dawn.
   - Before the Spears: face the Allosaurus at the Smoking Rift first, in a set battle (Lv 26). Beating it or taming it are both endings, and Varga tells a different one: beaten, it limps into the smoke with the old bull behind it; tamed, it follows you and the bull goes on alone. Either way the bull knows a road through the smoke.
   - The Long-Necks' Road: back home, Ysa's cave painting and her grandmother's song tell of giants who came through the smoke from a land where the world is older: the way to the next continent and period.

### Stillwater Lagoon (Lv 24–28), built

North of Greypine Heights, through the river gorge. Flatstone's stone-readers split the lagoon's limestone and find creatures kept inside: a lead-in to fossils.

- Feathers in Stone: Ilka can't paint a split stone with a feathered creature in it, so she sends you to whoever split it, Maren the Stone-Reader.
- Stone-Birds: tame an Archaeopteryx so Maren can hold a living one beside the stone.
- The Reef Gate: the tide has stopped coming in. The waking earth shook a rockfall into the lagoon's only channel to the sea, and something big is trapped inside.
- Shell-Crackers: starving Machimosaurus crawl ashore at night; beat three.
- The Shadow Under the Rafts: face the trapped Liopleurodon by the Gate (set battle, Lv 29) so Flatstone can dig it open. Beaten, it leaves with the returning tide; tamed, it follows you.
- Stone and Colour: carry Maren's finest stone-bird to Ilka, to hang beside her paintings.

### Tidewalk Isle (Lv 12–16), built

South of Ketu's hut, the falling tide has uncovered a sandbar to an island whose long-necks (Europasaurus) shrank to fit it. The sea kept it safe; now mainland hunters cross on every dry day.

- Across the Tidewalk: Ketu sends you over his grandfather's sandbar to find the shell-folk of Shellmound and Ondi the Tide-Reader.
- The Cropped Wood: every tree in the long-necks' wood is stripped bare to the height of a hut. The island made them small.
- Strangers on the Sand: Dilophosaurus from the mainland hunt the young long-necks; beat three.
- The Big Prints: a Megalosaurus crossed in the night (set battle, Lv 17). Beaten, it swims back to the mainland; tamed, it follows you.
- When the Sea Goes Out: the tide post's notches step down faster every year. One day the island will join the mainland; Ondi sends word to Ketu, who will be Shellmound's neighbour.
- Small Wonder (side): tame a Europasaurus and show it to Hadu, so the mainland remembers the island's long-necks.

### Lastwater Basin (Lv 28–32), built

South of the Longneck Plains, the plains' river has stopped running. The young long-necks that grew up alone in the bracken walk down its dry bed together, with no old cow to lead them, to the one pool left in the basin. The well-diggers of Sandwell dig down to the river still running under the sand.

- The River Stops: Pell sends you after the young herd, down the riverbed to Oru the Well-Digger.
- The Last Pool: every herd crowds the last water; the young ones stand back, with nobody to show them a safe way down.
- The Bone Pit: the pale mud by the pool holds mostly hunters' bones. A trapped calf calls, and the hunters that come for it sink too.
- The One Who Waits: a Torvosaurus lies on the only firm way down to the water (set battle, Lv 32). Beaten, it limps off; tamed, it follows you. Either way the young herd drinks, but the pool keeps falling.
- Sleepers in the Mud: tame a Ceratodus, the mud-fish the diggers find asleep in the sand. It crawls downstream, and Oru remembers his grandmother's song: where the reeds stay green, the river runs under.
- Where the Reeds Stay Green: walk ahead of the young herd down the channel to the Greenline.
- A Herd of Their Own: tell Pell the young herd found its own water and will remember the way.
- A Hole in the Bone (side): a hunter's tail bone in the pit has a healed hole through it. Beat two Stegosaurus, then take it to Old Kell, whose uncle met a plated one's tail.
- Taller Than the Painting (side): Ysa sends you to face a Brachiosaurus, the giant of her grandmother's cave painting, with its head above the trees.

### Ashmere Woods (Lv 32–36), built

East of Greypine Heights, a cold lake in a pine forest under the Greyhead, an old mountain that has begun to breathe ash. The night-fishers of Torchreed fish by torchlight and sweep their camp clean every morning. The grey snow has buried the cone-flowers, the eye-wings (Kalligramma) that drank from them are gone, and everything that ate them is starving.

- Grey Snow in Summer: ash falls on Ilka's paintings; she sends you east to see that the night-fishers are all right, and Joro tells you to listen to the night.
- The Quiet Nights: the nights have gone silent; tame a starving glider (Volaticotherium) fallen from the pines.
- Under the Grey: the Starcone Glade's cone-flowers are bowed under the ash. Joro remembers his grandmother's song of the Quiet, but never listened to its last verse.
- Crests by Torchlight: hungry Monolophosaurus prowl the huts now that the herds have gone; beat three.
- The Neck Over the Fence: a starving Mamenchisaurus eats the swept garden over its fence (set battle, Lv 36). Beaten, it walks off along the shore; tamed, it follows you.
- The Last Verse: the song came from the west; Ysa's grandmother sang it to her in a fever. It's a song about getting better: ferns first, then flowers, then wings, and the night sings again.
- Ferns First: green fern coils push through the ash on the Fiddlehead Slope; Joro lights the torches again so the eye-wings can find the camp.
- The Night Sings Again: tame the first eye-wing back and take it to Ilka, who paints it beside the grey snow on her wall.
- The Net Thief (side): something with fur and a scaly, paddle-flat tail robs the underwater nets: a Castorocauda.
- Kept in Grey (side): Maren gets a stone from the east that kept a glider's fur. The lake's cut bank shows eleven pale ash bands in the dark mud: eleven Quiets, and the lake came back after every one.

### Emberstrand (Lv 36–40), built

South of Ashmere Woods, the lake's river reaches the sea across black sand that old fire keeps warm all year, and everything on the coast comes there to lay. The sand-watchers of Driftwall live behind a wall of driftwood and keep one law: one egg in ten from the turtles, never one from the hunters' nest.

- The Message Stick: Joro gets a carved stick from Driftwall that says to stay away; the sand-watchers have never said that to anyone.
- Round the Wall: striped hunters (Lourinhanosaurus) circle the wall every night, calling; beat three. They come closest to the store hut.
- The Great Nest: the hunters' mothers share one nest among the steam vents. One hollow is empty, and small bare footprints lead back to the camp.
- Under the Store Hut: Lusa's son Tilo took the egg and hatched it in the warm sand under the hut. Everything on the beach leaves; he wanted one thing that stays.
- The Same Call: tame a grown hunter to see what it does with the chick. It answers his call: the hunters were never hunting the camp, they were answering him.
- The Mother on the Nest: hold off the mother guarding the nest (set battle, Lv 40) so Tilo can give the chick back. Beaten, she lies back down over him; tamed, another mother takes her place.
- A New Message Stick: Tilo carves a new stick for Joro, with an open hand: come, the trade's on.
- Toward the Brightest Light (side): turtle hatchlings crawl toward the fires the camp keeps high against the hunters, instead of toward the moon on the sea.
- The Moon on the Water (side): with the fires out, tame a turtle mother (Plesiochelys) for Tilo, who learns that the hunters stay and the turtles go, and both are mothers.

### Side quests by region

Built: The Unfinished Flute, Stings in the Reeds, A Finished Song and Wings Against the Flies (Tavo's brother Ren, the Mossbank snorer, who carved the bone flute and can't sleep for the biting flies); Washed Ashore (a storm strands a Plesiosaurus on Ketu's beach, set battle); Her Own Share and The Last Trophy (Sefa feeds her proud grandfather Old Kell, who wants to see Old Scar the Postosuchus beaten, set battle); Lost Teeth (Ilka painted young and adult Limusaurus as two creatures); Knots Without Calves, The Run to the Bracken and A Knot for Each (Hadu's apprentice Pell finds that long-necks bury their eggs and walk away, and the calves grow up alone in the bracken); Bitter Water, A Trail With an End and Where It Was Going (Maren learns why the lagoon keeps its dead whole, and Ysa reads a crawler's last walk in stone); The Fish That Looked Up and Halfway Out of the Water (Ossa's reed-cutters see a fish with a neck, and Ysa wonders whether something once had to be the first to try walking); Black at the Heart, The Colour of the Living and Ink Returned (Maren splits a dart-squid whose ink still works, Ilka paints a living one with it, and sends Maren a painting on stone).

- **Verdant Hollow:** a Brachiosaurus herd crossing the region, now that Ysa knows the giants of her painting are real; the drying racks (gather herbs once professions exist).
- **Mirefen:** the trader's stock grows as you bring him dried fish and amber.
- **Saltreef Coast:** a fisher needs an Ichthyosaurus seen up close; collect spiral shells for a necklace.
- **Redcrag Badlands:** spear-makers need flint from the rift's edge.

### Mechanics to add as the quests need them

- Objective kinds: deliver items, see a species, win a battle with a given species in the team, gather and craft (with professions), dig a fossil (with fossils).
- Set battles, built: a fixed creature and level waiting on the map while its quest is under way, that cannot be fled and leaves once beaten or tamed.
- Choices: answers that change the next quest or the ending of a chain. Built so far: a set battle's outcome (beaten or tamed) picks how its quest ends.
- The world reacting: characters moving after a chain (Ysa back in camp), tracks drawn on the ground at the ford, the rockslide cleared later in the story.
- Guidance: quest givers and targets on the minimap and the world map, one tracked quest shown on the overworld, abandoning a quest.
- Repeatable hunts for players who like farming: a daily task board in each camp, small rewards, never needed for the story.
- Rewards later on: recipes, silver and gold scale eggs, outfits for the player, standing with each camp that improves its trader's stock.
- Quest levels shown against the team's level; quests far below the team could give less experience.

### Open

- Should the main story ever open a place (the rockslide north of Mirefen), or should every place stay open and only the story point the way?
- The currency's name for rewards ("Your purse grows by 50" for now): shells, amber, something else?
- Fainted team members get no quest experience. Keep that, or reward the whole team?

## Species: period

Every dex entry already records its period ("Late Jurassic, ~155–145 million years ago"). Options:

- Decide where a species lives: the continent of its period.
- Fossil dig sites per period, for reviving creatures from fossils.
- Dex filters and completion rewards per period.

## Catching: scale egg instead of lure

The catching item becomes an egg made of scales (écailles) instead of the Amber Lure.

- It comes in silver and gold. What the metal changes is still open: catch rate, or which creatures it can hold.
- Open: what catching an adult into an egg means in the story, for example a protective shell it curls into.
- It could link to reviving creatures from fossils.

## Professions and crafting

Gathering and crafting professions, like the trades of a large online RPG.

- Gathering: herb picking (ferns, cycads, horsetails), mining (amber, flint, ore), fishing, fossil digging.
- Crafting: healing potions and salves from herbs, scales and tools, gear.
- Leatherworking clashes with befriending creatures. A softer version could use shed scales, molted feathers or eggshell fragments instead.
- Recipes could unlock with profession level, giving progression outside battles. Fern Salve and Cycad Nut become craftable rather than only bought.

## Multiplayer

Trading and battles between players. The architecture leaves room for a separate realtime service. Creatures already have unique IDs and original-trainer IDs.
