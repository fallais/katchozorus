import type { SetBattle } from "@/domain/battle/setBattle";
import type { Localized } from "@/domain/shared/language";
import type { SpeciesId } from "./species";

export interface SetBattleText {
  /** Shown when the player faces the creature, one message per entry, before the battle starts. */
  readonly challenge: readonly string[];
}

export interface SetBattleContent extends SetBattle {
  readonly speciesId: SpeciesId;
  readonly text: Localized<SetBattleText>;
}

export const SET_BATTLES = [
  {
    id: "rift-allosaurus",
    speciesId: "allosaurus",
    level: 26,
    questId: "before-the-spears",
    text: {
      en: {
        challenge: [
          "The beast stands across the path where the ash turns to smoke. Ribs show under its scales.",
          "Deep in the smoke behind it, something huge breathes slowly: the old bull.",
          "The Allosaurus lowers its head and roars. It will not step aside.",
        ],
      },
      fr: {
        challenge: [
          "La bête barre le chemin, là où la cendre devient fumée. Ses côtes saillent sous ses écailles.",
          "Loin dans la fumée derrière elle, quelque chose d'immense respire lentement : le vieux mâle.",
          "L'Allosaurus baisse la tête et rugit. Il ne s'écartera pas.",
        ],
      },
    },
  },
  {
    id: "stranded-plesiosaurus",
    speciesId: "plesiosaurus",
    level: 13,
    questId: "washed-ashore",
    text: {
      en: {
        challenge: [
          "A long neck rises out of the wet sand and sways towards you. The creature's flippers are caked with sand.",
          "It has been dragging itself towards the waves all night and has barely moved.",
          "The Plesiosaurus hisses and snaps. It is too frightened to let anyone near.",
        ],
      },
      fr: {
        challenge: [
          "Un long cou se dresse hors du sable mouillé et se balance vers toi. Les nageoires de la créature sont couvertes de sable.",
          "Elle se traîne vers les vagues depuis la nuit et n'a presque pas avancé.",
          "Le Plesiosaurus siffle et claque des mâchoires. Il a trop peur pour laisser quiconque approcher.",
        ],
      },
    },
  },
  {
    id: "old-scar",
    speciesId: "torvosaurus",
    level: 17,
    questId: "the-last-trophy",
    text: {
      en: {
        challenge: [
          "At the end of the gully, a long scaly back lies across the trail like a fallen log.",
          "Then the log stands up. A pale old scar runs from its jaw to its shoulder, where Kell's spear struck it thirty summers ago.",
          "Old Scar looks at you, then up at the ledge where Kell is watching. It opens its jaws.",
        ],
      },
      fr: {
        challenge: [
          "Au bout du ravin, un long dos écailleux barre le sentier comme un tronc couché.",
          "Puis le tronc se lève. Une vieille cicatrice pâle court de sa mâchoire à son épaule, là où la lance de Kell l'a frappé il y a trente étés.",
          "Vieille-Balafre te regarde, puis lève les yeux vers le rebord d'où Kell observe. Elle ouvre la gueule.",
        ],
      },
    },
  },
  {
    id: "trapped-liopleurodon",
    speciesId: "liopleurodon",
    level: 29,
    questId: "the-shadow-under-the-rafts",
    text: {
      en: {
        challenge: [
          "The water by the rockfall goes flat and quiet. Even the waves stop slapping the stones.",
          "A shadow longer than three rafts slides under the surface, turns, and comes back.",
          "The Liopleurodon heaves its head out of the shallows. It has nowhere left to go, and it knows it.",
        ],
      },
      fr: {
        challenge: [
          "Près de l'éboulement, l'eau devient lisse et silencieuse. Même les vagues cessent de battre les pierres.",
          "Une ombre plus longue que trois radeaux glisse sous la surface, fait demi-tour et revient.",
          "Le Liopleurodon sort la tête des hauts-fonds. Il n'a plus nulle part où aller, et il le sait.",
        ],
      },
    },
  },
  {
    id: "tidewalk-megalosaurus",
    speciesId: "megalosaurus",
    level: 17,
    questId: "the-big-prints",
    text: {
      en: {
        challenge: [
          "A line of huge three-toed prints climbs out of the sea and ends at a heap of driftwood.",
          "The heap breathes. A great scaly head lifts out of it, still crusted with salt from the crossing.",
          "The Megalosaurus gets to its feet. It looks past you, towards the island's long-necks, and growls.",
        ],
      },
      fr: {
        challenge: [
          "Une ligne d'énormes empreintes à trois doigts sort de la mer et s'arrête au pied d'un tas de bois flotté.",
          "Le tas respire. Une grande tête écailleuse s'en dresse, encore croûtée du sel de la traversée.",
          "Le Megalosaurus se relève. Il regarde derrière toi, vers les long-cous de l'île, et gronde.",
        ],
      },
    },
  },
  {
    id: "lastwater-torvosaurus",
    speciesId: "torvosaurus",
    level: 31,
    questId: "the-one-who-waits",
    text: {
      en: {
        challenge: [
          "The stones at the water's edge are warm and dry, and something huge is lying across them.",
          "Behind you, the young long-necks have stopped at the top of the bank. They can smell the water. They can smell what is lying on it too.",
          "The Torvosaurus lifts its long head, lets the water run out of its jaws, and stands up.",
        ],
      },
      fr: {
        challenge: [
          "Les pierres au bord de l'eau sont chaudes et sèches, et quelque chose d'énorme est couché dessus.",
          "Derrière toi, les jeunes long-cous se sont arrêtés en haut de la berge. Ils sentent l'eau. Ils sentent aussi ce qui est couché devant.",
          "Le Torvosaurus lève sa longue tête, laisse l'eau couler de ses mâchoires et se dresse.",
        ],
      },
    },
  },
  {
    id: "garden-mamenchisaurus",
    speciesId: "mamenchisaurus",
    level: 36,
    questId: "the-neck-over-the-fence",
    text: {
      en: {
        challenge: [
          "Behind the garden fence, a grey hill is breathing. Then it lifts its head, and keeps lifting it, higher than the hut roofs, with a mouthful of horsetails.",
          "Ash slides off its back in sheets. Under it, the Mamenchisaurus is so thin you can count the bones of its hips.",
          "It swings its neck down to look you in the eye, still chewing. It will not leave the last green it has found.",
        ],
      },
      fr: {
        challenge: [
          "Derrière la clôture du jardin, une colline grise respire. Puis elle lève la tête, et la lève encore, plus haut que les toits des huttes, la gueule pleine de prêles.",
          "La cendre glisse de son dos par plaques. Dessous, le Mamenchisaurus est si maigre qu'on compte les os de ses hanches.",
          "Il abaisse son cou pour te regarder dans les yeux, sans cesser de mâcher. Il ne quittera pas le dernier coin vert qu'il a trouvé.",
        ],
      },
    },
  },
  {
    id: "great-nest-lourinhanosaurus",
    speciesId: "lourinhanosaurus",
    level: 40,
    questId: "the-mother-on-the-nest",
    text: {
      en: {
        challenge: [
          "Steam drifts between the clutches. In the middle of the ring, a mother lies across the warm sand with her arms tucked under her and her eyes half shut.",
          "In Tilo's arms, Nib lifts his head and calls. Her eyes open.",
          "The Lourinhanosaurus rises over her eggs and answers, and comes straight for the arms that are holding him.",
        ],
      },
      fr: {
        challenge: [
          "La vapeur flotte entre les couvées. Au milieu de l'anneau, une mère est couchée en travers du sable chaud, les bras repliés sous elle, les yeux mi-clos.",
          "Dans les bras de Tilo, Nib lève la tête et appelle. Ses yeux s'ouvrent.",
          "Le Lourinhanosaurus se dresse au-dessus de ses œufs, répond, et fonce droit sur les bras qui le tiennent.",
        ],
      },
    },
  },
  {
    id: "reed-lurker",
    speciesId: "cryolophosaurus",
    level: 30,
    questId: "the-giants-walk-through",
    text: {
      en: {
        challenge: [
          "The reeds of the north shore part. A crest like a curled leaf rises out of them, then a long, lean body.",
          "Far off, the ground shakes in slow, heavy beats. The Cryolophosaurus turns its head towards them, then towards you.",
          "It will not give up the shore the calves are coming to.",
        ],
      },
      fr: {
        challenge: [
          "Les roseaux de la rive nord s'écartent. Une crête comme une feuille enroulée en sort, puis un long corps maigre.",
          "Au loin, le sol tremble à coups lents et lourds. Le Cryolophosaurus tourne la tête vers eux, puis vers toi.",
          "Il ne cédera pas la rive où les petits vont venir boire.",
        ],
      },
    },
  },
  {
    id: "deep-pool-mastodonsaurus",
    speciesId: "mastodonsaurus",
    level: 48,
    questId: "the-last-deep-pool",
    text: {
      en: {
        challenge: [
          "The long-necks stand round the deep pool in a ring, heads low, and not one of them goes near the water.",
          "Out in the middle, two eyes and a long, flat snout lie just above the surface. The rest of it is a shadow under the water, longer than a hut.",
          "The Mastodonsaurus slides up onto the mud and opens its jaws.",
        ],
      },
      fr: {
        challenge: [
          "Les longs-cous entourent la mare profonde en cercle, la tête basse, et pas un ne s'approche de l'eau.",
          "Au milieu, deux yeux et un long museau plat affleurent à la surface. Le reste n'est qu'une ombre sous l'eau, plus longue qu'une hutte.",
          "Le Mastodonsaurus glisse sur la boue et ouvre la gueule.",
        ],
      },
    },
  },
  {
    id: "channel-shonisaurus",
    speciesId: "shonisaurus",
    level: 57,
    questId: "the-channel",
    text: {
      en: {
        challenge: [
          "Out past the end of the sandspit, the channel is barely deep enough to cover your ankles. Something is lying right across it, as long as the bay is wide.",
          "Behind it, in the deeper water, the mothers circle with their calves. In front, the falling tide runs out to the open sea.",
          "The great bull rolls one huge eye toward you, and his tail comes down with a crack like a falling tree.",
        ],
      },
      fr: {
        challenge: [
          "Au-delà du bout de la langue de sable, le chenal couvre à peine les chevilles. Quelque chose est couché en travers, aussi long que la baie est large.",
          "Derrière, dans l'eau plus profonde, les mères tournent en rond avec leurs petits. Devant, la marée descendante file vers le large.",
          "Le grand mâle roule vers toi un œil immense, et sa queue s'abat avec un craquement d'arbre qui tombe.",
        ],
      },
    },
  },
  {
    id: "last-spring-inostrancevia",
    speciesId: "inostrancevia",
    level: 57,
    questId: "the-old-hunter",
    text: {
      en: {
        challenge: [
          "The mud round the last spring is churned with tracks, all coming to drink and none going away.",
          "What you took for a red rock at the water's edge breathes out. It is lying in the mud, waiting, and it has been waiting a long time.",
          "The Inostrancevia rises, and its jaw drops open on two fangs as long as your hand.",
        ],
      },
      fr: {
        challenge: [
          "La boue autour de la dernière source est labourée de traces, toutes venues boire, aucune repartie.",
          "Ce que tu prenais pour un rocher rouge au bord de l'eau expire longuement. Il est couché dans la boue, il attend, et depuis longtemps.",
          "L'Inostrancevia se lève, et sa mâchoire s'ouvre sur deux crocs longs comme ta main.",
        ],
      },
    },
  },
  {
    id: "oldest-slope-erythrosuchus",
    speciesId: "erythrosuchus",
    level: 60,
    questId: "guarding-the-nests",
    text: {
      en: {
        challenge: [
          "Every mother on the slope is on her feet, head high, and not one of them makes a sound.",
          "Down in the ferns, a head as long as a man is coming up the slope, as red as the leaves around it. Behind you, the old bull lifts his neck off the ground.",
          "The Erythrosuchus opens its jaws and comes on, straight for the nest.",
        ],
      },
      fr: {
        challenge: [
          "Sur la pente, toutes les mères sont debout, la tête haute, et pas une ne fait de bruit.",
          "En bas, dans les fougères, une tête aussi longue qu'un homme monte la pente, rouge comme les feuilles autour d'elle. Derrière toi, le vieux mâle soulève son cou du sol.",
          "L'Erythrosuchus ouvre la gueule et avance, droit sur le nid.",
        ],
      },
    },
  },
  {
    id: "river-mouth-mosasaurus",
    speciesId: "mosasaurus",
    level: 64,
    questId: "the-shadow-at-the-river-mouth",
    text: {
      en: {
        challenge: [
          "At the end of the mud flats the river runs out to sea through a channel no wider than a hut. Something is lying right across it, dark against the pale sand under the water.",
          "It lifts its head: long jaws like a lizard's, as long as you are tall. The fish in the channel scatter.",
          "The sea lizard turns and opens its mouth at you. There are teeth in the roof of it too.",
        ],
      },
      fr: {
        challenge: [
          "Au bout des vasières, la rivière file vers la mer par un chenal pas plus large qu'une hutte. Quelque chose est couché en travers, sombre sur le sable clair sous l'eau.",
          "Ça lève la tête : de longues mâchoires de lézard, aussi longues que tu es grand. Les poissons du chenal s'éparpillent.",
          "Le lézard de mer se tourne et ouvre la gueule vers toi. Il a des dents jusque sur le palais.",
        ],
      },
    },
  },
  {
    id: "drowned-ford-pachyrhinosaurus",
    speciesId: "pachyrhinosaurus",
    level: 70,
    questId: "the-drowned-ford",
    text: {
      en: {
        challenge: [
          "Below the ford, bones stick out of the bank in layers: frills, ribs, the flat bosses of a hundred noses.",
          "On the gravel bar beneath them an old bull stands knee-deep in the cold water, steam rising off his back.",
          "He lowers his head, the rough lump on his nose toward you, and stamps once.",
        ],
      },
      fr: {
        challenge: [
          "Sous le gué, des os sortent de la berge par couches : des collerettes, des côtes, les bosses plates d'une centaine de nez.",
          "Sur le banc de gravier, en dessous, un vieux mâle se tient dans l'eau froide jusqu'aux genoux, le dos fumant.",
          "Il baisse la tête, la bosse rugueuse de son nez pointée vers toi, et frappe le sol une fois.",
        ],
      },
    },
  },
  {
    id: "hornwater-tyrannosaurus",
    speciesId: "tyrannosaurus",
    level: 74,
    questId: "the-tyrant",
    text: {
      en: {
        challenge: [
          "The herd at the lake goes quiet all at once. Every horned head turns the same way, toward the mud on the east shore.",
          "What lies there gets up slowly, the way old things do: a head as long as you are, on a body as long as a hut, and two tiny arms folded under its chest.",
          "The old tyrant breathes in, tasting the air, and turns its head from the herd to you.",
        ],
      },
      fr: {
        challenge: [
          "Le troupeau du lac se tait d'un coup. Toutes les têtes à cornes se tournent du même côté, vers la boue de la rive est.",
          "Ce qui y est couché se relève lentement, comme les vieilles choses : une tête aussi longue que toi, sur un corps aussi long qu'une hutte, et deux bras minuscules repliés sous la poitrine.",
          "Le vieux tyran inspire, goûte l'air, et détourne la tête du troupeau vers toi.",
        ],
      },
    },
  },
  {
    id: "oasis-therizinosaurus",
    speciesId: "therizinosaurus",
    level: 72,
    questId: "the-scythe-claws",
    text: {
      en: {
        challenge: [
          "At the oasis's edge something tall and pot-bellied is stripping a fern to its stem, covered in shaggy feathers like a moulting bird.",
          "It hears you and turns, and lifts its arms. Each hand holds three claws as long as your arm, curved like reaping hooks.",
          "It hisses, and comes toward you on its broad flat feet.",
        ],
      },
      fr: {
        challenge: [
          "Au bord de l'oasis, quelque chose de grand et ventru dépouille une fougère jusqu'à la tige, couvert de plumes hirsutes comme un oiseau en mue.",
          "Il t'entend, se retourne et lève les bras. Chaque main porte trois griffes aussi longues que ton bras, recourbées comme des faucilles.",
          "Il siffle, et s'avance vers toi sur ses larges pieds plats.",
        ],
      },
    },
  },
  {
    id: "landing-sarcosuchus",
    speciesId: "sarcosuchus",
    level: 78,
    questId: "the-crossing",
    text: {
      en: {
        challenge: [
          "What you took for a fallen log beside the raft bridge opens one eye. It is longer than three rafts end to end.",
          "At the tip of its snout there's a great round swelling, like a pot. Its teeth stick out over its lips, top and bottom.",
          "It lifts itself off the mud on its short legs, and the rafts rock as it turns toward you.",
        ],
      },
      fr: {
        challenge: [
          "Ce que tu avais pris pour un tronc échoué près du pont de radeaux ouvre un œil. Il est plus long que trois radeaux bout à bout.",
          "Au bout de son museau, il y a un grand renflement rond, comme une jarre. Ses dents dépassent de ses lèvres, en haut comme en bas.",
          "Il se soulève de la boue sur ses pattes courtes, et les radeaux tanguent quand il se tourne vers toi.",
        ],
      },
    },
  },
  {
    id: "nest-carcharodontosaurus",
    speciesId: "carcharodontosaurus",
    level: 81,
    questId: "the-last-hunter",
    text: {
      en: {
        challenge: [
          "At the edge of the nests the hatchlings have gone still and flat in the dust. Something has come out of the east, from the river.",
          "It is as big as the tyrant of Hornfield, but longer in the skull, and when it opens its mouth its teeth are flat blades with edges like a saw.",
          "It has walked a long way to get here. It lowers its head over the nests, and then it sees you.",
        ],
      },
      fr: {
        challenge: [
          "Au bord des nids, les petits se sont figés, aplatis dans la poussière. Quelque chose est arrivé de l'est, du fleuve.",
          "Il est aussi gros que le tyran de Hornfield, mais le crâne plus long, et quand il ouvre la gueule ses dents sont des lames plates aux bords dentelés comme une scie.",
          "Il a marché longtemps pour venir ici. Il baisse la tête au-dessus des nids, puis il te voit.",
        ],
      },
    },
  },
  {
    id: "tooth-bay-megalodon",
    speciesId: "megalodon",
    level: 83,
    questId: "the-tooth-in-the-bay",
    text: {
      en: {
        challenge: [
          "The small fish are gone. The water is as still as a held breath.",
          "A fin cuts the surface, as tall as you are. A long way behind it, the tip of a tail goes from side to side. All of that is one animal.",
          "It turns in the shallows, pushing a wave ahead of it, and comes straight at your legs.",
        ],
      },
      fr: {
        challenge: [
          "Les petits poissons ont disparu. L'eau est immobile, comme un souffle retenu.",
          "Un aileron fend la surface, aussi haut que toi. Loin derrière, le bout d'une queue bat d'un côté à l'autre. Tout ça, c'est une seule bête.",
          "Elle tourne dans les hauts-fonds en poussant une vague devant elle, et vient droit sur tes jambes.",
        ],
      },
    },
  },
  {
    id: "ford-deinotherium",
    speciesId: "deinotherium",
    level: 86,
    questId: "the-bull-at-the-ford",
    text: {
      en: {
        challenge: [
          "The old bull stands on the bank with his back to the water. Long curls of bark hang from the tusks under his chin.",
          "He has heard you. He flaps his ears once, slowly, and gives you time to change your mind.",
          "Then he drops his head until the tusks touch the mud, and walks forward.",
        ],
      },
      fr: {
        challenge: [
          "Le vieux mâle est debout sur la berge, dos à l'eau. De longs copeaux d'écorce pendent aux défenses, sous son menton.",
          "Il t'a entendu. Il bat des oreilles une fois, lentement, et te laisse le temps de changer d'avis.",
          "Puis il baisse la tête jusqu'à ce que ses défenses touchent la boue, et il avance.",
        ],
      },
    },
  },
  {
    id: "cave-arctodus",
    speciesId: "arctodus",
    level: 90,
    questId: "the-bear-at-the-cave",
    text: {
      en: {
        challenge: [
          "Beside the cave mouth, what you took for a snowed-over boulder breathes out a cloud.",
          "It gets up in stages: long legs, high shoulders, a short broad face. On all fours it looks you in the eye.",
          "Behind it, deep in the rock, a small lamp is burning. The bear rises onto its hind legs and blots out the sky.",
        ],
      },
      fr: {
        challenge: [
          "Près de l'entrée de la grotte, ce que tu prenais pour un rocher enneigé souffle un nuage.",
          "Il se lève par étapes : de longues pattes, de hautes épaules, une face large et courte. À quatre pattes, il te regarde dans les yeux.",
          "Derrière lui, au fond de la roche, brûle une petite lampe. L'ours se dresse sur ses pattes arrière et cache le ciel.",
        ],
      },
    },
  },
  {
    id: "lily-cameroceras",
    speciesId: "cameroceras",
    level: 91,
    questId: "the-long-shell",
    text: {
      en: {
        challenge: [
          "A log lies across the lilies. Then you remember that nothing here has ever grown a log.",
          "It's a shell, straight as a spear and longer than a hut. At the near end an eye opens, as big as your fist.",
          "A ring of arms unfolds under the eye, feels along the sand, and finds your ankle.",
        ],
      },
      fr: {
        challenge: [
          "Un tronc est couché en travers des lis. Puis tu te souviens qu'ici, aucun arbre n'a jamais poussé.",
          "C'est une coquille, droite comme une lance et plus longue qu'une hutte. À l'extrémité la plus proche, un œil s'ouvre, gros comme ton poing.",
          "Une couronne de bras se déplie sous l'œil, tâtonne sur le sable, et trouve ta cheville.",
        ],
      },
    },
  },
  {
    id: "bay-dunkleosteus",
    speciesId: "dunkleosteus",
    level: 95,
    questId: "the-shears",
    text: {
      en: {
        challenge: [
          "Half of a shark floats in to the shore. The cut is perfectly clean.",
          "Behind it comes a head like a boulder, plated in bone. It has no teeth at all. The jaw itself ends in two blades.",
          "They close with a clack that you feel in your knees. Then they open again, and the water rushes in, and you with it.",
        ],
      },
      fr: {
        challenge: [
          "La moitié d'un requin dérive jusqu'au rivage. La coupe est parfaitement nette.",
          "Derrière vient une tête comme un rocher, cuirassée d'os. Elle n'a pas une seule dent. C'est la mâchoire elle-même qui finit en deux lames.",
          "Elles se referment avec un claquement que tu sens jusque dans les genoux. Puis elles se rouvrent, l'eau s'y engouffre, et toi avec.",
        ],
      },
    },
  },
  {
    id: "track-arthropleura",
    speciesId: "arthropleura",
    level: 98,
    questId: "the-road-maker",
    text: {
      en: {
        challenge: [
          "The path you're following is made of footprints: two long rows, each print no bigger than a thumb. There are hundreds.",
          "They stop at a fallen trunk as wide as a doorway. The trunk has edges like roof slates, and it's breathing.",
          "It lifts its front third off the ground, higher than your head, and all the legs on it start to move at once.",
        ],
      },
      fr: {
        challenge: [
          "Le sentier que tu suis est fait d'empreintes : deux longues rangées, chacune pas plus grande qu'un pouce. Il y en a des centaines.",
          "Elles s'arrêtent à un tronc couché, large comme une porte. Le tronc a des bords comme des ardoises, et il respire.",
          "Il soulève le premier tiers de son corps, plus haut que ta tête, et toutes les pattes qu'il porte se mettent à bouger en même temps.",
        ],
      },
    },
  },
] as const satisfies readonly SetBattleContent[];

export type SetBattleId = (typeof SET_BATTLES)[number]["id"];

const byId: ReadonlyMap<string, SetBattleContent> = new Map(
  SET_BATTLES.map((setBattle) => [setBattle.id, setBattle]),
);

export const findSetBattle = (id: string): SetBattleContent | undefined => byId.get(id);
