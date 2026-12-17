import type { Localized } from "@/domain/shared/language";
import type { SpeciesId } from "./species";

/** The one who reads finds to the player when they come to talk. */
export const STONE_READER_ID = "maren";

export interface StoneReading {
  readonly before: string;
  readonly after: string;
}

export const STONE_READING: Localized<StoneReading> = {
  en: {
    before: "Stone with shapes in it. Sit down, and let me read them to you.",
    after: "Older than anything that walks today. And the stone kept them for us, all this while.",
  },
  fr: {
    before: "De la pierre avec des formes dedans. Assieds-toi, je vais te les lire.",
    after:
      "Plus vieux que tout ce qui marche aujourd'hui. Et la pierre nous les a gardés, tout ce temps.",
  },
};

/** What the stone-reader sees in each creature that can be dug up. */
const FOSSIL_READINGS: Readonly<Partial<Record<SpeciesId, Localized<string>>>> = {
  dimetrodon: {
    en: "A Dimetrodon. A sail of skin on long spines down its back, and two kinds of teeth in its jaw, for stabbing and for slicing. Looks like a lizard, but it is closer kin to you than to any lizard.",
    fr: "Un Dimetrodon. Une voile de peau tendue sur de longues épines le long du dos, et deux sortes de dents dans la mâchoire, pour percer et pour trancher. On dirait un lézard, mais il est plus proche parent de toi que d'aucun lézard.",
  },
  edaphosaurus: {
    en: "An Edaphosaurus. A sail like the Dimetrodon's, but crossed with little bars like the twigs on a branch. A plant-eater, with blunt teeth on the roof of its mouth for grinding.",
    fr: "Un Edaphosaurus. Une voile comme celle du Dimetrodon, mais hérissée de petites barres comme les rameaux d'une branche. Un mangeur de plantes, avec des dents plates au palais pour broyer.",
  },
  moschops: {
    en: "A Moschops. A skull as thick as a hearthstone. They pushed heads, the way rams do, and the bone grew thick so they could. It ate the tough plants nothing else could.",
    fr: "Un Moschops. Un crâne aussi épais qu'une pierre de foyer. Ils se poussaient tête contre tête, comme les béliers, et l'os s'est épaissi pour ça. Il mangeait les plantes coriaces dont rien d'autre ne voulait.",
  },
  gorgonops: {
    en: "A Gorgonops. Look at those fangs, longer than your fingers. It was the great hunter of its day, before the ash fell for a hundred thousand years and almost everything died.",
    fr: "Un Gorgonops. Regarde ces crocs, plus longs que tes doigts. C'était le grand chasseur de son temps, avant que la cendre tombe pendant cent mille ans et que presque tout meure.",
  },
  coelophysis: {
    en: "A Coelophysis. A hunter no heavier than a child, with bones as hollow as reeds. Where you find one you find a hundred: a river took a whole pack at once.",
    fr: "Un Coelophysis. Un chasseur à peine plus lourd qu'un enfant, aux os creux comme des roseaux. Où l'on en trouve un, on en trouve cent : une rivière a emporté toute une bande d'un coup.",
  },
  plateosaurus: {
    en: "A Plateosaurus. A long-necked plant-eater that walked on its hind legs. Many sank in mud and never climbed out. Its far cousins grew into the giants of the plains.",
    fr: "Un Plateosaurus. Un mangeur de plantes au long cou, qui marchait sur ses pattes arrière. Beaucoup se sont enlisés sans jamais ressortir. Ses lointains cousins sont devenus les géants des plaines.",
  },
  desmatosuchus: {
    en: "A Desmatosuchus. Armour from nose to tail, and two great spikes at the shoulders. It looks like a lizard, but its blood ran closer to the crocodiles'. It grubbed for roots.",
    fr: "Un Desmatosuchus. Cuirassé du museau à la queue, avec deux grandes pointes aux épaules. On dirait un lézard, mais son sang était plus proche de celui des crocodiles. Il fouillait la terre pour les racines.",
  },
  mastodonsaurus: {
    en: "A Mastodonsaurus. A flat head as long as your arm, and two fangs so long they came up through holes in its own snout. It lay in the shallows like a log, and waited.",
    fr: "Un Mastodonsaurus. Une tête plate aussi longue que ton bras, et deux crocs si longs qu'ils traversaient son propre museau. Il attendait dans les hauts-fonds, immobile comme une bûche.",
  },
  hyneria: {
    en: "A Hyneria. A fish as long as two people, with fins like stubby legs. It hunted the warm shallows where the first creatures with legs were learning to crawl, and likely ate a few.",
    fr: "Un Hyneria. Un poisson long comme deux personnes, aux nageoires comme de courtes pattes. Il chassait dans les eaux chaudes où les premières bêtes à pattes apprenaient à ramper, et en mangeait sûrement.",
  },
  ichthyostega: {
    en: "An Ichthyostega. Four legs and a fish's tail. Count the toes on its hind foot: seven. Back then the world had not settled on five.",
    fr: "Un Ichthyostega. Quatre pattes et une queue de poisson. Compte les doigts de sa patte arrière : sept. À l'époque, le monde n'avait pas encore choisi cinq.",
  },
  arthropleura: {
    en: "An Arthropleura. Plates and legs, plates and legs, longer than you are tall. It wandered the old swamp forests eating what had fallen. Nothing that crawls today comes close.",
    fr: "Un Arthropleura. Des plaques et des pattes, des plaques et des pattes, plus long que tu n'es grand. Il errait dans les vieilles forêts des marais en mangeant ce qui tombait. Rien de ce qui rampe aujourd'hui n'en approche.",
  },
  tiktaalik: {
    en: "A Tiktaalik. A flat head like a crocodile's, and it could turn it without turning its body: a neck, on a fish. Inside its front fins are the bones of an arm, down to the wrist.",
    fr: "Un Tiktaalik. Une tête plate comme celle d'un crocodile, et il pouvait la tourner sans tourner le corps : un cou, sur un poisson. Dans ses nageoires de devant, il y a les os d'un bras, jusqu'au poignet.",
  },
  acanthostega: {
    en: "An Acanthostega. Legs, and eight fingers on each hand. But its legs were too weak to carry it on land, and it still had gills. Legs with fingers were for water first.",
    fr: "Un Acanthostega. Des pattes, et huit doigts à chaque main. Mais ses pattes étaient trop faibles pour le porter sur la terre, et il avait encore des branchies. Les pattes à doigts ont d'abord servi dans l'eau.",
  },
  meganeura: {
    en: "A Meganeura. Wings like a dragonfly's, but each one as long as your forearm. It hunted the other insects over the old swamp forests, where the air was richer than ours.",
    fr: "Une Meganeura. Des ailes de libellule, mais chacune aussi longue que ton avant-bras. Elle chassait les autres insectes au-dessus des vieilles forêts des marais, où l'air était plus riche que le nôtre.",
  },
  pulmonoscorpius: {
    en: "A Pulmonoscorpius. A scorpion as long as your arm, pincers and sting and all. It breathed through little leaves of lung under its belly, so it could live on land, among the first.",
    fr: "Un Pulmonoscorpius. Un scorpion aussi long que ton bras, pinces, dard et tout. Il respirait par de petits feuillets de poumon sous le ventre, alors il pouvait vivre sur la terre, parmi les premiers.",
  },
  dunkleosteus: {
    en: "A Dunkleosteus. Only the armoured head is left; the rest was soft, and the stone lost it. No teeth: its jaws were blades of bone that sharpened each other with every bite.",
    fr: "Un Dunkleosteus. Seule la tête cuirassée est restée ; le reste était mou, et la pierre l'a perdu. Pas de dents : ses mâchoires étaient des lames d'os qui s'aiguisaient l'une l'autre à chaque morsure.",
  },
  cameroceras: {
    en: "A Cameroceras. A shell as straight as a spear, and longer than a canoe. Inside, it is walled off into rooms one behind the other, like Asi's spirals, with the animal living in the last. Its kind came first; the coiled ones came after.",
    fr: "Un Cameroceras. Une coquille droite comme une lance, plus longue qu'une pirogue, cloisonnée en chambres comme les spirales d'Asi, la bête vivant dans la dernière. Sa lignée est venue d'abord ; les enroulées, après.",
  },
  pterygotus: {
    en: "A Pterygotus. A sea scorpion, longer than you are tall, with two claws held out in front like tongs and its eyes at the front of its head, to watch what it chased. No sting: its tail was a flat paddle to swim with.",
    fr: "Un Pterygotus. Un scorpion de mer, plus long que tu n'es grand, avec deux pinces tendues devant lui comme des tenailles et les yeux à l'avant de la tête, pour voir ce qu'il chassait. Pas de dard : sa queue était une palette plate pour nager.",
  },
  jaekelopterus: {
    en: "A Jaekelopterus. Only a claw, and it is as long as your forearm. The whole animal was longer than a raft: the biggest creature with jointed legs there has ever been. It hunted where rivers met the sea.",
    fr: "Un Jaekelopterus. Rien qu'une pince, et elle est longue comme ton avant-bras. L'animal entier était plus long qu'un radeau : la plus grande bête à pattes articulées qui ait jamais vécu. Il chassait là où les rivières rejoignent la mer.",
  },
  cladoselache: {
    en: "A Cladoselache. A shark, but an old kind, with its mouth at the very tip of its snout and hardly a scale on it. The stone kept even its last meal: a fish in its belly, swallowed tail first, as if it caught them from behind.",
    fr: "Un Cladoselache. Un requin, mais d'une vieille sorte, la bouche tout au bout du museau et presque sans écailles. La pierre a même gardé son dernier repas : un poisson dans son ventre, avalé par la queue, comme s'il les attrapait par-derrière.",
  },
  helicoprion: {
    en: "A Helicoprion. Not a shell: count the ridges, they are teeth. It never shed one. The old small teeth rolled into the middle and new ones grew at the edge, a wheel of them in its lower jaw.",
    fr: "Un Helicoprion. Pas une coquille : compte les arêtes, ce sont des dents. Il n'en perdait aucune. Les vieilles, petites, s'enroulaient au centre et les neuves poussaient au bord : une roue de dents dans sa mâchoire du bas.",
  },
  anomalocaris: {
    en: "An Anomalocaris. A mouth like a ring of plates, and two spiny arms curled before it. Found apart, you would call the mouth a jellyfish and the arms two shrimps. It was the great hunter of the oldest sea.",
    fr: "Un Anomalocaris. Une bouche en anneau de plaques, et deux bras épineux recourbés devant. Trouvés à part, on prendrait la bouche pour une méduse et les bras pour deux crevettes. Le grand chasseur de la plus vieille mer.",
  },
  opabinia: {
    en: "An Opabinia. Count its eyes: five, on stalks. In front, a long hose with a claw at the end, to grope in the mud and pass food back to its mouth. Nobody would believe it if the stone had not kept it.",
    fr: "Un Opabinia. Compte ses yeux : cinq, sur des tiges. Devant, une longue trompe finie par une pince, pour fouiller la vase et porter la nourriture à sa bouche. Personne n'y croirait si la pierre ne l'avait gardé.",
  },
  hallucigenia: {
    en: "A Hallucigenia. Spines on one side, soft legs on the other, and it is easy to read it walking on its spines with its legs in the air. It walked on its legs. The spines were to keep hunters off its back.",
    fr: "Un Hallucigenia. Des épines d'un côté, des pattes molles de l'autre, et on le lit vite marchant sur ses épines, les pattes en l'air. Il marchait sur ses pattes. Les épines gardaient son dos des chasseurs.",
  },
  pikaia: {
    en: "A Pikaia. A ribbon of a swimmer no longer than your finger, with a stiff rod down its back. Small and plain, but that rod is the first hint of a backbone, the kind you have.",
    fr: "Un Pikaia. Un ruban de nageur pas plus long que ton doigt, avec une baguette raide le long du dos. Petit et simple, mais cette baguette annonce déjà une colonne vertébrale, comme la tienne.",
  },
  paradoxides: {
    en: "A Paradoxides. A crawler in jointed armour as long as your forearm, with eyes made of clear stone. Its kind filled the old seas for longer than almost anything since, and left their shells everywhere.",
    fr: "Un Paradoxides. Un rampeur en armure articulée long comme ton avant-bras, aux yeux de pierre claire. Les siens ont peuplé les vieilles mers plus longtemps que presque tout depuis, et laissé leurs carapaces partout.",
  },
  mixosaurus: {
    en: "A Mixosaurus. A fish-lizard no longer than your arm, with a fin on its back. Its name means mixed lizard: half like the old crawlers, half like the swimmers after it.",
    fr: "Un Mixosaurus. Un poisson-lézard pas plus long que ton bras, avec une nageoire sur le dos. Son nom veut dire lézard mélangé : mi-vieux rampant, mi-nageur.",
  },
  nothosaurus: {
    en: "A Nothosaurus. A long neck, long jaws, and teeth that close between each other like the fingers of two hands, to trap fish. Between hunts it hauled out on the rocks, the way seals do.",
    fr: "Un Nothosaurus. Un long cou, de longues mâchoires, et des dents qui se croisent comme les doigts de deux mains, pour piéger les poissons. Entre deux chasses, il se hissait sur les rochers, comme les phoques.",
  },
  placodus: {
    en: "A Placodus. Teeth like paving stones, flat and black, all over the roof of its mouth. It pulled shellfish off the rocks with its front teeth and crushed them on those.",
    fr: "Un Placodus. Des dents comme des pavés, plates et noires, sur tout le palais. Il arrachait les coquillages des rochers avec ses dents de devant et les broyait sur celles-là.",
  },
  cymbospondylus: {
    en: "A Cymbospondylus. Count the bones of its back: hundreds of them. It was one of the first giants of the sea, as long as a longhouse, only a few million years after almost everything died.",
    fr: "Un Cymbospondylus. Compte les os de son dos : des centaines. C'était l'un des premiers géants de la mer, long comme une maison longue, quelques millions d'années à peine après que presque tout fut mort.",
  },
  protoceratops: {
    en: "A Protoceratops, curled on its side in the sand, beak tucked in. A frill at the back of its skull and a parrot's beak. They lie in herds of every age, young and old together, buried at once when a dune slid down on them.",
    fr: "Un Protoceratops, couché sur le flanc dans le sable, le bec rentré. Une collerette derrière le crâne et un bec de perroquet. Ils gisent en troupeaux de tous âges, jeunes et vieux ensemble, ensevelis d'un coup sous une dune.",
  },
  oviraptor: {
    en: "An Oviraptor, sitting on a ring of eggs with its arms spread over them, the way a hen covers her chicks. The dune-folk call it the egg thief. It died on that nest, keeping its own eggs warm, and never got up to run.",
    fr: "Un Oviraptor, assis sur un cercle d'œufs, les bras étendus dessus comme une poule sur ses poussins. Les gens des dunes l'appellent le voleur d'œufs. Il est mort sur ce nid, à garder ses propres œufs au chaud.",
  },
  velociraptor: {
    en: "A Velociraptor, its sickle claw in a Protoceratops's throat, and the Protoceratops's beak shut on its arm. Neither let go. See the row of little bumps on its forearm? Its feathers were tied to the bone there.",
    fr: "Un Velociraptor, la griffe plantée dans la gorge d'un Protoceratops, dont le bec serre encore son bras. Aucun n'a lâché. Tu vois ces petites bosses en rang sur l'avant-bras ? Ses plumes s'attachaient là, à l'os.",
  },
  pachyrhinosaurus: {
    en: "A Pachyrhinosaurus, and under it another, and another. A whole herd in one bank, calves and old bulls together, more than you could dig in a lifetime. A river in flood took them all at the crossing.",
    fr: "Un Pachyrhinosaurus, et dessous un autre, et encore un autre. Tout un troupeau dans un seul talus, petits et vieux mâles ensemble, plus qu'on n'en déterrerait en une vie. Une rivière en crue les a tous emportés au passage du gué.",
  },
  edmontosaurus: {
    en: "An Edmontosaurus, with its skin pressed into the stone: little round scales like beads. And on its head, a soft crest like a cockerel's comb, which no bone could ever have told you was there.",
    fr: "Un Edmontosaurus, avec sa peau imprimée dans la pierre : de petites écailles rondes comme des perles. Et sur la tête, une crête molle comme celle d'un coq, que pas un os n'aurait pu te révéler.",
  },
  troodon: {
    en: "A Troodon. Big eyes that looked forward, for hunting in the half-light, and a brain large for its size. Its teeth are all through the drowned herd's bones: it came to eat, and the next flood took it too.",
    fr: "Un Troodon. De grands yeux tournés vers l'avant, pour chasser dans la pénombre, et un cerveau gros pour sa taille. Ses dents sont partout dans les os du troupeau noyé : il est venu manger, et la crue suivante l'a emporté lui aussi.",
  },
};

const readings: ReadonlyMap<string, Localized<string> | undefined> = new Map(
  Object.entries(FOSSIL_READINGS),
);

export const findFossilReading = (speciesId: string): Localized<string> | undefined =>
  readings.get(speciesId);
