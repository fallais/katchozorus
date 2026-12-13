import type { QuestContent } from "./questContent";

/**
 * A side road off the Smoke Road while the herd waits for the rains: Stilthaven's reef-gatherers find
 * their shellfish beds cracked open, and learn that their stilt houses stand over the shell-crushers'
 * old grazing.
 */
export const TETHYS_QUESTS: readonly QuestContent[] = [
  {
    id: "the-cracked-beds",
    giverId: "pesa",
    turnInId: "pesa",
    requires: ["where-the-rains-go"],
    level: 48,
    objectives: [{ kind: "visit", mapId: "tethys-shallows", area: "Inner Beds", count: 1 }],
    reward: { xp: 3500, money: 700, items: {} },
    text: {
      en: {
        title: "The Cracked Beds",
        offer: [
          "You came along the beach from the fens? Then you walked right past our beds. In the shallows under the village, the shellfish grow so thick you can't see the bottom.",
          "Or they did. Something cracks them open faster than they grow back. Every morning the bottom is white with broken shells.",
          "Wade out to the inner beds and look. You have fresh eyes.",
        ],
        accepted: "Off the beach, south of the boardwalk. Mind your feet; broken shell cuts.",
        summary:
          "Something is cracking open the shellfish beds under Stilthaven faster than they grow back. Look at the Inner Beds, south of the boardwalk, then go back to Pesa.",
        reminder: "The inner beds, south of the boardwalk. Look at the broken shells.",
        complete: [
          "Not opened. Crushed. Ground flat, as if between two stones.",
          "And the marks on the bottom, broad and flat, like a dragged basket? There's only one thing in this sea with teeth like grinding stones.",
        ],
      },
      fr: {
        title: "Les bancs fendus",
        offer: [
          "Tu arrives des marais par la plage ? Alors tu as longé nos bancs sans les voir. Dans les hauts-fonds sous le village, les coquillages poussent si serrés qu'on ne voit plus le fond.",
          "Ou du moins, ils poussaient. Quelque chose les casse plus vite qu'ils ne repoussent. Chaque matin, le fond est blanc de coquilles brisées.",
          "Va à pied jusqu'aux bancs du dedans, et regarde. Tu as des yeux neufs.",
        ],
        accepted:
          "Depuis la plage, au sud du ponton. Attention où tu marches : les coquilles brisées coupent.",
        summary:
          "Quelque chose casse les bancs de coquillages sous Stilthaven plus vite qu'ils ne repoussent. Va voir les bancs du dedans, au sud du ponton, puis retourne voir Pesa.",
        reminder: "Les bancs du dedans, au sud du ponton. Regarde les coquilles brisées.",
        complete: [
          "Pas ouvertes. Écrasées. Broyées à plat, comme entre deux pierres.",
          "Et les traces au fond, larges et plates, comme un panier qu'on traîne ? Il n'y a qu'une bête dans cette mer avec des dents comme des meules.",
        ],
      },
    },
  },
  {
    id: "blunt-teeth",
    giverId: "pesa",
    turnInId: "pesa",
    requires: ["the-cracked-beds"],
    level: 49,
    objectives: [{ kind: "defeat", speciesId: "placodus", mapId: "tethys-shallows", count: 3 }],
    reward: { xp: 3900, money: 800, items: { "fern-salve": 3 } },
    text: {
      en: {
        title: "Blunt Teeth",
        offer: [
          "Placodus. Shell-crushers. They pull the shellfish off the bottom with their front teeth and crack them on the flat ones at the back.",
          "They've always eaten shellfish. They never used to eat ours. Drive three of them off the beds, and maybe the rest will learn.",
        ],
        accepted: "Out on the beds. They're slow on the sand, but in the water they push.",
        summary:
          "Placodus come into the shallows and crush the shellfish of Stilthaven's beds. Beat three Placodus in Tethys Shallows, then go back to Pesa.",
        reminder: "Three of the shell-crushers, out on the beds. Then come back.",
        complete: [
          "Three. And this morning there were more broken shells than ever. They don't learn. They aren't even afraid.",
          "It's as if they think the beds are theirs, and we're the ones in the way.",
        ],
      },
      fr: {
        title: "Dents plates",
        offer: [
          "Des Placodus. Des casseurs de coquilles. Ils arrachent les coquillages du fond avec leurs dents de devant et les broient sur les dents plates du fond de la gueule.",
          "Ils ont toujours mangé des coquillages. Jamais les nôtres. Chasses-en trois des bancs, et peut-être que les autres comprendront.",
        ],
        accepted:
          "Là-bas, sur les bancs. Ils sont lents sur le sable, mais dans l'eau, ils poussent.",
        summary:
          "Des Placodus viennent dans les hauts-fonds broyer les coquillages des bancs de Stilthaven. Bats trois Placodus à Tethys Shallows, puis retourne voir Pesa.",
        reminder: "Trois casseurs de coquilles, sur les bancs. Puis reviens.",
        complete: [
          "Trois. Et ce matin, il y avait plus de coquilles brisées que jamais. Ils ne comprennent pas. Ils n'ont même pas peur.",
          "On dirait qu'ils croient que les bancs sont à eux, et que c'est nous qui gênons.",
        ],
      },
    },
  },
  {
    id: "under-the-stilts",
    giverId: "pesa",
    turnInId: "pesa",
    requires: ["blunt-teeth"],
    level: 50,
    objectives: [{ kind: "catch", speciesId: "henodus", mapId: "tethys-shallows", count: 1 }],
    reward: { xp: 4200, money: 900, items: { "amber-lure": 2 } },
    text: {
      en: {
        title: "Under the Stilts",
        offer: [
          "Lomi says the flat shells, the Henodus, graze the beds with the crushers, and always have. Lomi says they swim the same way every tide, as if they were following a path.",
          "Tame one and bring it to the platform. Let's put it back in the water and see where it goes.",
        ],
        accepted: "The flat shells graze the beds too. Gently; they pull their heads in.",
        summary:
          "Lomi says the Henodus swim the same way every tide. Tame a Henodus in Tethys Shallows and bring it to Pesa, to see where it goes.",
        reminder: "A flat shell, from the beds. Then we'll see where it goes.",
        complete: [
          "Into the water, there, off the platform... Look. It isn't going out to sea. It's going straight under the huts.",
          "Under the stilts. Right under the oldest posts, where the water is deepest now. It's grazing on the stones down there.",
          "Those were beds once. Lomi's grandmother gathered shells there, before the sea came up and we built over them. We put our houses on their beds, so they came to ours.",
        ],
      },
      fr: {
        title: "Sous les pilotis",
        offer: [
          "Lomi dit que les carapaces plates, les Henodus, broutent les bancs avec les casseurs, et depuis toujours. Lomi dit qu'ils nagent dans le même sens à chaque marée, comme s'ils suivaient un chemin.",
          "Apprivoises-en un et apporte-le sur la plateforme. On le remettra à l'eau pour voir où il va.",
        ],
        accepted:
          "Les carapaces plates broutent les bancs, elles aussi. Doucement : elles rentrent la tête.",
        summary:
          "Lomi dit que les Henodus nagent dans le même sens à chaque marée. Apprivoise un Henodus à Tethys Shallows et apporte-le à Pesa, pour voir où il va.",
        reminder: "Une carapace plate, des bancs. Ensuite, on verra où elle va.",
        complete: [
          "Dans l'eau, là, depuis la plateforme... Regarde. Il ne part pas au large. Il va tout droit sous les huttes.",
          "Sous les pilotis. Juste sous les plus vieux poteaux, là où l'eau est la plus profonde aujourd'hui. Il broute les pierres, là-dessous.",
          "C'étaient des bancs, autrefois. La grand-mère de Lomi y ramassait des coquillages, avant que la mer monte et qu'on bâtisse par-dessus. Nous avons posé nos maisons sur leurs bancs, alors ils sont venus aux nôtres.",
        ],
      },
    },
  },
  {
    id: "the-outer-beds",
    giverId: "pesa",
    turnInId: "pesa",
    requires: ["under-the-stilts"],
    level: 51,
    objectives: [{ kind: "visit", mapId: "tethys-shallows", area: "Outer Beds", count: 1 }],
    reward: { xp: 4500, money: 1000, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "The Outer Beds",
        offer: [
          "Then we'll trade with them. There are beds out on the reef, past the platform. We can't reach them at high water, and we hardly ever go.",
          "Walk out over the sandbar and mark the reef with a post, so our gatherers know to leave it alone. The outer beds for the crushers, the inner beds for us.",
        ],
        accepted:
          "Over the sandbar from the end of the platform. Plant the post where everyone can see it.",
        summary:
          "Pesa will leave the outer beds to the shell-crushers and keep the inner ones. Walk over the sandbar to the Outer Beds on the reef and mark them, then go back to Pesa.",
        reminder: "The outer beds, over the sandbar from the platform. Mark them, then come back.",
        complete: [
          "Good. Nobody from Stilthaven will gather past that post.",
          "The crushers can have the reef. If they leave the inner beds alone, we'll have enough. If they don't, we'll think again.",
          "My mother used to say the sea gives, and the sea takes back. She never said it takes back what we took from it first.",
        ],
      },
      fr: {
        title: "Les bancs du large",
        offer: [
          "Alors nous allons faire un échange avec eux. Il y a des bancs sur le récif, après la plateforme. Nous ne pouvons pas les atteindre à marée haute, et nous n'y allons presque jamais.",
          "Traverse le banc de sable et marque le récif d'un poteau, pour que nos cueilleurs sachent qu'il faut le laisser. Les bancs du large pour les casseurs, ceux du dedans pour nous.",
        ],
        accepted:
          "Par le banc de sable, depuis le bout de la plateforme. Plante le poteau là où tout le monde le verra.",
        summary:
          "Pesa va laisser les bancs du large aux casseurs de coquilles et garder ceux du dedans. Traverse le banc de sable jusqu'aux bancs du large, sur le récif, marque-les, puis retourne voir Pesa.",
        reminder:
          "Les bancs du large, par le banc de sable depuis la plateforme. Marque-les, puis reviens.",
        complete: [
          "Bien. Personne de Stilthaven ne cueillera au-delà de ce poteau.",
          "Les casseurs peuvent prendre le récif. S'ils laissent les bancs du dedans tranquilles, nous aurons assez. Sinon, nous y repenserons.",
          "Ma mère disait que la mer donne, et que la mer reprend. Elle n'a jamais dit qu'elle reprend ce qu'on lui a pris d'abord.",
        ],
      },
    },
  },
];
