import type { QuestContent } from "./questContent";

/**
 * A side road in Greypine Heights: Brann, who climbs Coldspring's pines for their sap, meets a
 * creature with wings of skin held out on a rod of bone, which only ever flies down.
 */
export const COLDSPRING_QUESTS: readonly QuestContent[] = [
  {
    id: "skin-wings",
    giverId: "brann",
    turnInId: "brann",
    requires: ["signal-fire"],
    level: 21,
    objectives: [{ kind: "catch", speciesId: "yi", mapId: "greypine-heights", count: 1 }],
    reward: { xp: 1200, money: 300, items: { "clear-amber": 1 } },
    text: {
      en: {
        title: "Skin Wings",
        offer: [
          "I was up a pine tapping sap yesterday, as high as the trunk would hold me, and something jumped off the next tree and sailed past my face.",
          "It wasn't feathered, like the wings Ilka paints. It went over me against the sun, and the light came through it like through a stretched hide.",
          "Ilka says she's never painted anything like it. Tame one and bring it here, and we'll both have a look.",
        ],
        accepted: "They live high in the pines. They're rare, and quiet. Keep looking up.",
        summary:
          "Something sailed past Brann at the top of a pine on wings the light shone through, like a stretched hide. Tame a Yi in Greypine Heights and bring it to Brann at Coldspring.",
        reminder: "Light came through its wings. Keep looking up.",
        complete: [
          "Hold it still. Look, its fingers are long and hooked, like a climber's, and it has fuzz like a chick all over. But the wing isn't feathers at all. It's skin, stretched between its arm and its body.",
          "And here: a long rod of bone growing out of its wrist, holding the skin out, like the pole that holds up a hide shelter.",
          "No other creature I know has a bone like that. Ilka's going to want to paint it with the light behind it.",
        ],
      },
      fr: {
        title: "Des ailes de peau",
        offer: [
          "Hier j'étais en haut d'un pin à recueillir la sève, aussi haut que le tronc pouvait me porter, et quelque chose a sauté de l'arbre d'à côté et m'est passé devant le nez en planant.",
          "Ce n'étaient pas des plumes, comme les ailes que peint Ilka. Il est passé au-dessus de moi contre le soleil, et la lumière le traversait comme une peau tendue.",
          "Ilka dit qu'elle n'a jamais rien peint de pareil. Apprivoise-en un et ramène-le ici, on regardera ça tous les deux.",
        ],
        accepted:
          "Ils vivent haut dans les pins. Ils sont rares, et silencieux. Regarde vers le haut.",
        summary:
          "Quelque chose est passé devant Brann en haut d'un pin, sur des ailes que la lumière traversait comme une peau tendue. Apprivoise un Yi dans les Greypine Heights et amène-le à Brann, à Coldspring.",
        reminder: "La lumière traversait ses ailes. Regarde vers le haut.",
        complete: [
          "Tiens-le tranquille. Regarde, ses doigts sont longs et crochus, comme ceux d'un grimpeur, et il a un duvet de poussin partout. Mais l'aile n'est pas faite de plumes. C'est de la peau, tendue entre son bras et son corps.",
          "Et là : une longue tige d'os qui lui sort du poignet et tient la peau ouverte, comme le mât qui tient un abri de peau.",
          "Je ne connais aucune autre créature avec un os pareil. Ilka va vouloir le peindre avec la lumière derrière.",
        ],
      },
    },
  },
  {
    id: "up-the-trunk-down-the-air",
    giverId: "brann",
    turnInId: "brann",
    requires: ["skin-wings"],
    level: 22,
    objectives: [{ kind: "visit", mapId: "greypine-heights", area: "Signal Ridge", count: 1 }],
    reward: { xp: 1300, money: 350, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "Up the Trunk, Down the Air",
        offer: [
          "Your skin-wing hasn't flown once since you tamed it. It climbs. Up the hut post, up my back, up the pine by the gate. But it never flaps.",
          "So how does a thing that can't flap get from tree to tree? Ilka says from Signal Ridge you can see the tops of the whole forest.",
          "Go up there at dusk and watch the pines below. Then come and tell me.",
        ],
        accepted:
          "Signal Ridge is up the granite in the north-east. Take the east gate, and watch the treetops.",
        summary:
          "Brann's Yi climbs everything and never flaps its wings. Go up to Signal Ridge in Greypine Heights at dusk, watch the pines below, then return to Brann at Coldspring.",
        reminder: "Signal Ridge, at dusk. Watch how they go from tree to tree.",
        complete: [
          "Down, then? Always down?",
          "Climb to the top of one trunk on those hooked fingers, jump, sail down to the foot of the next, and climb again. Up the trunk, down the air. Never up.",
          "That's near enough how I go through the pines myself, only with more falling. I'd call that a cousin.",
        ],
      },
      fr: {
        title: "Monter au tronc, descendre par l'air",
        offer: [
          "Ton aile-de-peau n'a pas volé une seule fois depuis que tu l'as apprivoisée. Elle grimpe. Au poteau de la hutte, sur mon dos, au pin près de la porte. Mais elle ne bat jamais des ailes.",
          "Alors comment une bête qui ne bat pas des ailes passe-t-elle d'un arbre à l'autre ? Ilka dit que depuis Signal Ridge, on voit la cime de toute la forêt.",
          "Monte là-haut au crépuscule et regarde les pins en dessous. Puis viens me raconter.",
        ],
        accepted:
          "Signal Ridge est en haut du granite, au nord-est. Prends la porte est, et regarde les cimes.",
        summary:
          "Le Yi de Brann grimpe partout et ne bat jamais des ailes. Monte au crépuscule à Signal Ridge, dans les Greypine Heights, regarde les pins en dessous, puis retourne voir Brann à Coldspring.",
        reminder: "Signal Ridge, au crépuscule. Regarde comment ils passent d'un arbre à l'autre.",
        complete: [
          "Vers le bas, alors ? Toujours vers le bas ?",
          "Grimper en haut d'un tronc avec ces doigts crochus, sauter, planer jusqu'au pied du suivant, et regrimper. Monter au tronc, descendre par l'air. Jamais vers le haut.",
          "C'est à peu près comme ça que je traverse les pins moi-même, en tombant un peu plus. J'appellerais ça un cousin.",
        ],
      },
    },
  },
];
