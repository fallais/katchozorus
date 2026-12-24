import type { GeologicPart, GeologicUnit } from "@/domain/creature/geologicTime";
import type { GrowthStage } from "@/domain/creature/species";
import type { Messages } from "./en";

/** Formats numbers the French way: 1 500 and 8,5. */
export function frenchNumber(value: number): string {
  const [whole = "0", fraction] = String(value).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return fraction === undefined ? grouped : `${grouped},${fraction}`;
}

const UNITS: Readonly<Record<GeologicUnit, string>> = {
  cambrian: "Cambrien",
  ordovician: "Ordovicien",
  silurian: "Silurien",
  devonian: "Dévonien",
  carboniferous: "Carbonifère",
  permian: "Permien",
  triassic: "Trias",
  jurassic: "Jurassique",
  cretaceous: "Crétacé",
  paleocene: "Paléocène",
  eocene: "Éocène",
  oligocene: "Oligocène",
  miocene: "Miocène",
  pliocene: "Pliocène",
  pleistocene: "Pléistocène",
};

const PARTS: Readonly<Record<GeologicPart, string>> = {
  early: "inférieur",
  middle: "moyen",
  late: "supérieur",
};

const STAGES: Readonly<Record<GrowthStage, string>> = {
  hatchling: "Bébé",
  juvenile: "Jeune",
  adult: "Adulte",
};

const STAGES_WITH_ARTICLE: Readonly<Record<GrowthStage, string>> = {
  hatchling: "un bébé",
  juvenile: "un jeune",
  adult: "un adulte",
};

export const fr: Messages = {
  languageName: "Français",
  number: frenchNumber,
  geologicUnit: (unit, part) => (part === null ? UNITS[unit] : `${UNITS[unit]} ${PARTS[part]}`),
  millionYearsAgo: (from, to) =>
    from === to ? `il y a ~${from} millions d'années` : `il y a ~${from}–${to} millions d'années`,
  stage: (stage) => STAGES[stage],
  common: {
    yes: "Oui",
    no: "Non",
    back: "Retour",
    hints: { browse: "Parcourir", choose: "Choisir", team: "Équipe" },
    level: (level) => `N${level}`,
    hp: "PV",
    sp: "EN",
    xp: "XP",
    noEffect: "Ça n'aura aucun effet.",
    unknown: "???",
  },
  title: {
    pressStart: "APPUIE SUR START",
    continue: "Continuer",
    newGame: "Nouvelle partie",
    language: (name) => `Langue : ${name}`,
    saveSummary: (player, dexCount, time) => `${player}   Dex ${dexCount}   ${time}`,
    unreadableSave:
      "Ta sauvegarde est illisible, une nouvelle partie va commencer. Sauvegarder remplacera le fichier abîmé.",
    storageBlocked:
      "Ce navigateur bloque le stockage pour ce site : ta progression ne pourra pas être sauvegardée.",
    confirmNewGame:
      "Commencer une nouvelle partie ? Ta sauvegarde reste intacte tant que tu n'enregistres pas par-dessus.",
  },
  starter: {
    heading: "Choisis le bébé qui deviendra ton partenaire.",
    confirm: (species) => `Élever ${species} comme partenaire ?`,
  },
  overworld: {
    rested: "Ton équipe est en pleine forme !",
    tooWornOutToFace: "Ton équipe est trop épuisée pour l'affronter. Repose-toi d'abord.",
    gather: {
      took: (spot, items) => `${spot}. Tu prends ${items}.`,
      levelUp: (profession, level) => `${profession} passe au niveau ${level} !`,
      needsMaster: (profession) =>
        `${profession} ne progressera pas plus loin par la seule pratique. Un maître pourrait t'en apprendre davantage.`,
      regrowing: {
        herbalism: "Tout a déjà été cueilli. Ça repoussera dans un moment.",
        mining: "Tout a déjà été extrait. Il en affleurera d'autre dans un moment.",
        digging: "Fraîchement fouillé. La pluie en dégagera d'autres dans un moment.",
      },
      skillTooLow: (spot, profession, level) =>
        `${spot}. Il faut ${profession} niveau ${level} pour récolter ici.`,
      bagFull: (item) => `Plus de place dans ton sac pour : ${item}.`,
      newFossil: (species) =>
        `C'est la forme d'un ${species}, gardée dans la pierre ! Un liseur de pierres t'en dirait plus.`,
      knownFossil: (species) => `Encore un ${species}, gardé dans la pierre.`,
    },
    signs: {
      "page-stair.page":
        "Le mur est fait de pages, et il y a quelqu'un sur presque chacune. Un bouclier à côtes. Une rangée de piquants. Quelque chose qui a trop d'yeux, et qui te regarde.",
      "stairfoot.camp":
        "STAIRFOOT\nDeux huttes sur le dernier sable sec. Chaque brin de chaume a été descendu par l'escalier.",
      "stairfoot.fire":
        "Un petit feu, et chaque branche est descendue sur le dos de quelqu'un. Il n'y a pas de bois ici. Il n'y en a jamais eu.",
      "stairfoot.hut":
        "La hutte de Skerry. Six anses de panier pendent près de la porte, sans les paniers.",
      "stairfoot.shelter":
        "La hutte de Corin. Dehors, il n'y a que la mer : ni grillons, ni oiseaux, ni feuilles. Tu n'as jamais aussi bien dormi. Tu te reposes un moment.",
      "landfall.camp":
        "LANDFALL\nBâti au-dessus de la marée. La limite de la marée est marquée. Les endroits où quelque chose l'a franchie aussi.",
      "landfall.fire":
        "Le premier bois de chauffage du monde, coupé sur les premiers arbres. Il brûle mal. Il n'a pas l'habitude.",
      "landfall.hut":
        "La hutte de Reva. La moitié d'un filet pend au mur, coupée aussi droit qu'un tissu.",
      "landfall.trader": "La hutte de Bram. Une botte attend près de la porte, la droite.",
      "landfall.shelter":
        "La hutte de Marl. Huit cailloux sont alignés sur le rebord, comptés et recomptés. Tu te reposes un moment.",
      "hollowlog.camp":
        "HOLLOWLOG\nDeux huttes dans le vide qu'un grand arbre a laissé en tombant. L'arbre est toujours là. Rien n'est venu le manger.",
      "hollowlog.fire":
        "Les flammes montent haut, très claires, et le bois mouillé brûle comme s'il était sec. Autour, un cercle de pierres sur trois rangs.",
      "hollowlog.hut":
        "La hutte de Lorn. Des cartes sur écorce couvrent le mur. Sur chacune, les sentiers sont à un endroit différent.",
      "hollowlog.log":
        "L'arbre tombé. Son écorce est couverte de losanges, un pour chaque feuille qu'il a perdue.",
      "hollowlog.shelter":
        "La hutte d'Oona. La pluie goutte sur des écailles au lieu de feuilles, et ça ne fait pas le même bruit. Tu te reposes un moment.",
      "scale-forest.stump":
        "Une souche creuse, sèche à l'intérieur. Un lézard pas plus long que ta main est enroulé au fond, autour de quelques œufs pâles. Les œufs sont secs, eux aussi.",
      "peatlight.camp":
        "PEATLIGHT\nDeux huttes sur la seule berge sèche du marais. Des briques de tourbe s'empilent sous les toits.",
      "peatlight.fire":
        "Un feu lent de tourbe coupée. Il donne plus de fumée que de flammes, et il brûle depuis des années.",
      "peatlight.hut":
        "La hutte de Fenn. Un crâne énorme, tout en mâchoires, pend au-dessus de la porte. Il a creusé le chaume.",
      "peatlight.shelter":
        "La hutte de Noor. La pluie tambourine sur les feuilles, et la tourbe rougeoie toute la nuit. Tu te reposes un moment.",
      "grey-band.skull":
        "Un crâne de géant, pris dans la roche rouge juste sous la ligne grise. C'est le dernier. Tu as cherché, et il n'y en a aucun au-dessus.",
      "grey-band.clay":
        "Une ligne d'argile grise, pas plus épaisse qu'un doigt, noire de suie à sa base. Elle traverse la roche aussi loin que tu peux voir, des deux côtés.",
      "grey-band.ferns":
        "De jeunes fougères, bien enroulées, qui percent la cendre. Rien d'autre ne pousse encore ici.",
      "tallgate.camp":
        "TALLGATE\nLa palissade est ordinaire. Les poteaux de la porte sont deux fois plus hauts qu'il ne faut, pour des gens.",
      "tallgate.fire":
        "Un feu de bouse sèche et d'herbe. Il brûle vite et fort, et sent meilleur qu'on ne croirait.",
      "tallgate.trader":
        "La hutte de Dov. Des mâchoires pendent au mur, rangées des dents basses aux dents hautes.",
      "tallgate.hut":
        "La hutte de Joss. Le montant de la porte porte des encoches : une par nuit tranquille. Il y en a énormément.",
      "tallgate.shelter":
        "La hutte de Halla. Une partie du chaume a été mangée, très proprement, par le haut. Tu te reposes un moment.",
      "longgrass.burrow":
        "Un tunnel creusé droit dans la berge, assez haut pour s'y tenir debout. Des traces de griffes courent sur les murs, trois par trois. Au fond, quelque chose de chaud dort.",
      "bonehall.camp":
        "BONEHALL\nTrois huttes rondes en os et en peaux de mammouth, tout près du front de la glace.",
      "bonehall.fire":
        "Il y a peu de bois ici, alors on brûle des os. C'est long à prendre, puis ça dure toute la nuit.",
      "bonehall.hut":
        "La hutte de Vigg. Deux défenses se croisent au-dessus de la porte, polies là où les mains les touchent en entrant.",
      "bonehall.store":
        "La réserve, creusée jusqu'au sol gelé, où la viande se garde jusqu'au printemps. Une immense paire de bois est posée en travers du toit.",
      "bonehall.shelter":
        "La hutte d'Anouk. Il y fait sombre, chaud et calme, comme dans des bras. Tu te reposes un moment.",
      "cave-of-hands.beasts":
        "Un troupeau en noir et en rouge : une bête entière, puis seulement des dos, l'un derrière l'autre. Dans la lumière qui bouge, on dirait qu'ils marchent.",
      "cave-of-hands.hands":
        "Des mains, par dizaines, grandes et petites, chacune cernée de rouge. Tu lèves la tienne à côté d'une autre. Elle est presque à la bonne taille.",
      "cave-of-hands.place":
        "Le milieu du mur, là où les mains laissent la place pour une de plus.",
      "stonestep.camp":
        "STONESTEP\nUne palissade sur la première butte après le fleuve. Les géants passent devant chaque jour.",
      "stonestep.fire":
        "Un feu entouré de pierres rondes et lisses, ramassées là où les géants se sont reposés.",
      "stonestep.hut":
        "Une hutte des plaines, aux murs d'argile rouge séchée. Le sol tremble légèrement sous les pieds.",
      "stonestep.shelter":
        "La hutte d'Aska. Des pierres lisses sont empilées le long de chaque mur, chacune venue d'un tas différent. Tu te reposes un moment.",
      "titan-plains.nest":
        "Un creux peu profond dans la poussière, plein d'œufs ronds gros comme une tête. Des rangées de creux pareils s'étendent à travers les plaines.",
      "titan-plains.last-heap":
        "Le dernier tas de pierres rondes et lisses, au pied de la mesa. Au-delà, il n'y en a plus, seulement les géants qui marchent sur la plaine rouge.",
      "reedraft.camp":
        "REEDRAFT\nDeux huttes sur la rive nord. Des bottes de roseaux sèchent partout, en attendant de devenir des radeaux.",
      "reedraft.fire":
        "Un feu enfumé de tiges de roseaux, avec des poissons fendus qui sèchent sur des claies au-dessus.",
      "reedraft.hut":
        "La hutte de Sula, aux murs de roseaux tressés. Des harpons sont plantés dans le chaume.",
      "reedraft.shelter":
        "La hutte de Mira. Le fleuve murmure sous le plancher toute la nuit. Tu te reposes un moment.",
      "greatriver.heap":
        "Un tas de pierres rondes et lisses sur la rive d'en face. Au-delà, la terre s'ouvre, rouge et plate, à perte de vue.",
      "duneholm.camp":
        "DUNEHOLM\nUne barrière de bois flotté et d'os autour de trois huttes. Les liseurs d'œufs vivent ici.",
      "duneholm.fire":
        "Un feu bas de broussailles séchées. Des coquilles d'œufs sont alignées tout autour, triées par épaisseur.",
      "duneholm.hut":
        "Une hutte des gens des dunes, aux murs bourrés de sable rouge contre la chaleur.",
      "duneholm.shelter":
        "La hutte de Yara. Il y fait frais, et des étagères de fragments de coquilles couvrent les murs. Tu te reposes un moment.",
      "flaming-cliffs.fighters":
        "Deux squelettes dans le grès, pris l'un dans l'autre : la griffe du pied d'un petit chasseur dans la gorge d'un brouteur à collerette, le bec du brouteur serré sur le bras du chasseur.",
      "flaming-cliffs.clutch":
        "Un cercle d'œufs allongés pondus par paires, pointes vers l'intérieur, autour d'un centre vide où quelque chose s'est jadis assis.",
      "flaming-cliffs.eggs":
        "Des œufs ronds gros comme une tête, à moitié enfoncés dans le sable. Leur coquille est épaisse et rugueuse comme du grès.",
      "flaming-cliffs.heap":
        "Un tas de pierres rondes et lisses à côté des œufs géants. Le tas suivant est loin, vers l'est.",
      "hornwatch.camp":
        "HORNWATCH\nUne palissade sur une butte au-dessus de la plaine. D'ici, on peut compter chaque troupeau.",
      "hornwatch.fire":
        "Un feu d'herbe sèche et de bouse, qui brûle bas. Des pointes de cornes sont alignées sur les pierres tout autour.",
      "hornwatch.hut":
        "Une hutte de la plaine, aux montants de porte sculptés de collerettes et de cornes.",
      "hornwatch.shelter":
        "La hutte de Brisa. Par les fentes du mur, toute la plaine murmure et meugle la nuit durant. Tu te reposes un moment.",
      "hornfield.heap":
        "Un tas de pierres rondes et lisses au bord du chemin. Au-delà, l'herbe laisse place au sable rouge, et le chemin continue vers le sud.",
      "hornfield.skull":
        "Un grand crâne à cornes, blanchi par le soleil. Une corne de front porte une rangée de profondes marques de dents, et l'os a repoussé par-dessus.",
      "longhearth.camp":
        "LONGHEARTH\nDeux huttes autour d'un feu qui ne s'est pas éteint depuis trois vies.",
      "longhearth.fire":
        "Un grand feu de bûches de pin, bien couvert. Quelqu'un l'entretient, même maintenant, à la saison claire.",
      "longhearth.hut":
        "La hutte de Taavi. Les murs sont bourrés de mousse contre le froid, et des lances sont appuyées près de la porte.",
      "longhearth.shelter":
        "La hutte de Hesk. La chaleur du feu passe à travers le mur, et la fumée de pin reste dans le chaume. Tu te reposes un moment.",
      "longnight-forest.heap":
        "Un tas de pierres rondes et lisses, à moitié enfoncé dans une mousse épaisse. Les tas continuent vers l'ouest, l'un après l'autre.",
      "longnight-forest.bones":
        "Un énorme crâne à cornes gît dans la boue de la berge, le nez réduit à une bosse plate et rugueuse. D'autres os sont serrés dans la berge, derrière.",
      "firstbloom.camp":
        "FIRSTBLOOM\nLa capitale de la forêt, autour du premier arbre à fleurir. Ses pétales volent par-dessus la palissade.",
      "firstbloom.tree":
        "Un grand arbre gris, aux branches lourdes de grandes coupes de fleurs blanches. Des scarabées grouillent dans chacune.",
      "firstbloom.fire":
        "Un feu de cuisine en bois de cônes. Des pétales sont tombés dans la cendre.",
      "firstbloom.speaker":
        "La hutte d'Onni. Des cordelettes nouées pendent des chevrons, une pour chaque chant.",
      "firstbloom.trader":
        "La hutte de Sela. Des paniers de cônes, de sel et d'ambre s'empilent jusqu'au toit.",
      "firstbloom.carver":
        "La hutte de Tama. Au-dessus de la porte, une vieille sculpture d'un brouteur avec une pointe sur le nez.",
      "firstbloom.hut":
        "Une maison de la forêt, couverte de larges feuilles. Une coupe d'eau avec une fleur dedans est posée près de la porte.",
      "firstbloom.longhouse":
        "La maison longue de Firstbloom. Les voyageurs dorment sous des herbes qui sèchent, et l'odeur des fleurs entre toute la nuit. Tu te reposes un moment.",
      "chalkmouth.camp":
        "CHALKMOUTH\nDeux huttes au-dessus de l'embouchure, sous les falaises blanches. Des filets sèchent sur chaque poteau.",
      "chalkmouth.fire":
        "Un feu de bois flotté. Une lame de silex à moitié taillée est posée à côté.",
      "chalkmouth.hut":
        "La hutte d'Ama. Des os trop grands pour aucun poisson que tu connaisses sont empilés sous le plancher.",
      "chalkmouth.shelter":
        "La hutte de Haru. Elle sent la fumée et le poisson, et la mer gronde toute la nuit. Tu te reposes un moment.",
      "chalk-coast.cliffs":
        "Des falaises blanches, tendres comme de l'os ancien, rayées de rangées noires de silex. Tes doigts en ressortent blancs.",
      "chalk-coast.nest":
        "Un grand creux dans le sable, avec un sillon venu de la mer de chaque côté, large comme une charrette.",
      "spraycliff.reef":
        "Un poteau planté dans la roche au bout de la plage, entaillé à chaque hauteur où la mer s'est retirée. L'entaille la plus basse est toute fraîche.",
      "stepping-isles.first-heap":
        "Un tas de pierres rondes et lisses sur un récif en pleine mer, comme celles de la plaine de Redbed. Quelque chose de très grand s'est reposé ici.",
      "stepping-isles.last-heap":
        "Le dernier tas. À l'ouest, le récif se perd dans le sable mouillé et ferme, et des falaises blanches brillent, basses, de l'autre côté de l'eau.",
      "highnest.camp":
        "Highnest. Le village des gardiens de nids, au bout de la route des longs-cous. Le poteau est gravé de rangées de tout petits œufs, plus que personne ne pourrait en compter.",
      "highnest.fire":
        "Un feu de tiges de fougère qui fume plus qu'il ne brûle. La fumée chasse les mouches piqueuses des nids sous le vent.",
      "highnest.hut":
        "Une hutte de gardien de nids. Un chapelet de coquilles vides, chacune grosse comme un poing, pend en travers de la porte.",
      "highnest.shelter":
        "La hutte de Teru. Des bâtons entaillés tapissent les murs, un pour chaque été de ponte. Tu te reposes un moment.",
      "fernwall.oldest-nest":
        "Un nid creusé dans la litière de fougères, large comme le sol d'une hutte. Dessous, des nids plus anciens ; et dessous encore, plus anciens.",
      "fernwall.tarn":
        "Un lac froid sous les corniches. Au crépuscule, les insectes s'en élèvent en nuées, et de petits voleurs se laissent tomber des rochers à leur rencontre.",
      "first-wall.leaving":
        "La plus vieille peinture : de petits géants qui sortent des œufs, puis grandis, qui s'éloignent en deux files. L'une entre dans la fumée. L'autre entre dans les vagues.",
      "first-wall.nests":
        "Des rangées de nids peints à la terre rouge, et par-dessus, des mains et encore des mains pressées dans la peinture. Certaines sont toutes petites.",
      "fernhollow.camp":
        "FERNHOLLOW\nUn camp à l'orée de la jungle. Des fossiles dorment sous chaque fougère.",
      "fernhollow.elder":
        "L'ancienne est partie pister. Des traces de griffes sur le montant disent qu'elle est sortie avant l'aube.",
      "fernhollow.hut": "Des herbes sèchent sous le toit. Ça sent la fumée et la résine.",
      "fernhollow.hunters":
        "La hutte des chasseurs. Des lances et des filets sont posés près de la porte.",
      "fernhollow-cave.bed":
        "Ton lit de fourrures. Ton équipe se pelotonne contre toi pour une sieste...",
      "fernhollow-cave.painting":
        "Des peintures couvrent la paroi : des géants au long cou, et une petite silhouette qui court entre leurs pattes.",
      "fernhollow.fire":
        "Le feu crépite. Quelqu'un a laissé une flûte en os à moitié taillée près des pierres.",
      "fernhollow.waymark":
        "À l'ouest, le long du lac : Greatroot, le grand camp du Hollow.\nAu sud : les vieilles grottes.",
      "greatroot.camp":
        "GREATROOT\nLe grand camp du Hollow, rassemblé autour du plus vieil arbre de la jungle.",
      "greatroot.lodge":
        "La hutte de la Parole. Des encoches sur le montant comptent chaque saison du camp.",
      "greatroot.healer":
        "Des racines pendent à chaque poutre, chaque botte nouée d'un nœud différent.",
      "greatroot.trader":
        "La hutte de Duna, la marchande. Paniers de noix, de leurres et de baumes s'empilent jusqu'au toit.",
      "greatroot.weaver":
        "Des nattes à moitié tissées pendent à un cadre. Le motif est une rivière vue d'en haut.",
      "greatroot.fire":
        "Le grand feu ne s'éteint jamais. Quelqu'un l'alimente avant de dormir, chaque nuit.",
      "greatroot.tree":
        "Le grand arbre. Son écorce porte les cicatrices de branches tombées bien avant la naissance de quiconque ici.",
      "greatroot.longhouse":
        "La longue maison, ouverte à tous les voyageurs. Ton équipe se pelotonne sur les nattes chaudes...",
      "sapwell.camp": "SAPWELL\nCamp des récolteurs de résine. Attention aux pots : la sève colle.",
      "sapwell.fire": "Des pots de résine chauffent près du feu et virent lentement à l'or.",
      "hollow.bones":
        "Des côtes plus hautes que toi, et un crâne où tu pourrais t'asseoir. Des fougères poussent dans les orbites.",
      "hollow.pool":
        "Une eau froide suinte de la roche dans une mare claire. Les fougères se pressent sur le bord.",
      "mossbank.camp":
        "MOSSBANK\nUn camp au sec au cœur du marais, là où tous les sentiers se croisent.",
      "mossbank.shelter":
        "Un refuge de garde, ouvert à tous les voyageurs. Ton équipe se repose près du feu...",
      "mossbank.house":
        "La hutte de Ren. Une moustiquaire pleine de trous pend au-dessus du lit. Personne ne pourrait dormir là-dessous.",
      "mossbank.trader":
        "La hutte d'un marchand. Coquillages, ambre et poissons séchés pendent en rangs bien droits.",
      "mossbank.fire": "La fumée des roseaux éloigne les mouches qui piquent. Enfin, presque.",
      "mirefen.rockslide":
        "Un éboulement ensevelit le sentier du nord. Personne ne passera par ici pour l'instant.",
      "saltreef.shore":
        "CÔTE DE SALTREEF\nPrudence dans les hauts-fonds : certaines choses qui y nagent sont plus vieilles que la mer.",
      "saltreef.rock":
        "De minuscules coquilles en spirale sont prises dans cette roche, comme un tourbillon figé.",
      "redcrag.gate":
        "REDCRAG\nLe foyer des chasseurs sous le Crag, le premier des canyons rouges. Laisse tes querelles à l'entrée.",
      "redcrag.longhouse":
        "La longue maison des chasseurs. Les voyageurs dorment sur des pierres chaudes autour du foyer. Tu te reposes un moment...",
      "redcrag.crag":
        "LE CRAG\nUne flèche rouge qui a donné son nom aux canyons. Un filon de silex sombre court à son pied.",
      "redcrag.trader":
        "La hutte de Vado. Peaux, silex et colliers de coquillages pendent du toit, tout est à échanger.",
      "redcrag.home":
        "Une hutte de chasseur. Une lance est appuyée près de la porte, et une peau sèche sur le toit.",
      "redcrag.elder":
        "Cornes et crânes couvrent les murs. La cheffe te recevra quand tu le voudras.",
      "redcrag.hut":
        "La hutte d'Oskel. Des éclats de silex crissent sous les pieds, et des pointes à moitié taillées bordent l'appui.",
      "redcrag.fire": "De la viande grésille sur le feu. Une chasseuse t'écarte de sa part.",
      "redcrag.rift":
        "Une fumée brûlante s'échappe des fissures du sol. Impossible d'aller plus loin.",
      "smoke-road.bones":
        "De vieux os, à moitié enfouis dans la cendre. Garde-les à ta main gauche, dit le chant.",
      "smoke-road.stone":
        "Une pierre rouge, seule dans le gris. Au-delà, la fumée s'ouvre, et l'air sent la pluie sur la roche chaude.",
      "stonefire.camp":
        "Stonefire. La ville des gens de la Porte, bâtie autour de la vieille tour de lave : un feu devenu pierre.",
      "painted-hollow.painting":
        "Des géants peints sur la roche noire, une longue file, qui marchent dans un nuage de fumée.",
      "stonefire.fire":
        "Un feu de pierres noires qui gardent la chaleur toute la nuit. Ici, personne ne le laisse jamais s'éteindre.",
      "stonefire.digger":
        "La hutte de Tesh. Des éclats d'os sont alignés devant la porte, les plus vieux en premier.",
      "stonefire.trader":
        "La hutte de Pahi. Des paniers de sel, de baumes et de leurres sont empilés jusqu'au toit.",
      "stonefire.hut": "Une hutte des gens de la Porte, aux murs enduits de cendre grise.",
      "stonefire.longhouse":
        "La maison longue. Les voyageurs y dorment, à l'abri de la cendre. Tu te reposes un moment.",
      "cinder-gate.smoke": "Une pierre à la sortie de la fumée, gravée d'un long-cou qui en sort.",
      "redfold.camp":
        "Redfold. Le village des chanteurs de troupeau, qui se déplace quand les longs-cous se déplacent.",
      "redfold.fire":
        "Un feu de bouse sèche, le seul combustible de la plaine. Il brûle bas et sent le troupeau.",
      "redfold.hut":
        "La hutte d'un chanteur de troupeau. Ses perches sont liées, pas plantées, pour qu'on la plie en une matinée.",
      "redfold.shelter":
        "La hutte d'Ebba. Les chanteurs de troupeau s'y reposent entre deux chants. Tu te reposes un moment.",
      "redbed-flats.heap":
        "Un tas de pierres rondes, bien plus lisses que toutes les autres pierres de la plaine. Personne ne les a empilées.",
      "rainmark.camp":
        "Rainmark. Le village des gens du marais, sur la seule butte que les crues n'atteignent jamais.",
      "rainmark.fire":
        "Un feu de tiges de fougères arborescentes. Une année humide, elles ne brûleraient jamais aussi bien.",
      "rainmark.post":
        "Le poteau de Kiri. Une entaille pour chaque jour sans pluie, en rangées qui montent presque jusqu'en haut.",
      "rainmark.hut":
        "Une hutte des gens du marais, posée sur un cercle de pierres contre des crues qui ne sont pas venues.",
      "rainmark.shelter":
        "La hutte de Kiri. Le toit est tressé pour laisser glisser les plus fortes pluies. Tu te reposes un moment.",
      "stilthaven.camp":
        "Stilthaven. Le village des cueilleurs de récif, qui se dresse sur des pattes au-dessus de la mer chaude.",
      "stilthaven.hut":
        "Une hutte sur pilotis. Une échelle pend de son plancher jusqu'à l'eau, pour la marée basse.",
      "stilthaven.shelter":
        "La hutte de Pesa. La mer clapote doucement contre les pilotis. Tu te reposes un moment.",
      "spraycliff.camp":
        "Spraycliff. Le hameau des liseurs de marées, au sommet de la falaise au-dessus de l'océan du monde. Les jours de gros temps, les embruns passent par-dessus les huttes.",
      "spraycliff.fire": "Un feu de bois flotté, qui brûle vert et bleu à cause du sel.",
      "spraycliff.hut":
        "La hutte d'Imke, couverte de bois flotté. Un long os de quelque chose d'énorme soutient la porte.",
      "warmwell.camp":
        "Warmwell. Deux huttes près de la seule eau à des jours de marche à la ronde. Quelqu'un a gravé une source sur le poteau, polie par le vent.",
      "warmwell.fire":
        "Un petit feu de broussailles sèches. Ici, le bois vaut plus cher que la nourriture.",
      "warmwell.spring":
        "La source souffle de la vapeur à travers le sel. Dessous, l'eau est chaude jusqu'au coude, et elle a un goût de pierre.",
      "warmwell.hut":
        "Une hutte en dalles de grès, couverte de broussailles. Personne n'y vit ; les voyageurs, si.",
      "warmwell.shelter":
        "La hutte de Sabu. Le sol est tiède, chauffé par la source en dessous. Tu te reposes un moment.",
      "dry-heart.bone-spring":
        "Des os dans la croûte sèche, tous couchés dans le même sens : vers l'endroit où était l'eau.",
      "spraycliff.bone-cliff":
        "La falaise est rayée d'os : des disques ronds larges comme une paume, alignés bout à bout en rangées. Certaines rangées ont la longueur d'un petit. D'autres sont plus longues qu'un radeau.",
      "spraycliff.shelter":
        "La hutte de Wenna. Par les fentes du mur, on entend la mer toute la nuit. Tu te reposes un moment.",
      "saltreef.hut": "La hutte de Ketu. Des chapelets de poissons sèchent au vent de la mer.",
      "saltreef.hammock":
        "Un hamac de palmes tressées pend à l'ombre. Ton équipe somnole au bruit des vagues...",
      "drumstone.camp":
        "DRUMSTONE\nCamp des gardiens de troupeaux. Quand le tambour de pierre résonne, les géants rentrent.",
      "drumstone.drum":
        "Une pierre creuse, polie par les maillets. Son grondement porte d'un bout à l'autre de la plaine.",
      "drumstone.fire":
        "Des noix de cycas grillent dans les braises. Quelqu'un compte des encoches sur un os.",
      "drumstone.hut":
        "Des rangées de cordelettes nouées pendent à l'intérieur : un nœud par petit né cette année.",
      "drumstone.shelter":
        "L'abri des gardiens de troupeaux. Ton équipe s'endort au grondement du troupeau...",
      "longneck.nest":
        "Un creux gratté dans le sable chaud, entouré d'éclats de coquille épaisse. De petites traces en sortent, toutes vers le sud, vers les fougères.",
      "coldspring.camp":
        "COLDSPRING\nGuetteurs des hauteurs. Parle bas : les pins portent chaque son.",
      "coldspring.lodge":
        "Une hutte chauffée par la source chaude qui coule sous le plancher. Ton équipe se repose...",
      "coldspring.fire": "La résine de pin crépite dans le feu et emplit le camp d'une odeur âcre.",
      "coldspring.paintings":
        "Les murs sont couverts de peintures fraîches de créatures, chacune dans ses vraies couleurs.",
      "greypine.signal":
        "Le feu de signal des guetteurs. D'ici, les plaines, les falaises rouges et la fumée au-delà s'étendent à tes pieds.",
      "flatstone.camp":
        "FLATSTONE\nLiseurs de pierres de la lagune. Attention où tu marches : certaines pierres sont plus vieilles que la mer.",
      "flatstone.hut":
        "Une hutte de bois flotté et de palmes. Ton équipe s'endort au murmure de l'eau immobile...",
      "flatstone.maren":
        "La hutte de Maren. Des pierres fendues s'empilent jusqu'au toit, chacune marquée sur la tranche du lieu où on l'a trouvée.",
      "flatstone.fire":
        "Des poissons cuisent sur une pierre plate posée sur les braises. La pierre est plus vieille que les poissons.",
      "flatstone.slab-bird":
        "Une pierre fendue. À l'intérieur, une petite créature aux ailes de plumes, aux doigts griffus et à la longue queue osseuse, chaque plume nettement imprimée.",
      "flatstone.slab-fish":
        "Une pierre fendue. Tout un banc de minuscules poissons y repose, tous tournés du même côté, comme morts dans un seul souffle.",
      "flatstone.slab-crawler":
        "Une pierre fendue. La piste d'une créature semblable à un crabe y serpente et s'arrête sur la créature elle-même, là où elle s'est couchée.",
      "stillwater.gate":
        "Des rochers effondrés bouchent la Reef Gate. Par les fissures, on entend la mer, mais elle n'atteint plus la lagune.",
      "shellmound.camp":
        "SHELLMOUND\nChez le peuple des coquillages. Chaque coquille de cette colline a été le dîner de quelqu'un.",
      "shellmound.fire":
        "Des coquillages s'ouvrent à la vapeur sur des pierres brûlantes. Les coquilles vides vont sur la colline.",
      "shellmound.hut":
        "Des colliers de coquillages pendent à l'entrée et s'entrechoquent au vent de la mer. Personne ici n'a jamais vu un grand arbre.",
      "shellmound.shelter":
        "Une hutte de bois flotté et de palmes tressées. Ton équipe s'endort au murmure de la marée qui descend...",
      "tidewalk.post":
        "Un poteau de bois flotté blanchi, entaillé de haut en bas : une encoche pour la marée la plus basse de chaque année. Les encoches descendent lentement d'abord, puis de plus en plus vite.",
      "tidewalk.cropwood":
        "Cet arbre a été dénudé jusqu'à la hauteur d'une hutte. Au-dessus, ses frondes sont épaisses et vertes. Tous les arbres du bois sont pareils.",
      "sandwell.camp":
        "SANDWELL\nLe camp des puisatiers. Là où la rivière s'arrête, nous creusons.",
      "sandwell.fire":
        "Une marmite d'eau de puits frémit sur le feu. Ici, personne ne gaspille une goutte, pas même la vapeur.",
      "sandwell.well":
        "Un puits plus profond que trois personnes debout sur les épaules les unes des autres. Tout au fond, quelque chose brille : la rivière, qui coule encore, sous le sable.",
      "sandwell.hut":
        "Des bâtons à fouir sont appuyés contre la porte, la pointe usée jusqu'au moignon. Chacun a creusé un puits.",
      "sandwell.shelter":
        "Une hutte de branches sèches et de peaux. Ton équipe s'endort au raclement des puisatiers qui creusent toute la nuit...",
      "lastwater.river-end":
        "La rivière arrive jusqu'ici, et pas plus loin. Un pas en aval, l'eau s'enfonce dans le sable et disparaît.",
      "lastwater.pit":
        "Le crâne d'un grand chasseur, enfoncé jusqu'aux yeux dans la boue pâle. Tout autour, la boue est pleine d'os. Presque aucun n'est celui d'un long-cou.",
      "lastwater.spike-bone":
        "Un os de queue de chasseur dépasse de la boue. En plein milieu, il est percé d'un trou rond aux bords lisses, large comme ton pouce. L'os s'est ressoudé : quoi qui ait fait ça, le chasseur a survécu.",
      "torchreed.camp": "TORCHREED\nLe camp des pêcheurs de nuit. Balaie avant de dormir.",
      "torchreed.fire":
        "Le feu couve doucement toute la journée. Au crépuscule, les pêcheurs de nuit y allument leurs torches, une à une.",
      "torchreed.nets":
        "Des filets sèchent entre deux perches fourchues. Leurs nœuds sont gris de cendre, et quelques-uns sont rongés de part en part.",
      "torchreed.garden":
        "Des fougères et des prêles poussent derrière la clôture, balayées de toute cendre : le seul carré vert d'une forêt grise.",
      "torchreed.hut":
        "Des torches sont empilées près de la porte, la tête enveloppée d'écorce trempée de résine, prêtes pour la nuit.",
      "torchreed.shelter":
        "Une hutte de perches de pin et d'écorce, balayée chaque matin. Ton équipe dort tout l'après-midi gris...",
      "ashmere.glade":
        "Une fleur-cône, courbée sous la cendre. Époussette-la : le cône en son cœur est fermé serré, et rien de sucré n'en sort.",
      "ashmere.bands":
        "Le lac a creusé sa berge en une petite falaise. D'épaisses couches de boue sombre, l'une sur l'autre, et entre elles, de fines bandes pâles de vieille neige grise. Tu en comptes onze avant l'eau.",
      "driftwall.camp": "DRIFTWALL\nLe camp des guetteurs de sable. Un œuf sur dix.",
      "driftwall.fire":
        "Le feu côté mer est chargé de bois flotté. Quelqu'un l'entretient toute la nuit.",
      "driftwall.store":
        "Des paniers de sel gris et de poisson séché. Dessous, le sable a été creusé en un creux bien lisse, tiède au toucher, de la taille de deux mains jointes.",
      "driftwall.hut":
        "Des nattes tressées pendent à l'entrée, pleines de sable noir, même secouées tous les jours.",
      "driftwall.shelter":
        "Une hutte au sol de sable tiède. Ton équipe dort profondément au bruit des vagues...",
      "driftwall.wall":
        "Le bois flotté est strié de longues griffures à hauteur de genou, et le sable le long du mur est tassé en sentier, comme si quelque chose en faisait le tour, encore et encore.",
      "emberstrand.nest":
        "Un anneau de creux dans le sable noir brûlant, chacun plein de longs œufs pâles. Plus que tu ne pourrais en compter avant que la mère de garde ne te remarque.",
      "emberstrand.vent":
        "De la vapeur s'échappe d'une fissure cerclée de scories. Tout au fond, quelque chose rougeoie. Le sable autour est trop chaud pour qu'on y reste longtemps.",
      "emberstrand.tracks":
        "Des traces de tortues se croisent sur le sable noir : des grandes qui montent depuis la mer et redescendent, et des toutes petites qui sortent des nids enfouis, toutes tournées vers ce qui brille le plus.",
      "saltreef.spirals":
        "Un bloc de roche pâle tombé du promontoire. Une coquille enroulée et côtelée est prise dans sa face, changée en pierre. Au-dessus, dans la falaise cassée, toute une bande en court, plus haut qu'aucune vague.",
      "lastwater.greenline":
        "Ici, les roseaux sont encore verts. Pose la main sur le sable entre eux : il est frais, et elle en revient humide.",
      "stillwater.bitter":
        "Ici, l'eau est claire et parfaitement immobile, et elle sent le sel. Au fond, des poissons reposent entiers, comme endormis. Rien n'est venu les manger.",
    },
  },
  battle: {
    commands: { fight: "Attaque", bag: "Sac", team: "Équipe", run: "Fuite" },
    wildAppears: (name) => `Un ${name} sauvage te barre la route !`,
    standsItsGround: (name) => `${name} refuse de céder le passage !`,
    cannotFlee: "Impossible de fuir ce combat !",
    wildName: (name) => `${name} sauvage`,
    goOut: (name) => `À toi, ${name} !`,
    comeBack: (name) => `Reviens, ${name} !`,
    whatWillDo: (name) => `Que doit faire ${name} ?`,
    tooTiredForMoves: (name) => `${name} est trop fatigué pour ses capacités !`,
    moveInfo: (cost, stamina, type, power, effect) =>
      `EN ${cost}/${stamina}\n${type}\nPuissance ${power}\n${effect}`,
    effects: {
      recoil: "Contrecoup",
      drain: "Nourrit",
      quick: "Frappe d'abord",
      keen: "Chanceux",
      wind: "Essouffle",
      lastStand: "Dos au mur",
    },
    recoiled: (name) => `${name} encaisse le contrecoup !`,
    drained: (name, amount) => `${name} reprend ${amount} PV.`,
    winded: (name) => `${name} a le souffle coupé !`,
    typeless: "Aucun",
    notEnoughStamina: "Pas assez\nd'endurance !",
    bagEmpty: "Rien dans ton sac ne peut aider ici.",
    bagTitle: "SAC",
    whoNext: "Qui envoyer ensuite ?",
    whoStepsIn: "Qui doit prendre le relais ?",
    useOnWhom: (item) => `Utiliser ${item} sur qui ?`,
    nobodyThere: "Il n'y a personne ici.",
    alreadyOut: (name) => `${name} est déjà au combat !`,
    tooWornOut: (name) => `${name} est trop épuisé pour se battre.`,
    outOfStamina: (name) => `${name} n'a plus d'endurance !`,
    usedMove: (name, move) => `${name} utilise ${move} !`,
    missed: "L'attaque échoue !",
    critical: "Un coup de chance !",
    superEffective: "Ça touche un point faible !",
    notVeryEffective: "Ça laisse à peine une marque...",
    collapsed: (name) => `${name} s'effondre !`,
    threwLure: (item) => `Tu lances ${item} !`,
    usedItem: (item) => `Tu utilises ${item}.`,
    recoveredHp: (name, amount) => `${name} récupère ${amount} PV.`,
    regainedSp: (name, amount) => `${name} récupère ${amount} EN.`,
    revived: (name, hp) => `${name} est de nouveau sur pied avec ${hp} PV !`,
    escaped: "Tu t'éclipses sans encombre !",
    noEscape: "Impossible de fuir cette fois !",
    gainedXp: (name, amount) => `${name} gagne ${amount} XP.`,
    levelUp: (name, level) => `${name} passe au niveau ${level} !`,
    grewInto: (name, stage) => `${name} est devenu ${STAGES_WITH_ARTICLE[stage]} !`,
    learned: (name, move) => `${name} apprend ${move} !`,
    wantsToLearn: (name, move, max) =>
      `${name} veut apprendre ${move}, mais connaît déjà ${max} capacités.`,
    forgetPrompt: (move) => `Oublier une capacité pour apprendre ${move} ?`,
    didNotLearn: (name, move) => `${name} n'a pas appris ${move}.`,
    forgetWhich: (move) => `Oublier quoi\npour apprendre\n${move} ?`,
    forgotAndLearned: (name, forgotten, move) => `${name} oublie ${forgotten} et apprend ${move} !`,
    tamed: (name) => `${name} est apprivoisé !`,
    shookOff: (name) => `${name} se débarrasse aussitôt du leurre !`,
    brokeFree: "Presque ! Il s'est libéré.",
    joinedTeam: (name) => `${name} rejoint ton équipe !`,
    sentToStorage: (name) => `Ton équipe est complète : ${name} est envoyé à la réserve.`,
    released: (name) => `Il n'y a plus de place : ${name} retourne à la nature.`,
    newDexPage: (name) => `${name} a maintenant sa page dans le Dino-Dex.`,
    prize: (amount) => `Ta bourse s'alourdit de ${amount}.`,
    teamWornOut: "Ton équipe est épuisée...",
    hurryHome: "Tu rentres vite à la maison, où tout le monde se repose.",
    hurryToShelter: "Tu retournes vite à ton refuge, où tout le monde se repose.",
  },
  menu: {
    entries: {
      team: "Équipe",
      storage: "Réserve",
      quests: "Quêtes",
      dex: "Dino-Dex",
      fossils: "Fossiles",
      bag: "Sac",
      map: "Carte",
      save: "Sauver",
      options: "Options",
      crafts: "Métiers",
      about: "À propos",
      link: "Se lier ici",
      close: "Fermer",
    },
    shelter: {
      linked: "Ce refuge est maintenant le tien. Si ton équipe est battue, tu te réveilleras ici.",
      alreadyLinked: "Ce refuge est déjà le tien.",
    },
    played: {
      title: "Temps de jeu",
      value: ({ days, hours, minutes }) =>
        [days > 0 ? `${days} j` : "", days + hours > 0 ? `${hours} h` : "", `${minutes} min`]
          .filter((part) => part !== "")
          .join(" "),
    },
    about: {
      music: "Musique",
      sounds: "Sons",
      excerpt: "(extrait)",
      licence: "CC BY 4.0 : creativecommons.org/licenses/by/4.0",
    },
    options: {
      checking: "Vérification du compte...",
      fullScreen: (on) => `Plein écran : ${on ? "oui" : "non"}`,
      music: (percent) => `Musique : ${percent === 0 ? "non" : `${percent} %`}`,
      effects: (percent) => `Sons : ${percent === 0 ? "non" : `${percent} %`}`,
      fullScreenFailed: "Le navigateur a refusé le plein écran.",
      back: "Retour",
      signInQuestion:
        "Sauvegarder ta partie en ligne ? Tu recevras un lien de connexion par e-mail.",
      signOutQuestion: "Te déconnecter ? Ta partie reste sauvegardée sur cet appareil.",
      signedOut: "Déconnexion faite. Ta partie n'est plus sauvegardée que sur cet appareil.",
    },
    team: {
      choose: "Choisis un membre de l'équipe.",
      options: {
        summary: "Résumé",
        recall: "Capacités",
        move: "Déplacer",
        store: "En réserve",
        back: "Retour",
      },
      nothingForgotten: (name) => `${name} n'a oublié aucune de ses capacités.`,
      recallWhich: (name) => `Quelle capacité ${name} doit reprendre ?`,
      insteadOf: (move) => `Quelle capacité laisse la place à ${move} ?`,
      recalled: (name, move) => `${name} a repris ${move} !`,
      whatAbout: (name) => `Que faire avec ${name} ?`,
      moveWhere: (name) => `Déplacer ${name} où ?`,
    },
    storage: {
      title: "Réserve",
      count: (stored, max) => `${stored}/${max}`,
      empty: "Personne n'est en réserve.",
      choose: "Choisis une créature à faire venir dans l'équipe.",
      options: { take: "Prendre", swap: "Échanger", back: "Retour" },
      swapWith: (name) => `Échanger ${name} avec quel membre de l'équipe ?`,
      taken: (name) => `${name} rejoint l'équipe.`,
      swapped: (joined, left) => `${joined} rejoint l'équipe et ${left} part en réserve.`,
      stored: (name) => `${name} part en réserve.`,
      errors: {
        noneStanding: "Ton équipe doit garder un membre capable de combattre.",
        storageFull: "La réserve est pleine.",
        teamFull: "Ton équipe est complète.",
      },
    },
    summary: {
      stageAndSpecies: (stage, species) => `${species} ${stage.toLowerCase()}`,
      stats: (hp, stamina, attack, defense, speed) =>
        [
          `PV        ${hp}`,
          `Endurance ${stamina}`,
          `Attaque   ${attack}`,
          `Défense   ${defense}`,
          `Vitesse   ${speed}`,
        ].join("\n"),
      growth: (xp, toNext) => `Exp       ${xp}\nNiv. suiv ${toNext}`,
      moves: "CAPACITÉS",
      move: (name, type, power, cost, effect) =>
        `${name.padEnd(21)}${type.padEnd(12)}Pui ${String(power).padEnd(5)}EN ${String(cost).padEnd(4)}${effect}`.trimEnd(),
    },
    fossils: {
      title: "GARDÉS DANS LA PIERRE",
      total: (count) => `Trouvés ${count}`,
      empty: "Tu n'as encore rien trouvé dans la pierre. Creuse là où la terre est vieille.",
      unread: (name) => `Un ${name}, gardé dans la pierre. Un liseur de pierres t'en dirait plus.`,
    },
    dex: {
      title: "DINO-DEX",
      totals: (seen, caught) => `Vus ${seen}   Apprivoisés ${caught}`,
      caught: (name, types) => `${name} : ${types}. Apprivoisé !`,
      seen: (name) => `${name} a été aperçu, mais pas encore apprivoisé.`,
      unknown: "Pas encore découvert.",
      number: (number) => `N°${number}`,
      facts: (types, sizeLabel, size, weight) =>
        [`Type      ${types}`, `${sizeLabel.padEnd(10)}${size}`, `Poids     ${weight}`].join("\n"),
      period: "Période",
      length: "Longueur",
      wingspan: "Envergure",
      meters: (value) => `${value} m`,
      kilograms: (value) => `${value} kg`,
      tameToLearn: "Apprivoises-en un pour en savoir plus.",
    },
    crafts: {
      title: "MÉTIERS",
      skill: (profession, level, into, span, needsMaster) =>
        `${profession} N${level}  ${needsMaster ? "MAÎTRE" : span === null ? "MAX" : `${into}/${span}`}`,
      make: "Fabriquer",
      needs: "Il faut",
      makes: "Donne",
      made: (items) => `Tu as fabriqué ${items}.`,
      skillTooLow: (profession, level) =>
        `Il faut ${profession} niveau ${level} pour fabriquer ceci.`,
      missingIngredients: "Il te manque des ingrédients. Récolte-en d'abord.",
      bagFull: "Ton sac n'a plus de place pour ça.",
    },
    bag: {
      money: "Argent",
      empty: "Ton sac est vide.",
      lureHint: "Garde-le pour quand une créature sauvage se montrera.",
      materialHint: "De quoi fabriquer quelque chose. Ouvre Métiers depuis le menu.",
      errandHint: "Quelqu'un attend ça.",
      useOnWhom: (item) => `Utiliser ${item} sur qui ?`,
      recovered: (name, amount, stat) => `${name} récupère ${amount} ${stat}.`,
      collapsed: (name) =>
        `${name} est trop épuisé. Repose-toi dans un camp, ou réveille-le avec un tonique.`,
      revived: (name, hp) => `${name} est de nouveau sur pied avec ${hp} PV !`,
    },
    save: {
      summary: (player, dex, team, time) =>
        [
          `Joueur      ${player}`,
          `Dino-Dex    ${dex}`,
          `Équipe      ${team}`,
          `Temps       ${time}`,
        ].join("\n"),
      question: "Sauvegarder ta progression ?",
      saving: "Sauvegarde...",
      saved: (player) => `${player} a sauvegardé la partie.`,
      failed:
        "La partie n'a pas pu être sauvegardée. Ton navigateur bloque peut-être le stockage pour ce site.",
      cloud: {
        synced: "Elle est aussi sauvegardée sur ton compte.",
        signedOut: null,
        unreachable:
          "La sauvegarde en ligne a échoué. Elle sera retentée à ta prochaine sauvegarde.",
        newerElsewhere:
          "Ton compte contient une sauvegarde plus récente d'un autre appareil : la copie en ligne est conservée.",
        rejected: "Le serveur a refusé la sauvegarde en ligne de cette partie.",
      },
    },
  },
  professions: {
    herbalism: "Herboristerie",
    mining: "Minage",
    digging: "Fouille",
  },
  board: {
    title: "DEMANDÉ AUX PASSANTS AUJOURD'HUI",
    wiped: "Le panneau est effacé chaque jour.",
    beat: (count, species) => `Battre ${count} ${species}`,
    tame: (species) => `Apprivoiser un ${species}`,
    states: { open: "Nouveau", active: "", ready: "Fait !", claimed: "Payé" },
    hints: {
      open: (pay) =>
        `A : s'en charger. Rapporte ${pay}. Seules les créatures croisées dans cette région à partir de maintenant comptent.`,
      active: "En cours. Seules les créatures croisées dans cette région comptent.",
      ready: (pay) => `A : effacer la ligne et prendre tes ${pay}.`,
      claimed: "Fait et payé. On demandera autre chose demain.",
    },
    taken: "Tu graves ta marque à côté de la ligne.",
    done: "Tu effaces la ligne. La part du camp t'attend sous le panneau.",
  },
  quests: {
    acceptPrompt: (title) => `Accepter « ${title} » ?`,
    accepted: (title) => `Nouvelle quête : ${title}`,
    declined: "Reviens si tu changes d'avis.",
    completed: (title) => `Quête terminée : ${title}`,
    placeReached: "Objectif de quête atteint",
    money: (amount) => `Ta bourse s'alourdit de ${amount}.`,
    item: (item, count) => `Tu reçois ${item} x${count}.`,
    handedOver: (name, item, count) => `Tu donnes ${item} x${count} à ${name}.`,
    mastery: (profession, level) =>
      `${profession} peut désormais monter jusqu'au niveau ${level} !`,
    log: {
      title: "QUÊTES",
      empty:
        "Aucune quête en cours. Ceux qui ont un ! au-dessus de la tête ont peut-être besoin de toi.",
      defeat: (species, done, count) =>
        `Battre ${species === null ? "des créatures sauvages" : `des ${species} sauvages`} : ${done}/${count}`,
      catch: (species, done, count) =>
        `Apprivoiser ${species === null ? "une créature sauvage" : `un ${species} sauvage`} : ${done}/${count}`,
      visit: (area, done, count) => `Atteindre ${area} : ${done}/${count}`,
      setBattle: (species, done, count) => `Battre ou apprivoiser un ${species} : ${done}/${count}`,
      gather: (item, done, count) => `Récolter : ${item} ${done}/${count}`,
      craft: (item, done, count) => `Fabriquer : ${item} ${done}/${count}`,
      deliver: (item, done, count) => `Apporter : ${item} ${done}/${count}`,
      show: (species, done, count) => `Avoir un ${species} dans l'équipe : ${done}/${count}`,
      team: (done, count) => `Avoir ${count} créatures dans l'équipe : ${done}/${count}`,
      dig: (species, done, count) =>
        `Dégager ${species === null ? "des créatures" : `un ${species}`} de la pierre : ${done}/${count}`,
      perform: (tune, area, done, count) => `Jouer ${tune} à ${area} : ${done}/${count}`,
      reportTo: (name) => `Retourne voir ${name}.`,
    },
  },
  tune: {
    keys: "▲ plus haut   ▼ plus bas   ▶ pareil\nB : ranger la flûte",
    lowered: "Tu baisses la flûte.",
    known:
      "Tes doigts connaissent le chemin, maintenant. Tu le joues d'un trait, de la première note à la dernière.",
    listening: "B : ne plus écouter",
  },
  shop: {
    browse: "Tu veux voir ce que j'ai ?",
    title: "MARCHANDISES",
    purse: (amount) => `Bourse ${amount}`,
    howMany: "Combien ?",
    count: (count, cost) => `x${count}\n= ${cost}`,
    buy: "Acheter",
    more: "Plus",
    bought: (item, count, cost) => `Tu achètes ${item} x${count} pour ${cost}.`,
    cannotAfford: "Tu n'as pas de quoi payer.",
    bagFull: "Ton sac n'a plus de place pour ça.",
    farewell: "Bonne route. Reviens quand ton sac sera léger.",
  },
  worldMap: {
    title: (continent, periods) =>
      `${continent} – ${new Intl.ListFormat("fr").format(periods.map((period) => UNITS[period]))}`,
    youAreHere: (name) => `Tu es ici : ${name}`,
    levels: (min, max) => (min === max ? `Nv ${min}` : `Nv ${min}–${max}`),
  },
  account: {
    deviceOnly: "Ta partie n'est sauvegardée que sur cet appareil.",
    signIn: "Sauvegarder en ligne",
    email: "Adresse e-mail",
    send: "Envoyer le lien",
    cancel: "Annuler",
    sending: "Envoi...",
    linkSent: (email) =>
      `Un lien de connexion est en route vers ${email}. Ouvre-le sur cet appareil.`,
    signedIn: (email) => `Sauvegardé en ligne : ${email}`,
    signOut: "Se déconnecter",
    invalidEmail: "Cette adresse e-mail ne semble pas valide.",
    disposableEmail:
      "Les adresses e-mail jetables ne peuvent pas garder de sauvegarde. Utilise une adresse que tu gardes.",
    noMailServer: "Ce domaine ne reçoit pas d'e-mails. Vérifie l'adresse.",
    unverifiedEmail:
      "Impossible de vérifier cette adresse pour le moment. Réessaie dans un instant.",
    tooManyRequests: "Trop de tentatives. Attends une minute, puis réessaie.",
    unreachable: "Le serveur est injoignable pour le moment.",
    linkFailed: "Ce lien de connexion a expiré ou a déjà servi. Demandes-en un nouveau.",
  },
};
