import type { QuestContent } from "./questContent";

/**
 * Duneholm's errands: a traders' tale of a beaked gold guardian traced to the frill-faces' skulls,
 * and the rest of a beast a digger's grandfather knew only by its arms.
 */
export const FLAMING_CLIFFS_QUESTS: readonly QuestContent[] = [
  {
    id: "a-beak-and-four-legs",
    giverId: "ilo",
    turnInId: "ilo",
    requires: ["into-the-red-sands"],
    level: 73,
    objectives: [{ kind: "catch", speciesId: "protoceratops", mapId: "flaming-cliffs", count: 1 }],
    reward: { xp: 9000, money: 2000, items: { "eggshell-grit": 2 } },
    text: {
      en: {
        title: "A Beak and Four Legs",
        offer: [
          "Traders who cross the sands tell a story about a beast with a hooked beak, four legs and a frill like wings, that guards the gold in the cliffs. They say they've seen its skulls in the sand.",
          "I think they saw the frill-faces' skulls. There are hundreds sticking out of the dunes. Catch me a frill-face and we'll see if it guards any gold.",
        ],
        accepted: "They're everywhere in the scrub. Look for a beak and a frill.",
        summary:
          "Ilo thinks the traders' tale of a beaked, four-legged gold guardian comes from Protoceratops skulls in the sand. Tame a Protoceratops in the Flaming Cliffs and bring it to Ilo.",
        reminder: "A frill-face, with a beak. From the scrub.",
        complete: [
          "A hooked beak, four legs, and a frill that sticks out like wings, if you squint. It's the traders' beast! Only it's the size of a sheep.",
          "It doesn't guard any gold, though. It just wants to eat the scrub. I'll tell the next trader. They won't believe me. Stories are better than sheep.",
        ],
      },
      fr: {
        title: "Un bec et quatre pattes",
        offer: [
          "Les marchands qui traversent les sables racontent l'histoire d'une bête au bec crochu, à quatre pattes, avec une collerette comme des ailes, qui garde l'or des falaises. Ils disent avoir vu ses crânes dans le sable.",
          "Moi je crois qu'ils ont vu des crânes de faces-à-collerette. Il y en a des centaines qui dépassent des dunes. Attrape-moi une face-à-collerette et on verra si elle garde de l'or.",
        ],
        accepted: "Il y en a partout dans les broussailles. Cherche un bec et une collerette.",
        summary:
          "Ilo pense que la légende des marchands, une bête à bec et à quatre pattes qui garde de l'or, vient des crânes de Protoceratops dans le sable. Apprivoise un Protoceratops dans les Flaming Cliffs et rapporte-le à Ilo.",
        reminder: "Une face-à-collerette, avec un bec. Des broussailles.",
        complete: [
          "Un bec crochu, quatre pattes, et une collerette qui dépasse comme des ailes, si on plisse les yeux. C'est la bête des marchands ! Sauf qu'elle a la taille d'un mouton.",
          "Elle ne garde pas d'or, par contre. Elle veut juste manger les broussailles. Je le dirai au prochain marchand. Il ne me croira pas. Les histoires sont mieux que les moutons.",
        ],
      },
    },
  },
  {
    id: "only-the-arms",
    giverId: "zeki",
    turnInId: "zeki",
    requires: ["the-scythe-claws"],
    level: 75,
    objectives: [{ kind: "catch", speciesId: "deinocheirus", mapId: "flaming-cliffs", count: 1 }],
    reward: { xp: 9400, money: 2100, items: { "stonewood-lure": 2 } },
    text: {
      en: {
        title: "Only the Arms",
        offer: [
          "All right, Nuri's told everyone. My grandfather's sea turtle eats leaves. I'll live with it.",
          "But he found something else, the year before he died: a pair of arms, nothing more, each longer than a man, with hooked claws. He spent his last winter drawing the monster they came from. Something at the oasis has arms like that, and it isn't the clawed one. Tame it for me. I want to see the whole beast, for him.",
        ],
        accepted: "Down at the oasis. They stand in the water, looking like a dune with arms.",
        summary:
          "Zeki's grandfather only ever found a Deinocheirus's arms. Tame a Deinocheirus at the Oasis and bring it to Zeki.",
        reminder: "One of the hump-backed beasts, from the oasis.",
        complete: [
          "So that's the rest of it. A hump like a sail, a bill like a duck's for sieving the water, feet like flat plates for walking on mud. Nothing like what grandfather drew.",
          "And listen: it rattles when it moves. Stones, in its belly, hundreds of them, to grind up what it eats.",
          "He drew a monster all winter. I'll scratch the real one on his stone.",
        ],
      },
      fr: {
        title: "Rien que les bras",
        offer: [
          "Bon, Nuri l'a dit à tout le monde. La tortue de mer de mon grand-père mange des feuilles. Je m'en remettrai.",
          "Mais il a trouvé autre chose, l'année avant sa mort : une paire de bras, rien de plus, chacun plus long qu'un homme, aux griffes crochues. Il a passé son dernier hiver à dessiner le monstre d'où ils venaient. Il y a à l'oasis une bête aux bras comme ça, et ce n'est pas le griffu. Apprivoise-la pour moi. Je veux voir la bête entière, pour lui.",
        ],
        accepted: "En bas, à l'oasis. Elles se tiennent dans l'eau, comme une dune avec des bras.",
        summary:
          "Le grand-père de Zeki n'a jamais trouvé que les bras d'un Deinocheirus. Apprivoise un Deinocheirus à l'oasis (The Oasis) et rapporte-le à Zeki.",
        reminder: "Une des bêtes à bosse, de l'oasis.",
        complete: [
          "Alors voilà le reste. Une bosse comme une voile, un bec de canard pour filtrer l'eau, des pieds comme des plateaux pour marcher dans la boue. Rien à voir avec ce que dessinait grand-père.",
          "Et écoute : ça cliquette quand il bouge. Des pierres, dans son ventre, des centaines, pour broyer ce qu'il mange.",
          "Il a dessiné un monstre tout l'hiver. Je graverai le vrai sur sa pierre.",
        ],
      },
    },
  },
];
