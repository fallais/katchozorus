# Audio

## Direction

- Calm, warm and slow, with tribal touches: wooden flutes, soft hand drums, strings, a nature-documentary feel. Not 8-bit, not epic.
- Music follows the region theme (jungle, marsh, shore, badlands, plains, highland), not each region.
- Licenses must allow selling the game: CC0, CC-BY or OGA-BY only. No NC, no ND, no AI-generated tracks. Every track is credited in-game, with "excerpt" when trimmed.
- Format: Opus in WebM only, no AAC fallback. Music stereo at 48 kbps; sound effects mono in one sprite file. Raise the music bitrate if flutes or strings sound harsh in game.
- Loading: music downloads only when it is about to play, and not at all while the music volume is off. Web Audio keeps only the playing track and the one fading out, for gapless loops without the memory cost. The menu theme is decoded before the first input and starts on it without a fade; later tracks fade in. The sound-effect sprite loads as the game starts, decoded the same way, and a sound asked for before audio is allowed is skipped rather than played late.
- YouTube claims: Scott Buckley and Alexander Nakarada tracks can trigger copyright claims on videos of the game unless the credit is in the video description.

## Chosen

| Use                                       | Track                                                                                                                              | License   | Notes                                                           |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------- |
| Main theme, menus                         | [Bumba Crossing](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1500031), Kevin MacLeod                           | CC-BY 4.0 | First 2:27 only, faded out; it turns energetic after            |
| Jungle (Verdant Hollow, the start region) | [Tranquil Fields (Peaceful, Loop Ready)](https://creatorchords.com/music/tranquil-fields-peaceful-loop-ready/), Alexander Nakarada | CC-BY 4.0 | Ready to loop. A paid license ($20) only removes the credit     |
| Highland                                  | [Borealis](https://www.scottbuckley.com.au/library/borealis/), Scott Buckley                                                       | CC-BY 4.0 |                                                                 |
| Plains (Longneck Plains, Lastwater Basin) | [Invocation](https://www.scottbuckley.com.au/library/invocation/), Scott Buckley                                                   | CC-BY 4.0 | Solemn. A gentle swell from 1:20 to 2:16, no cut needed         |
| Marsh (Mirefen)                           | [Thunderbird](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600017), Kevin MacLeod                              | CC-BY 4.0 | Bass flute and drones. Ends at 5:56, before its silence         |
| Shore (Saltreef, Tidewalk)                | [Healing](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200048), Kevin MacLeod                                  | CC-BY 4.0 | Flute, guitar and strings                                       |
| Badlands (Redcrag)                        | [River Fire](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700055), Kevin MacLeod                               | CC-BY 4.0 | Flute and hand drums                                            |
| Desert (The Dry Heart, Flaming Cliffs)    | [Tranquil Fields (Eastern, Loop Ready)](https://creatorchords.com/music/tranquil-fields-eastern-loop-ready/), Alexander Nakarada   | CC-BY 4.0 | Ready to loop. A Middle Eastern arrangement of the jungle track |
| Tundra (Mammoth Steppe)                   | [Permafrost](https://www.scottbuckley.com.au/library/permafrost/), Scott Buckley                                                   | CC-BY 4.0 | Ambient strings and solo violin, ebbing. Silent ends cut        |
| Every battle                              | [Battle Loop](https://creatorchords.com/music/battle-loop/), Alexander Nakarada                                                    | CC-BY 4.0 | A 57 s loop, 134 BPM, heavy percussion                          |

Credit lines asked by the artists:

- `"Bumba Crossing" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 License http://creativecommons.org/licenses/by/4.0/`
- `"Thunderbird" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 License http://creativecommons.org/licenses/by/4.0/`
- `"Healing"` and `"River Fire"`: the same form as Thunderbird.
- `Music: Tranquil Fields (Peaceful - Loop Ready) by Alexander Nakarada (https://creatorchords.com) Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0) https://creativecommons.org/licenses/by/4.0/` (same form for the Eastern version)
- `'Borealis' by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au` (same form for Invocation and Permafrost)

## Sound effects

One mono Opus sprite (`public/assets/audio/effects.webm`, 64 kbps), built by `pnpm audio --effects` from pinned archives; `tools/audio/effectRecipes.ts` says which file plays for each sound and how loud. Each sound is levelled to its own peak: menu clicks quiet, jingles full. The Options screen sets their volume apart from the music.

| Sound                    | File                                 | Pack                                                                                          |
| ------------------------ | ------------------------------------ | --------------------------------------------------------------------------------------------- |
| Menu move, confirm, back | tick_002, select_005, back_002       | [Interface Sounds](https://opengameart.org/content/interface-sounds), Kenney, CC0             |
| Refused action           | error_004                            | Interface Sounds                                                                              |
| Hit in battle            | chop                                 | [50 RPG Sound Effects](https://opengameart.org/content/50-rpg-sound-effects), Kenney, CC0     |
| Gathering, digging       | handleSmallLeather, dropLeather      | 50 RPG Sound Effects                                                                          |
| Tamed, level up          | PIZZA07, PIZZA03 (pizzicato strings) | [85 Short Music Jingles](https://opengameart.org/content/85-short-music-jingles), Kenney, CC0 |
| Quest done, wild beaten  | PIZZA12, PIZZA01                     | 85 Short Music Jingles                                                                        |

Chosen by name and length, not yet by ear: open to swapping, including the steel-drum jingles of the same pack.

## Instruments

Notes the player plays are synthesized in the browser (a reed voice in the manner of a duduk: a tone built on the odd overtones, darkened by a low-pass filter, with breath noise, a slow attack, notes slurred into one another, a late sway of pitch and loudness and a little room echo; a quiet drone holds the tonic while a tune is played back), so they need no file and no license. They follow the sound effects' volume.

- From Under the Cloud, for Mary's Bone Pipe: the first strain of "Ampi takits" (also written "Ambee Dageets"), a traditional Armenian song, so free to use. Taken from [John Chambers's transcription](http://trillian.mit.edu/~jc/music/abc/Armenia/AmbeeDageets_D.abc) of 2009. In D with a lowered second and a raised third, four phrases, 76 BPM, about 15 s. Its notes are in `src/content/tunes.ts`.

## Candidates

- [Peaceful Tribal Humble](https://freemusicarchive.org/music/lenny-pixels/the-noise-of-the-jungle/peaceful-tribal-humble/), Lenny Pixels: CC-BY 4.0, not AI. Tribal percussion, peaceful village feel, 1:39. Liked; a camp or village theme.
- [Sanctum](https://scottbuckley.com.au/library/sanctum), Scott Buckley: CC-BY 4.0. The first minute is close to perfect, then it gets epic (louder from 1:08). The calm ending from 3:32 could be a night or cave version.
- [The Sky of our Ancestors](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700056), Kevin MacLeod: CC-BY 4.0. Flute and drums, 54 BPM, with a quiet middle section (3:30–5:10).
- [Ascending the Vale](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600064), Kevin MacLeod: CC-BY 4.0. Harp, flute, choir, pastoral, ships with a loop.
- [The Forest Whispers](https://mysticflute.itch.io/free-music-pack), Nathan David McWilliams: free for commercial use with credit, no AI. Live flutes and hand percussion, looped OGG.
- [First Snow](https://www.scottbuckley.com.au/library/first-snow/), Scott Buckley: CC-BY 4.0. Ashmere's grey snow, or night.
- [Cicadas](https://www.scottbuckley.com.au/library/cicadas/), Scott Buckley: CC-BY 4.0. Strings over real cicada recordings.
- [African Desert](https://ende.app/en/song/12885-african-desert), Sascha Ende: ethnic flute, atmospheric. Check the page for AI use and license first.
- [Free Wild Music Pack](https://tomfeldmann.itch.io/free-wild-music-pack), Tom Feldmann: CC-BY 4.0. Calm nature music, mostly piano, made to fade rather than loop.

## Battle ideas for later

Kevin MacLeod's three dinosaur-inspired percussion pieces, all CC-BY 4.0 on incompetech. Drums only, no melody.

- [Dentaneosuchus Hunt](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2500003): drums, shakers, log drums, 114 BPM, 4:07. Even level throughout; loop before the final hit at about 4:00.
- [Sauropod Spotting](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2500002): drums, shakers, marimba, log drums, 105 BPM, 3:45. The marimba echoes Bumba Crossing.
- [Cretaceous Dawn](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2500001): drums, shakers, log drums, 96 BPM, 4:05. The most even.

## Still to find

- Sound effects: steps, a sound per move type, creature cries, doors and caves.

## Sources

- Good: [incompetech](https://incompetech.com) (Kevin MacLeod), [Scott Buckley](https://scottbuckley.com.au/library/mood/calm) (browse by mood), [CreatorChords](https://creatorchords.com) (Alexander Nakarada), [Free Music Archive](https://freemusicarchive.org) (filter by license, many AI uploads), [OpenGameArt](https://opengameart.org), [Kenney](https://kenney.nl) (CC0 jingles and effects), [Freesound](https://freesound.org).
- Careful: [ende.app](https://ende.app) (Sascha Ende, formerly filmmusic.io) marks newer tracks as AI-assisted, and its own license now says "credit optional". Old filmmusic.io links often break.
- Avoid: paid stock libraries (TunePocket, Motion Array, AudioJungle), anything NC or ND.
