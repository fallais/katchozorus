# Ideas

The roadmap first, then loose notes for later.

## Roadmap

Built in this order:

1. **World structure.** Continents, regions, themes and level bands (see "World: continents"). Done.
2. **Cave start.** The player starts in a cave home next to Fernhollow camp. Done.
3. **Navigation.** A minimap, and region level ranges on the region banner and the world map. Done.
4. **Quests.** The main progression, which gives the world its direction.
5. **Species by period.** Each continent hosts the species of its period. Fossil dig sites, dex filters per period.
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

Quests give the journey its direction. Ideas so far:

- A main quest line that leads from the cave to the other regions and later to other continents.
- Side quests from people in camps: find a species, bring materials, beat a strong wild creature.
- Rewards: items, money, access to new places.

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
