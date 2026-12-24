import type { QuestContent } from "./questContent";
import { ASHMERE_QUESTS } from "./ashmereQuests";
import { HOLLOW_QUESTS } from "./hollowQuests";
import { EMBERSTRAND_QUESTS } from "./emberstrandQuests";
import { SMOKE_ROAD_QUESTS } from "./smokeRoadQuests";
import { TETHYS_QUESTS } from "./tethysQuests";
import { REDBED_QUESTS } from "./redbedQuests";
import { PIPE_QUESTS } from "./pipeQuests";
import { MONSOON_QUESTS } from "./monsoonQuests";
import { PANTHALASSA_QUESTS } from "./panthalassaQuests";
import { FERNWALL_QUESTS } from "./fernwallQuests";
import { SIDE_QUESTS } from "./sideQuests";
import { TRADE_QUESTS } from "./tradeQuests";
import { LASTWATER_QUESTS } from "./lastwaterQuests";
import { STILLWATER_QUESTS } from "./stillwaterQuests";
import { TIDEWALK_QUESTS } from "./tidewalkQuests";
import { STONE_QUESTS } from "./stoneQuests";
import { CINDER_GATE_QUESTS } from "./cinderGateQuests";
import { DRY_HEART_QUESTS } from "./dryHeartQuests";
import { SHELLMOUND_QUESTS } from "./shellmoundQuests";
import { COLDSPRING_QUESTS } from "./coldspringQuests";
import { SANDWELL_QUESTS } from "./sandwellQuests";
import { REDCRAG_QUESTS } from "./redcragQuests";
import { DRIFTWALL_QUESTS } from "./driftwallQuests";
import { SECOND_LINE_QUESTS } from "./secondLineQuests";
import { CHALK_COAST_QUESTS } from "./chalkCoastQuests";
import { WEALDWOOD_QUESTS } from "./wealdwoodQuests";
import { LONGNIGHT_QUESTS } from "./longnightQuests";
import { HORNFIELD_QUESTS } from "./hornfieldQuests";
import { FLAMING_CLIFFS_QUESTS } from "./flamingCliffsQuests";
import { GREATRIVER_QUESTS } from "./greatriverQuests";
import { TITAN_PLAINS_QUESTS } from "./titanPlainsQuests";
import { MASTERS_QUESTS } from "./mastersQuests";
import { GREY_BAND_QUESTS } from "./greyBandQuests";
import { COALWATER_QUESTS } from "./coalwaterQuests";
import { LONGGRASS_QUESTS } from "./longgrassQuests";
import { STEPPE_QUESTS } from "./steppeQuests";
import { FIRST_HAND_QUESTS } from "./firstHandQuests";
import { FIRST_SEA_QUESTS } from "./firstSeaQuests";
import { OLD_RED_SHORE_QUESTS } from "./oldRedShoreQuests";
import { SCALE_FOREST_QUESTS } from "./scaleForestQuests";

export type { QuestContent, QuestText } from "./questContent";

/**
 * The Red Cliffs story: giant tracks near Fernhollow lead into the fen, where the warden names the
 * beast; the hunters of Redcrag show that a rift drove it from its den; the herd-keepers and the
 * watcher of the heights find it walking home beside the herd's lost bull. Back at the rift, the
 * player faces the beast before the hunters' spears do, and the bull shows there is a road through
 * the smoke. The Saltreef chain is a side road that hints the sea is waking too. Quests appear in
 * story order.
 */
const RED_CLIFFS: readonly QuestContent[] = [
  {
    id: "before-dawn",
    giverId: "tavo",
    turnInId: "ysa",
    requires: [],
    level: 2,
    objectives: [],
    reward: { xp: 40, money: 50, items: {} },
    text: {
      en: {
        title: "Before Dawn",
        offer: [
          "There you are! The elder left before dawn and still isn't back.",
          "She found tracks by the drying racks. Three toes, each one longer than my arm. She followed them north.",
          "I can't leave the camp unguarded. Will you go after her? She'll be near the river ford.",
        ],
        accepted: "Take the trail north from the camp gate. Keep your partner close.",
        summary:
          "The elder followed strange tracks north before dawn. Find her near the river ford in Verdant Hollow.",
        reminder: "The ford is north of the camp, where the trail crosses the river. Hurry.",
        complete: [
          "Hush. Don't step on them. Look at the mud.",
          "Three toes, deep claws, and a stride as long as a hut. It crossed the river here last night, came close to the camp, then turned away.",
          "I have tracked beasts for forty summers. I have never seen feet like these.",
        ],
      },
      fr: {
        title: "Avant l'aube",
        offer: [
          "Te voilà ! L'ancienne est partie avant l'aube et n'est toujours pas revenue.",
          "Elle a trouvé des traces près des séchoirs. Trois doigts, chacun plus long que mon bras. Elle les a suivies vers le nord.",
          "Je ne peux pas laisser le camp sans garde. Tu veux bien partir à sa recherche ? Elle doit être près du gué.",
        ],
        accepted:
          "Prends le sentier au nord de l'entrée du camp. Garde ton partenaire près de toi.",
        summary:
          "L'ancienne a suivi d'étranges traces vers le nord avant l'aube. Retrouve-la près du gué, à Verdant Hollow.",
        reminder: "Le gué est au nord du camp, là où le sentier traverse la rivière. Fais vite.",
        complete: [
          "Chut. Ne marche pas dessus. Regarde la boue.",
          "Trois doigts, des griffes profondes et une foulée aussi longue qu'une hutte. Il a traversé la rivière ici cette nuit, s'est approché du camp, puis a fait demi-tour.",
          "Je piste les bêtes depuis quarante étés. Je n'ai jamais vu de pieds pareils.",
        ],
      },
    },
  },
  {
    id: "small-teeth",
    giverId: "ysa",
    turnInId: "ysa",
    requires: ["before-dawn"],
    level: 3,
    objectives: [{ kind: "defeat", speciesId: "compsognathus", mapId: "verdant-hollow", count: 4 }],
    reward: { xp: 90, money: 0, items: { "fern-salve": 2 } },
    text: {
      en: {
        title: "Small Teeth",
        offer: [
          "Listen. The jungle is too loud this morning.",
          "The Compsognathus packs are restless. They have been raiding our drying racks, and they never dared before.",
          "Drive them back before they grow bold. Beat four of them in the ferns, then come back to me.",
        ],
        accepted: "Watch their teeth. Small does not mean harmless.",
        summary:
          "Compsognathus packs are raiding Fernhollow's drying racks. Beat four of them in Verdant Hollow, then return to Elder Ysa at the ford.",
        reminder: "The packs hide in the fern thickets. Four of them, no fewer.",
        complete: [
          "You did well. But did you see how they ran?",
          "They were not hunting. They were fleeing. Whatever left these tracks frightens even them.",
        ],
      },
      fr: {
        title: "Petites dents",
        offer: [
          "Écoute. La jungle est trop bruyante ce matin.",
          "Les bandes de Compsognathus sont nerveuses. Elles pillent nos séchoirs, elles qui n'avaient jamais osé.",
          "Repousse-les avant qu'elles ne s'enhardissent. Bats-en quatre dans les fougères, puis reviens me voir.",
        ],
        accepted: "Méfie-toi de leurs dents. Petit ne veut pas dire inoffensif.",
        summary:
          "Des bandes de Compsognathus pillent les séchoirs de Fernhollow. Bats-en quatre à Verdant Hollow, puis retourne voir l'ancienne Ysa au gué.",
        reminder: "Les bandes se cachent dans les fourrés de fougères. Quatre, pas moins.",
        complete: [
          "Bien joué. Mais tu as vu comme ils fuyaient ?",
          "Ils ne chassaient pas. Ils s'enfuyaient. Ce qui a laissé ces traces les terrifie, eux aussi.",
        ],
      },
    },
  },
  {
    id: "second-partner",
    giverId: "ysa",
    turnInId: "ysa",
    requires: ["small-teeth"],
    level: 4,
    objectives: [{ kind: "team", count: 2 }],
    reward: { xp: 90, money: 0, items: { "amber-lure": 3 } },
    text: {
      en: {
        title: "A Second Partner",
        offer: [
          "Whatever walks on those feet, one partner will not be enough to face it.",
          "Find a wild creature, weaken it in battle, then tame it. Not by force: a creature that trusts you fights beside you.",
          "Bring a new friend into your team, and show me.",
        ],
        accepted: "Gently. Tired, not hurt. That is when they listen.",
        summary:
          "Elder Ysa wants you to grow your team. Tame a wild creature so that two travel with you, then return to her at the ford.",
        reminder: "Weaken it first, then tame it. A tired creature listens.",
        complete: [
          "There. Look at how it watches you already.",
          "Your strength is the trust of your team. Never forget that.",
        ],
      },
      fr: {
        title: "Un second partenaire",
        offer: [
          "Quelle que soit la bête qui marche sur ces pieds, un seul partenaire ne suffira pas pour lui faire face.",
          "Trouve une créature sauvage, affaiblis-la au combat, puis apprivoise-la. Pas par la force : une créature qui te fait confiance se bat à tes côtés.",
          "Accueille un nouvel ami dans ton équipe, et montre-le-moi.",
        ],
        accepted: "Doucement. Fatiguée, pas blessée. C'est là qu'elles écoutent.",
        summary:
          "L'ancienne Ysa veut que tu agrandisses ton équipe. Apprivoise une créature sauvage pour que deux voyagent avec toi, puis retourne la voir au gué.",
        reminder: "Affaiblis-la d'abord, puis apprivoise-la. Une créature fatiguée écoute.",
        complete: [
          "Voilà. Regarde comme elle te suit déjà des yeux.",
          "Ta force, c'est la confiance de ton équipe. Ne l'oublie jamais.",
        ],
      },
    },
  },
  {
    id: "word-for-the-warden",
    giverId: "ysa",
    turnInId: "ossa",
    requires: ["second-partner"],
    level: 5,
    objectives: [],
    reward: { xp: 150, money: 150, items: {} },
    text: {
      en: {
        title: "Word for the Warden",
        offer: [
          "The tracks lead north, into the fen.",
          "Warden Ossa keeps watch at Mossbank, the stilt camp in the heart of Mirefen. Every trail in the fen passes under her eyes.",
          "Tell her what we found here. If anyone has seen this beast, it is her.",
        ],
        accepted: "Go north through the jungle to reach Mirefen. Mind the deep water.",
        summary:
          "Take word of the giant tracks to Warden Ossa at Mossbank camp, in the heart of Mirefen.",
        reminder: "Mossbank is in the heart of Mirefen, north of Verdant Hollow.",
        complete: [
          "Three toes, a stride as long as a hut... near Fernhollow? Then it's true.",
          "The herds left the fen three nights ago, all at once, without a sound. Something came down from the red cliffs of Redcrag, and they felt it before we did.",
          "An Allosaurus. No hunter that size has walked these lands since my grandmother's time.",
        ],
      },
      fr: {
        title: "Message pour la gardienne",
        offer: [
          "Les traces mènent au nord, vers le marais.",
          "La gardienne Ossa veille sur Mossbank, le camp sur pilotis au cœur de Mirefen. Aucun sentier du marais n'échappe à son regard.",
          "Raconte-lui ce que nous avons trouvé. Si quelqu'un a vu cette bête, c'est elle.",
        ],
        accepted:
          "Traverse la jungle vers le nord pour rejoindre Mirefen. Attention à l'eau profonde.",
        summary:
          "Apporte la nouvelle des traces géantes à la gardienne Ossa, au camp de Mossbank, au cœur de Mirefen.",
        reminder: "Mossbank est au cœur de Mirefen, au nord de Verdant Hollow.",
        complete: [
          "Trois doigts, une foulée aussi longue qu'une hutte... près de Fernhollow ? Alors c'est vrai.",
          "Les troupeaux ont quitté le marais il y a trois nuits, tous en même temps, sans un bruit. Quelque chose est descendu des falaises rouges de Redcrag, et ils l'ont senti avant nous.",
          "Un Allosaurus. Aucun chasseur de cette taille n'a foulé ces terres depuis le temps de ma grand-mère.",
        ],
      },
    },
  },
  {
    id: "empty-reeds",
    giverId: "ossa",
    turnInId: "ossa",
    requires: ["word-for-the-warden"],
    level: 6,
    objectives: [{ kind: "visit", mapId: "mirefen", area: "Far Lake", count: 1 }],
    reward: { xp: 180, money: 100, items: {} },
    text: {
      en: {
        title: "Empty Reeds",
        offer: [
          "Three nights ago the reed beds were full of Camptosaurus, lowing and wading. Now listen. Nothing.",
          "Herds that size don't vanish. Their trail runs east, past the camp, towards the far lake.",
          "Follow it and see where they went. Don't chase them. Just look, and come back.",
        ],
        accepted: "Take the east trail out of Mossbank, then cut south through the reeds.",
        summary:
          "The Camptosaurus herds have left Mossbank's reed beds. Follow their trail to the Far Lake in Mirefen, then tell Warden Ossa what you saw.",
        reminder: "The far lake lies south-east of the camp. Follow the trampled reeds.",
        complete: [
          "Huddled together on the far shore, all of them? Facing west, away from the cliffs?",
          "They didn't run from a hunter. They ran from something they could feel in the ground.",
        ],
      },
      fr: {
        title: "Roseaux déserts",
        offer: [
          "Il y a trois nuits, les roselières grouillaient de Camptosaurus qui mugissaient en pataugeant. Écoute maintenant. Rien.",
          "Des troupeaux pareils ne disparaissent pas. Leur piste part vers l'est, après le camp, vers le lac lointain.",
          "Suis-la et vois où ils sont allés. Ne les poursuis pas. Regarde, et reviens.",
        ],
        accepted:
          "Prends le sentier est de Mossbank, puis coupe vers le sud à travers les roseaux.",
        summary:
          "Les troupeaux de Camptosaurus ont quitté les roselières de Mossbank. Suis leur piste jusqu'au Far Lake, à Mirefen, puis raconte à la gardienne Ossa ce que tu as vu.",
        reminder: "Le lac lointain est au sud-est du camp. Suis les roseaux piétinés.",
        complete: [
          "Serrés les uns contre les autres sur l'autre rive, tous ? Tournés vers l'ouest, loin des falaises ?",
          "Ils n'ont pas fui un chasseur. Ils ont fui quelque chose qu'ils sentaient dans le sol.",
        ],
      },
    },
  },
  {
    id: "stuck-in-the-mud",
    giverId: "ossa",
    turnInId: "ossa",
    requires: ["empty-reeds"],
    level: 7,
    objectives: [{ kind: "catch", speciesId: "limusaurus", mapId: "mirefen", count: 1 }],
    reward: { xp: 220, money: 0, items: { "amber-lure": 3 } },
    text: {
      en: {
        title: "Stuck in the Mud",
        offer: [
          "The stampede churned the shallows into deep, sucking mud. Young ones got caught in it.",
          "I can hear a young Limusaurus calling out there since dawn. Every time someone wades close, it snaps at them in fright.",
          "Win its trust, the way you would any wild creature, and bring it out with you. Then it can heal by our fire.",
        ],
        accepted: "Gently. A frightened creature bites first and thinks later.",
        summary:
          "Young creatures are stuck in the mud the stampede churned up. Tame a Limusaurus in Mirefen to bring it out safely, then show it to Warden Ossa.",
        reminder: "Listen for the calls in the reeds. Weaken it gently, then tame it.",
        complete: [
          "Mud up to its knees, and not a scratch on it. Their kind steps light, but a hole that deep takes anything.",
          "Thank you. The fen will remember this, even if the beast that caused it does not.",
        ],
      },
      fr: {
        title: "Pris dans la boue",
        offer: [
          "La débandade a changé les hauts-fonds en une boue profonde qui aspire tout. Des petits y sont restés pris.",
          "J'entends un jeune Limusaurus appeler là-bas depuis l'aube. Dès qu'on s'approche, il mord de peur.",
          "Gagne sa confiance, comme avec n'importe quelle créature sauvage, et ramène-le avec toi. Il pourra guérir près de notre feu.",
        ],
        accepted: "Doucement. Une créature effrayée mord d'abord et réfléchit ensuite.",
        summary:
          "De jeunes créatures sont prisonnières de la boue remuée par la débandade. Apprivoise un Limusaurus à Mirefen pour le sortir de là, puis montre-le à la gardienne Ossa.",
        reminder: "Écoute les appels dans les roseaux. Affaiblis-le doucement, puis apprivoise-le.",
        complete: [
          "De la boue jusqu'aux genoux, et pas une égratignure. Ils ont le pied léger, mais un trou aussi profond avale n'importe qui.",
          "Merci. Le marais s'en souviendra, même si la bête qui a causé tout ça l'oublie.",
        ],
      },
    },
  },
  {
    id: "the-rockslide",
    giverId: "ossa",
    turnInId: "ossa",
    requires: ["stuck-in-the-mud"],
    level: 8,
    objectives: [{ kind: "visit", mapId: "mirefen", area: "North Trail", count: 1 }],
    reward: { xp: 280, money: 120, items: {} },
    text: {
      en: {
        title: "The Rockslide",
        offer: [
          "The same night the herds fled, the hill above the north trail came down. Boulders the size of huts.",
          "Rocks don't fall on a still night. Something heavy went up that slope, or came down it.",
          "Go to the rubble and look for its tracks. You've seen them before; you'll know them.",
        ],
        accepted: "The north trail leaves the camp by its top gate. You can't miss the rocks.",
        summary:
          "Warden Ossa thinks the beast brought down the rockslide over Mirefen's north trail. Go to the North Trail and look for its tracks.",
        reminder: "The rubble blocks the north trail, straight up from the camp.",
        complete: [
          "Three toes pressed into the rubble, and claw marks on the stones. It came down from the north, then turned east.",
          "East. Towards the red cliffs. Towards home.",
        ],
      },
      fr: {
        title: "L'éboulement",
        offer: [
          "La nuit où les troupeaux ont fui, la colline au-dessus du sentier nord s'est effondrée. Des rochers gros comme des huttes.",
          "Les rochers ne tombent pas par une nuit calme. Quelque chose de lourd a gravi cette pente, ou l'a dévalée.",
          "Va voir les éboulis et cherche ses traces. Tu les as déjà vues, tu les reconnaîtras.",
        ],
        accepted:
          "Le sentier nord part de la porte haute du camp. Tu ne peux pas rater les rochers.",
        summary:
          "La gardienne Ossa pense que la bête a provoqué l'éboulement sur le sentier nord de Mirefen. Va au North Trail et cherche ses traces.",
        reminder: "Les éboulis bloquent le sentier nord, tout droit au-dessus du camp.",
        complete: [
          "Trois doigts enfoncés dans les éboulis, et des marques de griffes sur les pierres. Elle est descendue du nord, puis a tourné vers l'est.",
          "L'est. Vers les falaises rouges. Vers chez elle.",
        ],
      },
    },
  },
  {
    id: "smoke-from-the-east",
    giverId: "ossa",
    turnInId: "varga",
    requires: ["the-rockslide"],
    level: 11,
    objectives: [],
    reward: { xp: 400, money: 200, items: {} },
    text: {
      en: {
        title: "Smoke from the East",
        offer: [
          "If the beast came from Redcrag, the hunters there know it. They know every ledge of those cliffs.",
          "Chieftain Varga leads them. She is proud and short-tempered, but she has never lied to me.",
          "Go east through the fen to Redcrag and tell her what you found. And be careful: the badlands are harder than this place.",
        ],
        accepted: "Take Mossbank's east gate and follow the trail until the earth turns red.",
        summary:
          "Warden Ossa sends you to Chieftain Varga, who leads the hunters of Redcrag, in the Redcrag Badlands east of Mirefen.",
        reminder:
          "Redcrag lies east of the fen, where the ground turns red. Varga will be in her camp.",
        complete: [
          "Ossa sent you? Then sit. Not there, that's my seat.",
          "Yes, the beast came from our cliffs. It was driven out, and it is not the only one.",
          "My hunters want its head on a spear. But before I give that order, I want to know what drove it out.",
        ],
      },
      fr: {
        title: "De la fumée à l'est",
        offer: [
          "Si la bête vient de Redcrag, les chasseurs de là-bas la connaissent. Ils connaissent chaque corniche de ces falaises.",
          "La cheffe Varga les mène. Elle est fière et colérique, mais elle ne m'a jamais menti.",
          "Va vers l'est à travers le marais jusqu'à Redcrag et raconte-lui ce que tu as trouvé. Et prudence : les terres rouges sont plus rudes qu'ici.",
        ],
        accepted:
          "Passe la porte est de Mossbank et suis le sentier jusqu'à ce que la terre devienne rouge.",
        summary:
          "La gardienne Ossa t'envoie voir la cheffe Varga, qui mène les chasseurs de Redcrag, dans les Redcrag Badlands à l'est de Mirefen.",
        reminder:
          "Redcrag est à l'est du marais, là où la terre devient rouge. Varga sera dans son camp.",
        complete: [
          "C'est Ossa qui t'envoie ? Alors assieds-toi. Pas là, c'est ma place.",
          "Oui, la bête vient de nos falaises. Quelque chose l'en a chassée, et elle n'est pas la seule.",
          "Mes chasseurs veulent sa tête au bout d'une lance. Mais avant de donner cet ordre, je veux savoir ce qui l'a chassée.",
        ],
      },
    },
  },
  {
    id: "night-thieves",
    giverId: "ketu",
    turnInId: "ketu",
    requires: ["word-for-the-warden"],
    level: 9,
    objectives: [
      { kind: "defeat", speciesId: "rhamphorhynchus", mapId: "saltreef-coast", count: 3 },
    ],
    reward: { xp: 320, money: 0, items: { "fern-salve": 3 } },
    text: {
      en: {
        title: "Night Thieves",
        offer: [
          "Every morning my drying racks are stripped bare. Not a fish left, just scratches in the sand.",
          "Something comes at night. My neighbours say it's the big beast from the cliffs. I don't believe them: a beast that size would take the racks too.",
          "The Rhamphorhynchus have been circling low over the beach at dusk. Drive a few off, and let's see if the thefts stop.",
        ],
        accepted: "They fish the shallows at dusk. Watch out for those teeth.",
        summary:
          "Someone strips Ketu's fish racks every night. Beat three Rhamphorhynchus on the Saltreef Coast, then report to Ketu at his hut on the beach.",
        reminder: "Three of them. They skim the shallows, all along the shore.",
        complete: [
          "No thefts last night. So it was them. But look how thin they were, all ribs and wings.",
          "My grandfather said they nest on the high cliffs to the east. If they come down to steal fish, something took their cliffs from them.",
        ],
      },
      fr: {
        title: "Voleurs de nuit",
        offer: [
          "Chaque matin, mes séchoirs sont vides. Plus un poisson, juste des griffures dans le sable.",
          "Quelque chose vient la nuit. Mes voisins disent que c'est la grosse bête des falaises. Je n'y crois pas : une bête pareille emporterait aussi les séchoirs.",
          "Les Rhamphorhynchus tournent bas au-dessus de la plage au crépuscule. Chasses-en quelques-uns, et on verra si les vols s'arrêtent.",
        ],
        accepted: "Ils pêchent dans les hauts-fonds au crépuscule. Attention à leurs dents.",
        summary:
          "Quelqu'un vide les séchoirs à poissons de Ketu chaque nuit. Bats trois Rhamphorhynchus sur la Saltreef Coast, puis retourne voir Ketu à sa hutte sur la plage.",
        reminder: "Trois. Ils rasent les hauts-fonds, tout le long du rivage.",
        complete: [
          "Pas de vol cette nuit. C'était donc eux. Mais tu as vu comme ils étaient maigres ? Que des côtes et des ailes.",
          "Mon grand-père disait qu'ils nichent sur les hautes falaises de l'est. S'ils descendent voler du poisson, c'est que quelque chose leur a pris leurs falaises.",
        ],
      },
    },
  },
  {
    id: "eye-of-the-deep",
    giverId: "ketu",
    turnInId: "ketu",
    requires: ["night-thieves"],
    level: 11,
    objectives: [{ kind: "defeat", speciesId: "ichthyosaurus", mapId: "saltreef-coast", count: 2 }],
    reward: { xp: 420, money: 250, items: {} },
    text: {
      en: {
        title: "Eye of the Deep",
        offer: [
          "Fishers have a saying: when the Ichthyosaurus come close to shore, the sea is about to change.",
          "This season they swim right into the shallows. I have to know if they're hungry, or sick, or just curious.",
          "Face two of them and look them in the eye. Their eyes are as big as my fist. You'll see what I mean.",
        ],
        accepted: "They come in where the water turns pale, close to the reef.",
        summary:
          "Ichthyosaurus are swimming unusually close to shore. Face two of them on the Saltreef Coast so Ketu can learn why, then report back to him.",
        reminder: "Two of them, in the shallows near the reef. Look at their eyes.",
        complete: [
          "Fat and strong, both? Then they aren't starving. They're following the fish.",
          "And the fish come in because the deep water is warming. Something under the sea is waking, the same as on land.",
          "Here, take this. You've given an old fisher more to think about than a whole season of nets.",
        ],
      },
      fr: {
        title: "L'œil des profondeurs",
        offer: [
          "Les pêcheurs ont un dicton : quand les Ichthyosaurus approchent du rivage, la mer va changer.",
          "Cette saison, ils nagent jusque dans les hauts-fonds. Je dois savoir s'ils ont faim, s'ils sont malades, ou juste curieux.",
          "Affronte-en deux et regarde-les dans les yeux. Ils ont des yeux gros comme mon poing. Tu verras.",
        ],
        accepted: "Ils approchent là où l'eau pâlit, près du récif.",
        summary:
          "Des Ichthyosaurus nagent anormalement près du rivage. Affronte-en deux sur la Saltreef Coast pour que Ketu comprenne pourquoi, puis retourne le voir.",
        reminder: "Deux, dans les hauts-fonds près du récif. Regarde leurs yeux.",
        complete: [
          "Gras et forts, tous les deux ? Alors ils ne meurent pas de faim. Ils suivent les poissons.",
          "Et les poissons viennent parce que l'eau profonde se réchauffe. Quelque chose se réveille sous la mer, comme sur terre.",
          "Tiens, prends ça. Tu as donné plus à réfléchir à un vieux pêcheur qu'une saison entière de filets.",
        ],
      },
    },
  },
  {
    id: "share-of-the-fire",
    giverId: "varga",
    turnInId: "varga",
    requires: ["smoke-from-the-east"],
    level: 13,
    objectives: [
      { kind: "defeat", speciesId: "monolophosaurus", mapId: "redcrag-badlands", count: 1 },
    ],
    reward: { xp: 520, money: 200, items: {} },
    text: {
      en: {
        title: "A Share of the Fire",
        offer: [
          "My hunters don't take orders from strangers, and they don't share meat with them either.",
          "Out in the canyons there's a Monolophosaurus that booms from the mesa tops. It has torn up two of our nets this moon.",
          "Beat it. Then you'll have a seat at our fire, and my hunters will listen when you speak.",
        ],
        accepted:
          "Monolophosaurus bask on the warm rock above the brush. Don't let one get behind you.",
        summary:
          "Chieftain Varga wants you to prove yourself to her hunters. Beat a Monolophosaurus in the Redcrag Badlands, then return to her.",
        reminder: "Find a Monolophosaurus in the canyons and beat it. Then we'll talk.",
        complete: [
          "Ha! They saw you come back on your own feet. That's enough for them.",
          "Sit, eat. You've earned your share of the fire.",
        ],
      },
      fr: {
        title: "Une part du feu",
        offer: [
          "Mes chasseurs n'obéissent pas aux étrangers, et ils ne partagent pas leur viande avec eux non plus.",
          "Dans les canyons, un Monolophosaurus gronde du haut des mesas. Il a déchiré deux de nos filets cette lune.",
          "Bats-le. Alors tu auras une place à notre feu, et mes chasseurs t'écouteront.",
        ],
        accepted:
          "Les Monolophosaurus se chauffent sur la roche, au-dessus des broussailles. Ne le laisse pas passer derrière toi.",
        summary:
          "La cheffe Varga veut que tu fasses tes preuves auprès de ses chasseurs. Bats un Monolophosaurus dans les Redcrag Badlands, puis retourne la voir.",
        reminder: "Trouve un Monolophosaurus dans les canyons et bats-le. Ensuite on parlera.",
        complete: [
          "Ha ! Ils t'ont vu revenir sur tes deux jambes. Ça leur suffit.",
          "Assieds-toi, mange. Tu as gagné ta part du feu.",
        ],
      },
    },
  },
  {
    id: "the-smoking-rift",
    giverId: "varga",
    turnInId: "varga",
    requires: ["share-of-the-fire"],
    level: 14,
    objectives: [{ kind: "visit", mapId: "redcrag-badlands", area: "Smoking Rift", count: 1 }],
    reward: { xp: 600, money: 0, items: { "cycad-nut": 3 } },
    text: {
      en: {
        title: "The Smoking Rift",
        offer: [
          "You asked what drove the beast out. My hunters won't say it aloud, so I will.",
          "Up in the north-east, the ground has split open. Smoke pours out day and night, and the rocks are too hot to touch.",
          "The beast's den was up there. Go and see it with your own eyes, then come and tell me I'm wrong.",
        ],
        accepted: "Take the trail north-east from the camp. Turn back if your feet start to burn.",
        summary:
          "Chieftain Varga says the beast's den was near a rift that opened in the north-east of the Redcrag Badlands. Go to the Smoking Rift and see it, then return to her.",
        reminder: "The rift is in the north-east, where the ground turns to ash.",
        complete: [
          "So you saw it. The earth itself is waking up, and nothing can live by that rift anymore.",
          "The beast didn't come down to hunt us. It lost its home, like the Rhamphorhynchus lost their cliffs.",
          "My hunters still want its head. But killing a beast won't close the ground.",
        ],
      },
      fr: {
        title: "La faille fumante",
        offer: [
          "Tu as demandé ce qui avait chassé la bête. Mes chasseurs n'osent pas le dire, alors je le dirai.",
          "Au nord-est, le sol s'est fendu. La fumée en sort jour et nuit, et les rochers brûlent les mains.",
          "La tanière de la bête était là-haut. Va voir de tes propres yeux, puis viens me dire que j'ai tort.",
        ],
        accepted:
          "Prends le sentier nord-est depuis le camp. Fais demi-tour si tes pieds commencent à brûler.",
        summary:
          "La cheffe Varga dit que la tanière de la bête se trouvait près d'une faille ouverte au nord-est des Redcrag Badlands. Va voir la Smoking Rift, puis retourne la voir.",
        reminder: "La faille est au nord-est, là où le sol devient cendre.",
        complete: [
          "Alors tu l'as vue. La terre elle-même se réveille, et plus rien ne peut vivre près de cette faille.",
          "La bête n'est pas descendue pour nous chasser. Elle a perdu sa maison, comme les Rhamphorhynchus ont perdu leurs falaises.",
          "Mes chasseurs veulent toujours sa tête. Mais tuer une bête ne refermera pas le sol.",
        ],
      },
    },
  },
  {
    id: "where-the-giants-went",
    giverId: "varga",
    turnInId: "hadu",
    requires: ["the-smoking-rift"],
    level: 15,
    objectives: [],
    reward: { xp: 650, money: 300, items: {} },
    text: {
      en: {
        title: "Where the Giants Went",
        offer: [
          "When the rift opened, the long-necks left the canyon pastures and went south, onto the plains. The beast went after them.",
          "The herd-keepers of Drumstone follow those herds from birth to bones. If anyone knows where the beast is now, it's Hadu.",
          "Take the south trail out of the canyons. And tell Hadu that Redcrag will not hunt on his plains without asking.",
        ],
        accepted:
          "The south trail drops out of the canyons onto the plains. Drumstone is in the middle.",
        summary:
          "The long-neck herds fled south when the rift opened, and the beast followed them. Find Herd-keeper Hadu at Drumstone camp in the Longneck Plains, south of Redcrag.",
        reminder: "Go south out of the canyons. Drumstone sits between the herd trails.",
        complete: [
          "Varga sent you, and with manners? The world really is ending.",
          "Yes, the herds came down a moon ago, frightened and thin. And yes, the beast follows them.",
          "It hasn't taken a single calf. It walks behind the herd like a lost one.",
        ],
      },
      fr: {
        title: "Où sont allés les géants",
        offer: [
          "Quand la faille s'est ouverte, les long-cous ont quitté les pâturages des canyons pour descendre au sud, dans les plaines. La bête les a suivis.",
          "Les gardiens de Drumstone suivent ces troupeaux de la naissance aux ossements. Si quelqu'un sait où est la bête, c'est Hadu.",
          "Prends le sentier sud qui sort des canyons. Et dis à Hadu que Redcrag ne chassera pas sur ses plaines sans demander.",
        ],
        accepted: "Le sentier sud descend des canyons vers les plaines. Drumstone est au milieu.",
        summary:
          "Les troupeaux de long-cous ont fui vers le sud à l'ouverture de la faille, et la bête les a suivis. Trouve Hadu, gardien des troupeaux, au camp de Drumstone dans les Longneck Plains, au sud de Redcrag.",
        reminder: "Descends des canyons vers le sud. Drumstone est entre les pistes des troupeaux.",
        complete: [
          "C'est Varga qui t'envoie, et avec des manières ? Le monde court vraiment à sa fin.",
          "Oui, les troupeaux sont arrivés il y a une lune, effrayés et maigres. Et oui, la bête les suit.",
          "Elle n'a pas pris un seul petit. Elle marche derrière le troupeau, comme un égaré.",
        ],
      },
    },
  },
  {
    id: "night-raiders",
    giverId: "hadu",
    turnInId: "hadu",
    requires: ["where-the-giants-went"],
    level: 16,
    objectives: [
      { kind: "defeat", speciesId: "ornitholestes", mapId: "longneck-plains", count: 5 },
    ],
    reward: { xp: 760, money: 0, items: { "fern-salve": 4 } },
    text: {
      en: {
        title: "Night Raiders",
        offer: [
          "The beast isn't my worry. The small ones are.",
          "Ornitholestes packs follow the herd and dart between their legs at night. The giants panic, and a panicked Camarasaurus tramples its own calves.",
          "Thin those packs out. Five of them should teach the rest to keep their distance.",
        ],
        accepted:
          "They hide in the bracken along the herd trails. You'll hear them before you see them.",
        summary:
          "Ornitholestes packs are panicking the long-neck herds at night. Beat five of them in the Longneck Plains, then return to Hadu at Drumstone.",
        reminder: "Five Ornitholestes. Look in the bracken by the herd trails.",
        complete: [
          "Quiet nights at last. Listen: the ground is humming again. That's the sound of a calm herd.",
        ],
      },
      fr: {
        title: "Pillards nocturnes",
        offer: [
          "La bête ne m'inquiète pas. Les petits, si.",
          "Des meutes d'Ornitholestes suivent le troupeau et se faufilent entre les pattes la nuit. Les géants paniquent, et un Camarasaurus paniqué piétine ses propres petits.",
          "Éclaircis ces meutes. Cinq devraient suffire à apprendre aux autres à garder leurs distances.",
        ],
        accepted:
          "Ils se cachent dans les fougères aigles le long des pistes. Tu les entendras avant de les voir.",
        summary:
          "Des meutes d'Ornitholestes affolent les troupeaux de long-cous la nuit. Bats-en cinq dans les Longneck Plains, puis retourne voir Hadu à Drumstone.",
        reminder: "Cinq Ornitholestes. Cherche dans les fougères le long des pistes.",
        complete: [
          "Enfin des nuits calmes. Écoute : le sol vibre de nouveau. C'est le bruit d'un troupeau tranquille.",
        ],
      },
    },
  },
  {
    id: "counting-heads",
    giverId: "hadu",
    turnInId: "hadu",
    requires: ["night-raiders"],
    level: 17,
    objectives: [
      { kind: "visit", mapId: "longneck-plains", area: "Bonewater Ford", count: 1 },
      { kind: "visit", mapId: "longneck-plains", area: "Cycad Grove", count: 1 },
    ],
    reward: { xp: 860, money: 250, items: {} },
    text: {
      en: {
        title: "Counting Heads",
        offer: [
          "Every season we count the herd, knot by knot. This season the knots don't match.",
          "Stragglers gather in two places: Bonewater Ford, west of the camp, and the Cycad Grove in the south-east.",
          "Go to both and count what you see. I'll tie the knots when you come back.",
        ],
        accepted:
          "West to the ford, south-east to the grove. Follow the tracks; the herd made the trails.",
        summary:
          "Hadu is counting the herd. Visit Bonewater Ford and the Cycad Grove in the Longneck Plains, where stragglers gather, then report back to Hadu.",
        reminder: "Bonewater Ford is west of the camp. The Cycad Grove is south-east.",
        complete: [
          "Calves at the ford, mothers in the grove... and no old bull. The oldest of them all, the one who leads the herd home.",
          "You say there were three-toed tracks by the grove, heading east? Towards the heights?",
          "Then the beast isn't following the herd. It's following him.",
        ],
      },
      fr: {
        title: "Compter les têtes",
        offer: [
          "Chaque saison, on compte le troupeau, nœud après nœud. Cette saison, les nœuds ne tombent pas juste.",
          "Les traînards se rassemblent à deux endroits : le Bonewater Ford, à l'ouest du camp, et le Cycad Grove au sud-est.",
          "Va aux deux et compte ce que tu vois. Je ferai les nœuds à ton retour.",
        ],
        accepted:
          "À l'ouest vers le gué, au sud-est vers le bosquet. Suis les traces : c'est le troupeau qui a tracé les pistes.",
        summary:
          "Hadu compte le troupeau. Rends-toi au Bonewater Ford et au Cycad Grove, dans les Longneck Plains, où se rassemblent les traînards, puis retourne voir Hadu.",
        reminder: "Le Bonewater Ford est à l'ouest du camp. Le Cycad Grove est au sud-est.",
        complete: [
          "Des petits au gué, des mères au bosquet... et pas de vieux mâle. Le plus vieux de tous, celui qui ramène le troupeau.",
          "Tu dis qu'il y avait des traces à trois doigts près du bosquet, vers l'est ? Vers les hauteurs ?",
          "Alors la bête ne suit pas le troupeau. Elle le suit, lui.",
        ],
      },
    },
  },
  {
    id: "the-long-tracks",
    giverId: "hadu",
    turnInId: "ilka",
    requires: ["counting-heads"],
    level: 19,
    objectives: [],
    reward: { xp: 1000, money: 350, items: {} },
    text: {
      en: {
        title: "The Long Tracks",
        offer: [
          "The old bull has walked the same paths for sixty summers. When he's lost, he climbs, to see the land from above.",
          "East of here, the pines rise to Greypine Heights. Ilka keeps watch there; nothing crosses the passes without her seeing it.",
          "Find her. If the old bull and the beast went up there, she knows.",
        ],
        accepted: "The east trail leaves the plains and climbs into the pines.",
        summary:
          "The herd's old bull is missing, and the beast's tracks lead east. Find Ilka the Watcher at Coldspring camp in Greypine Heights, east of the Longneck Plains.",
        reminder:
          "Follow the east trail into the pines. Coldspring is in a clearing just past the edge of the forest.",
        complete: [
          "Hadu's old bull? Yes. He came up the stream four days ago and stood at the edge of the clearing, looking west, for a whole night.",
          "And three nights ago something else came up. Something that made every Guanlong on the mountain go silent.",
        ],
      },
      fr: {
        title: "Les longues traces",
        offer: [
          "Le vieux mâle parcourt les mêmes chemins depuis soixante étés. Quand il est perdu, il grimpe, pour voir le pays d'en haut.",
          "À l'est, les pins montent jusqu'aux Greypine Heights. Ilka y monte la garde : rien ne franchit les cols sans qu'elle le voie.",
          "Trouve-la. Si le vieux mâle et la bête sont montés là-haut, elle le sait.",
        ],
        accepted: "Le sentier est quitte les plaines et grimpe dans les pins.",
        summary:
          "Le vieux mâle du troupeau a disparu, et les traces de la bête mènent à l'est. Trouve Ilka la guetteuse au camp de Coldspring, dans les Greypine Heights, à l'est des Longneck Plains.",
        reminder:
          "Suis le sentier est dans les pins. Coldspring est dans une clairière, juste après l'orée de la forêt.",
        complete: [
          "Le vieux mâle de Hadu ? Oui. Il est monté par le ruisseau il y a quatre jours et s'est tenu au bord de la clairière, à regarder vers l'ouest, toute une nuit.",
          "Et il y a trois nuits, autre chose est monté. Quelque chose qui a fait taire tous les Guanlong de la montagne.",
        ],
      },
    },
  },
  {
    id: "signal-fire",
    giverId: "ilka",
    turnInId: "ilka",
    requires: ["the-long-tracks"],
    level: 20,
    objectives: [{ kind: "visit", mapId: "greypine-heights", area: "Signal Ridge", count: 1 }],
    reward: { xp: 1100, money: 0, items: { "clear-amber": 2 } },
    text: {
      en: {
        title: "Signal Fire",
        offer: [
          "From the camp I only see the pines. From Signal Ridge I see everything.",
          "Climb up to the signal fire, past the stream, and look west and south. Remember everything that moves.",
          "My knees aren't what they were. Yours are.",
        ],
        accepted:
          "The ridge trail leaves by the east gate, crosses the stream and climbs the granite.",
        summary:
          "Ilka wants to know what can be seen from the heights. Climb to Signal Ridge in Greypine Heights, then return to her at Coldspring.",
        reminder: "Signal Ridge is up the granite in the north-east. Take the east gate.",
        complete: [
          "Two shapes on the plain at dusk, walking west side by side, one tall and one heavy. Not fighting.",
          "West, back towards the red cliffs. The beast isn't hunting the old bull. They're both trying to go home.",
          "And the smoke over Redcrag is thicker than it was last moon. Their home may not be there for long.",
        ],
      },
      fr: {
        title: "Feu de signal",
        offer: [
          "Depuis le camp, je ne vois que les pins. Depuis Signal Ridge, je vois tout.",
          "Monte jusqu'au feu de signal, après le ruisseau, et regarde à l'ouest et au sud. Retiens tout ce qui bouge.",
          "Mes genoux ne sont plus ce qu'ils étaient. Les tiens, si.",
        ],
        accepted:
          "Le sentier de la crête part par la porte est, traverse le ruisseau et grimpe sur le granite.",
        summary:
          "Ilka veut savoir ce qu'on voit depuis les hauteurs. Monte à Signal Ridge, dans les Greypine Heights, puis retourne la voir à Coldspring.",
        reminder: "Signal Ridge est en haut du granite, au nord-est. Prends la porte est.",
        complete: [
          "Deux silhouettes sur la plaine au crépuscule, qui marchent vers l'ouest côte à côte, l'une haute, l'autre massive. Sans se battre.",
          "Vers l'ouest, vers les falaises rouges. La bête ne chasse pas le vieux mâle. Ils essaient tous les deux de rentrer chez eux.",
          "Et la fumée au-dessus de Redcrag est plus épaisse qu'à la dernière lune. Leur maison n'en a peut-être plus pour longtemps.",
        ],
      },
    },
  },
  {
    id: "crested-raiders",
    giverId: "ilka",
    turnInId: "ilka",
    requires: ["signal-fire"],
    level: 21,
    objectives: [{ kind: "defeat", speciesId: "guanlong", mapId: "greypine-heights", count: 4 }],
    reward: { xp: 1200, money: 300, items: {} },
    text: {
      en: {
        title: "Crested Raiders",
        offer: [
          "The beast is gone, and now the Guanlong have found their voices again. Too loud, if you ask me.",
          "They came down from the peaks while it was here, and they've learned that Coldspring's meat store is easier than hunting.",
          "Beat four of them. Bright crests or not, they need to go back up the mountain.",
        ],
        accepted: "They work in pairs at the edge of the pines. Mind the one you can't see.",
        summary:
          "Guanlong have come down from the peaks and are raiding Coldspring's stores. Beat four of them in Greypine Heights, then return to Ilka.",
        reminder: "Four Guanlong. They hunt the forest edges in pairs.",
        complete: [
          "There, the crests are heading back up the slope. Good.",
          "Everything on this mountain moved because of that rift: the beast, the bull, now the Guanlong. Every creature I paint is fleeing something.",
        ],
      },
      fr: {
        title: "Pillards à crête",
        offer: [
          "La bête est partie, et voilà que les Guanlong ont retrouvé leur voix. Trop fort, si tu veux mon avis.",
          "Ils sont descendus des sommets pendant qu'elle était là, et ils ont compris que la réserve de viande de Coldspring était plus facile que la chasse.",
          "Bats-en quatre. Crêtes colorées ou pas, ils doivent remonter dans la montagne.",
        ],
        accepted:
          "Ils chassent en couple à l'orée des pins. Méfie-toi de celui que tu ne vois pas.",
        summary:
          "Des Guanlong sont descendus des sommets et pillent les réserves de Coldspring. Bats-en quatre dans les Greypine Heights, puis retourne voir Ilka.",
        reminder: "Quatre Guanlong. Ils chassent en couple à l'orée des forêts.",
        complete: [
          "Voilà, les crêtes remontent la pente. Bien.",
          "Tout a bougé sur cette montagne à cause de la faille : la bête, le vieux mâle, maintenant les Guanlong. Chaque créature que je peins fuit quelque chose.",
        ],
      },
    },
  },
  {
    id: "painted-wings",
    giverId: "ilka",
    turnInId: "ilka",
    requires: ["crested-raiders"],
    level: 22,
    objectives: [{ kind: "catch", speciesId: "anchiornis", mapId: "greypine-heights", count: 1 }],
    reward: { xp: 1350, money: 400, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Painted Wings",
        offer: [
          "You've seen my walls. Every creature that passes through the heights, painted in its true colours, so the tribes remember.",
          "One is missing: the Anchiornis. It never stays still long enough. Black wings, white stripes, a red crest... I've never got them right.",
          "Tame one and bring it to me. I'll paint it while it sits on your shoulder.",
        ],
        accepted:
          "They glide between the pines. Be gentle: they're lighter than a handful of feathers.",
        summary:
          "Ilka wants to paint an Anchiornis in its true colours. Tame one in Greypine Heights and bring it to her at Coldspring.",
        reminder: "Tame an Anchiornis among the pines and let it sit still for me.",
        complete: [
          "Hold still, little one... Grey body, black wings striped white, and that crest, red as embers.",
          "There. Now, whatever the rift does to this land, the tribes will know what lived here.",
          "Varga will need to hear what you've seen up here, one day. The beast and the old bull are heading home, and home is burning.",
        ],
      },
      fr: {
        title: "Ailes peintes",
        offer: [
          "Tu as vu mes murs. Chaque créature qui traverse les hauteurs, peinte dans ses vraies couleurs, pour que les tribus se souviennent.",
          "Il en manque une : l'Anchiornis. Il ne reste jamais en place assez longtemps. Ailes noires, rayures blanches, crête rouge... Je ne les ai jamais réussies.",
          "Apprivoise-en un et amène-le-moi. Je le peindrai pendant qu'il se tient sur ton épaule.",
        ],
        accepted:
          "Ils planent entre les pins. Sois doux : ils pèsent moins qu'une poignée de plumes.",
        summary:
          "Ilka veut peindre un Anchiornis dans ses vraies couleurs. Apprivoises-en un dans les Greypine Heights et amène-le-lui à Coldspring.",
        reminder: "Apprivoise un Anchiornis parmi les pins, et qu'il se tienne tranquille.",
        complete: [
          "Ne bouge pas, petit... Corps gris, ailes noires rayées de blanc, et cette crête, rouge comme la braise.",
          "Voilà. Quoi que la faille fasse à ce pays, les tribus sauront ce qui vivait ici.",
          "Un jour, Varga devra entendre ce que tu as vu d'ici. La bête et le vieux mâle rentrent chez eux, et chez eux, ça brûle.",
        ],
      },
    },
  },
  {
    id: "home-is-burning",
    giverId: "ilka",
    turnInId: "varga",
    requires: ["painted-wings"],
    level: 23,
    objectives: [],
    reward: { xp: 1450, money: 300, items: {} },
    text: {
      en: {
        title: "Home Is Burning",
        offer: [
          "My walls are full, and my paints are dry. There's only one thing left to do with what we've seen.",
          "The beast and the old bull are walking into the red cliffs, and Varga's hunters will be waiting there with spears.",
          "Go back to Redcrag and tell Varga everything: the bull, the beast, the smoke. She might listen to someone who has walked the whole way.",
        ],
        accepted:
          "Down the west trail, across the plains, then north into the canyons. Don't stop to admire the view.",
        summary:
          "The beast and the herd's old bull are heading back to the burning cliffs. Return to Chieftain Varga at Redcrag, in the Redcrag Badlands, and tell her what you have seen.",
        reminder: "Varga is at Redcrag, north of the plains. Go, before her hunters do.",
        complete: [
          "You again. And you've walked a long way, by the dust on you.",
          "The old bull from Drumstone, and the beast beside him, walking home through our canyons... My scouts saw them last night, heading for the rift.",
          "My hunters have sharpened spears for three days. They go up to the rift at dawn. So sit, and tell me why I shouldn't let them.",
        ],
      },
      fr: {
        title: "La maison brûle",
        offer: [
          "Mes murs sont pleins et mes couleurs sont sèches. Il ne reste qu'une chose à faire de ce qu'on a vu.",
          "La bête et le vieux mâle marchent vers les falaises rouges, et les chasseurs de Varga les y attendront avec leurs lances.",
          "Retourne à Redcrag et raconte tout à Varga : le vieux mâle, la bête, la fumée. Elle écoutera peut-être quelqu'un qui a fait tout le chemin.",
        ],
        accepted:
          "Descends par le sentier ouest, traverse les plaines, puis remonte au nord dans les canyons. Ne t'arrête pas pour admirer la vue.",
        summary:
          "La bête et le vieux mâle du troupeau retournent vers les falaises en feu. Retourne voir la cheffe Varga à Redcrag, dans les Redcrag Badlands, et raconte-lui ce que tu as vu.",
        reminder: "Varga est à Redcrag, au nord des plaines. Vas-y avant ses chasseurs.",
        complete: [
          "Encore toi. Et tu as fait du chemin, vu la poussière sur toi.",
          "Le vieux mâle de Drumstone, et la bête à côté de lui, qui rentrent chez eux par nos canyons... Mes éclaireurs les ont vus cette nuit, en route vers la faille.",
          "Mes chasseurs aiguisent leurs lances depuis trois jours. Ils montent à la faille à l'aube. Alors assieds-toi, et dis-moi pourquoi je devrais les en empêcher.",
        ],
      },
    },
  },
  {
    id: "before-the-spears",
    giverId: "varga",
    turnInId: "varga",
    requires: ["home-is-burning"],
    level: 25,
    objectives: [{ kind: "setBattle", setBattleId: "rift-allosaurus", count: 1 }],
    reward: { xp: 2200, money: 600, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "Before the Spears",
        offer: [
          "You followed that beast from the fen to the heights. You know it better than any of my hunters.",
          "So here is my offer. Go up to the rift tonight, before the spears, and face it. If it walks away, or walks with you, nobody dies at dawn.",
          "If it puts you on the ground, my hunters do it our way. Don't make me give that order.",
        ],
        accepted:
          "Sleep in the lodge first; your team will need its strength. Then take the north-east trail into the ash. It won't run from you, so don't run from it.",
        summary:
          "Chieftain Varga's hunters will kill the beast at dawn. Face it first at the Smoking Rift in the Redcrag Badlands, beat it or tame it, then return to Varga.",
        reminder:
          "The beast waits at the rift, where the trail turns to ash. Get there before dawn.",
        complete: [
          "My hunters watched from the ridge. They say you stood your ground, and so did it, until it couldn't.",
          "Then it limped into the smoke, and the old bull walked in after it. Into the smoke! Nobody goes in there.",
          "Unless there's a way through. Hadu's bull has walked these lands for sixty summers. If he went in, he knows where it comes out.",
          "I've told my hunters to put their spears away. There's nothing left up there to hunt.",
        ],
        completeIfTamed: [
          "My hunters say you went up alone and came down with the beast at your heels, like a dog behind a hunter. I've never seen anything like it.",
          "The old bull didn't wait for you. At first light he walked into the smoke, alone, and he hasn't come out.",
          "A bull that old doesn't walk into fire to die. There must be a way through, and he knows where it comes out.",
          "Keep your beast close. Whatever woke the earth up there is still awake.",
        ],
      },
      fr: {
        title: "Avant les lances",
        offer: [
          "Tu as suivi cette bête du marais jusqu'aux hauteurs. Tu la connais mieux qu'aucun de mes chasseurs.",
          "Alors voici mon offre. Monte à la faille cette nuit, avant les lances, et affronte-la. Si elle s'en va, ou si elle te suit, personne ne meurt à l'aube.",
          "Si elle te met à terre, mes chasseurs feront à leur manière. Ne m'oblige pas à donner cet ordre.",
        ],
        accepted:
          "Dors d'abord à la loge : ton équipe aura besoin de ses forces. Puis prends le sentier nord-est jusqu'à la cendre. Elle ne fuira pas devant toi, alors ne fuis pas devant elle.",
        summary:
          "Les chasseurs de la cheffe Varga tueront la bête à l'aube. Affronte-la avant eux à la Smoking Rift, dans les Redcrag Badlands, bats-la ou apprivoise-la, puis retourne voir Varga.",
        reminder:
          "La bête attend à la faille, là où le sentier devient cendre. Arrive avant l'aube.",
        complete: [
          "Mes chasseurs regardaient depuis la crête. Ils disent que tu as tenu bon, et elle aussi, jusqu'à ce qu'elle ne puisse plus.",
          "Puis elle est entrée dans la fumée en boitant, et le vieux mâle l'a suivie. Dans la fumée ! Personne ne va là-dedans.",
          "Sauf s'il y a un passage. Le vieux mâle de Hadu parcourt ces terres depuis soixante étés. S'il est entré, il sait par où on ressort.",
          "J'ai dit à mes chasseurs de ranger leurs lances. Il n'y a plus rien à chasser là-haut.",
        ],
        completeIfTamed: [
          "Mes chasseurs disent que personne ne t'accompagnait là-haut, et qu'au retour la bête marchait sur tes talons, comme un chien derrière un chasseur. Je n'ai jamais rien vu de pareil.",
          "Le vieux mâle ne t'a pas attendu. Aux premières lueurs, il est entré dans la fumée, seul, et il n'en est pas ressorti.",
          "Un mâle aussi vieux n'entre pas dans le feu pour mourir. Il y a forcément un passage, et il sait par où on ressort.",
          "Garde ta bête près de toi. Ce qui a réveillé la terre là-haut est toujours éveillé.",
        ],
      },
    },
  },
  {
    id: "the-long-necks-road",
    giverId: "varga",
    turnInId: "ysa",
    requires: ["before-the-spears"],
    level: 25,
    objectives: [],
    reward: { xp: 1600, money: 500, items: { "clear-amber": 3 } },
    text: {
      en: {
        title: "The Long-Necks' Road",
        offer: [
          "Your elder at Fernhollow, Ysa. She painted the long-necks on your cave wall, didn't she? Every tribe has heard of those paintings.",
          "Ask her what the old songs say about the giants and the smoke. If the old bull knew a way through, maybe our grandmothers did too.",
          "Go home, hunter. You've earned the walk.",
        ],
        accepted:
          "West through the fen, then south into the jungle. Your elder will be by her river.",
        summary:
          "The old bull walked into the rift's smoke as if he knew a way through. Go home to Verdant Hollow and ask Elder Ysa what the old songs say.",
        reminder: "Ysa is in Verdant Hollow, at the river ford, where all of this started.",
        complete: [
          "You've come back taller. Sit with me, here, where we found the first tracks.",
          "The painting in our cave shows giants walking out of the fire. My grandmother sang that they came from beyond the red cliffs, by a road through the smoke, from a land where the world is older and the beasts are stranger.",
          "I thought it was a song for children. But the ground never lies, little one. If the old bull walked that road, it is still there.",
          "Rest now. When the smoke thins, the road will be waiting, and so will whatever lives at the end of it.",
        ],
      },
      fr: {
        title: "La route des long-cous",
        offer: [
          "Ton ancienne, à Fernhollow, Ysa. C'est elle qui a peint les long-cous sur le mur de votre grotte, non ? Toutes les tribus ont entendu parler de ces peintures.",
          "Demande-lui ce que disent les vieux chants sur les géants et la fumée. Si le vieux mâle connaissait un passage, nos grand-mères le connaissaient peut-être aussi.",
          "Rentre chez toi. Tu as bien mérité la route.",
        ],
        accepted:
          "À l'ouest à travers le marais, puis au sud dans la jungle. Ton ancienne sera près de sa rivière.",
        summary:
          "Le vieux mâle est entré dans la fumée de la faille comme s'il connaissait un passage. Rentre à Verdant Hollow et demande à l'ancienne Ysa ce que disent les vieux chants.",
        reminder: "Ysa est à Verdant Hollow, au gué de la rivière, là où tout a commencé.",
        complete: [
          "Tu as grandi, ça se voit. Assieds-toi avec moi, ici, là où on a trouvé les premières traces.",
          "La peinture de notre grotte montre des géants qui sortent du feu. Ma grand-mère chantait qu'ils venaient d'au-delà des falaises rouges, par une route à travers la fumée, d'un pays où le monde est plus vieux et les bêtes plus étranges.",
          "Je croyais que c'était une chanson pour les enfants. Mais le sol ne ment jamais, petit. Si le vieux mâle a pris cette route, elle existe encore.",
          "Repose-toi. Quand la fumée se dissipera, la route t'attendra, et ce qui vit au bout aussi.",
        ],
      },
    },
  },
];

export interface QuestChain {
  readonly id: string;
  /** Story chains carry a region's main thread; side chains are optional detours. */
  readonly kind: "story" | "side";
  readonly quests: readonly QuestContent[];
}

export const QUEST_CHAINS: readonly QuestChain[] = [
  { id: "red-cliffs", kind: "story", quests: RED_CLIFFS },
  { id: "stillwater-lagoon", kind: "story", quests: STILLWATER_QUESTS },
  { id: "tidewalk-isle", kind: "story", quests: TIDEWALK_QUESTS },
  { id: "side", kind: "side", quests: SIDE_QUESTS },
  { id: "lastwater-basin", kind: "story", quests: LASTWATER_QUESTS },
  { id: "ashmere-woods", kind: "story", quests: ASHMERE_QUESTS },
  { id: "emberstrand", kind: "story", quests: EMBERSTRAND_QUESTS },
  { id: "smoke-road", kind: "story", quests: SMOKE_ROAD_QUESTS },
  { id: "tethys-shallows", kind: "side", quests: TETHYS_QUESTS },
  { id: "redbed-flats", kind: "side", quests: REDBED_QUESTS },
  { id: "marys-pipe", kind: "side", quests: PIPE_QUESTS },
  { id: "trade", kind: "side", quests: TRADE_QUESTS },
  { id: "monsoon-fens", kind: "side", quests: MONSOON_QUESTS },
  { id: "panthalassa-reach", kind: "side", quests: PANTHALASSA_QUESTS },
  { id: "fernwall-highlands", kind: "side", quests: FERNWALL_QUESTS },
  { id: "verdant-hollow", kind: "side", quests: HOLLOW_QUESTS },
  { id: "kept-in-stone", kind: "side", quests: STONE_QUESTS },
  { id: "cinder-gate", kind: "side", quests: CINDER_GATE_QUESTS },
  { id: "dry-heart", kind: "side", quests: DRY_HEART_QUESTS },
  { id: "shellmound", kind: "side", quests: SHELLMOUND_QUESTS },
  { id: "coldspring", kind: "side", quests: COLDSPRING_QUESTS },
  { id: "sandwell", kind: "side", quests: SANDWELL_QUESTS },
  { id: "redcrag-badlands", kind: "side", quests: REDCRAG_QUESTS },
  { id: "driftwall", kind: "side", quests: DRIFTWALL_QUESTS },
  { id: "second-line", kind: "story", quests: SECOND_LINE_QUESTS },
  { id: "chalk-coast", kind: "side", quests: CHALK_COAST_QUESTS },
  { id: "wealdwood", kind: "side", quests: WEALDWOOD_QUESTS },
  { id: "longnight-forest", kind: "side", quests: LONGNIGHT_QUESTS },
  { id: "hornfield", kind: "side", quests: HORNFIELD_QUESTS },
  { id: "flaming-cliffs", kind: "side", quests: FLAMING_CLIFFS_QUESTS },
  { id: "greatriver", kind: "side", quests: GREATRIVER_QUESTS },
  { id: "titan-plains", kind: "side", quests: TITAN_PLAINS_QUESTS },
  { id: "masters", kind: "side", quests: MASTERS_QUESTS },
  { id: "grey-band", kind: "story", quests: GREY_BAND_QUESTS },
  { id: "coalwater", kind: "side", quests: COALWATER_QUESTS },
  { id: "longgrass", kind: "side", quests: LONGGRASS_QUESTS },
  { id: "mammoth-steppe", kind: "side", quests: STEPPE_QUESTS },
  { id: "first-hand", kind: "story", quests: FIRST_HAND_QUESTS },
  { id: "first-sea", kind: "side", quests: FIRST_SEA_QUESTS },
  { id: "old-red-shore", kind: "side", quests: OLD_RED_SHORE_QUESTS },
  { id: "scale-forest", kind: "side", quests: SCALE_FOREST_QUESTS },
];

/** Every quest, each chain in story order; a quest only ever requires quests listed before it. */
export const QUESTS: readonly QuestContent[] = QUEST_CHAINS.flatMap((chain) => chain.quests);

const byId: ReadonlyMap<string, QuestContent> = new Map(QUESTS.map((quest) => [quest.id, quest]));

export const findQuest = (id: string): QuestContent | undefined => byId.get(id);
