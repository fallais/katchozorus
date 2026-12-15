import type { QuestContent } from "./questContent";

/**
 * A side road in Rainmark: Ubo, who fishes with a digging stick since the pools dried, finds a
 * fish asleep in the mud, and stone burrows under it where others slept and never woke.
 */
export const MONSOON_QUESTS: readonly QuestContent[] = [
  {
    id: "a-fish-that-breathes",
    giverId: "ubo",
    turnInId: "ubo",
    requires: ["late-rains"],
    level: 47,
    objectives: [{ kind: "catch", speciesId: "ceratodus", mapId: "monsoon-fens", count: 1 }],
    reward: { xp: 3900, money: 820, items: {} },
    text: {
      en: {
        title: "A Fish That Breathes",
        offer: [
          "I told you I fish with a digging stick now. I wasn't joking. Look in this pot.",
          "I dug it out of the Packed Pool yesterday, two arms down in the dry mud: a fish, curled up in a case of its own dried slime, with a little hole going up to the air. Still alive.",
          "There are more of them, I'm sure. Get me one that's awake, from the wet mud of the pool, so I can see how it does it.",
        ],
        accepted:
          "The Packed Pool, west of the village, where the flat-heads lay. Look for a fish with a mouth like a beak.",
        summary:
          "Ubo dug a living fish out of the dry mud, curled in a case of dried slime. Tame a Ceratodus at the Packed Pool, west of Rainmark, and bring it to Ubo.",
        reminder: "A lungfish, from the wet mud of the Packed Pool.",
        complete: [
          "There, see it come up and gulp? It breathes air, like you and me. The gill-fish die when the pools dry. This one doesn't need the water to breathe.",
          "When the mud goes hard, it digs down, wraps itself up, keeps a hole open for air, and sleeps until the rain. For months, maybe.",
          "My father said the fish fall out of the sky with the first storm. They don't. They were under our feet the whole time.",
        ],
      },
      fr: {
        title: "Un poisson qui respire",
        offer: [
          "Je t'ai dit que je pêchais avec un bâton à fouir. Je ne plaisantais pas. Regarde dans ce pot.",
          "Je l'ai sorti de la mare Tassée hier, à deux bras de profondeur dans la boue sèche : un poisson, roulé dans un étui de sa propre bave séchée, avec un petit trou qui remonte vers l'air. Encore vivant.",
          "Il y en a d'autres, j'en suis sûr. Trouve-m'en un réveillé, dans la boue mouillée de la mare, que je voie comment il fait.",
        ],
        accepted:
          "La mare Tassée, à l'ouest du village, là où étaient les têtes-plates. Cherche un poisson avec une bouche comme un bec.",
        summary:
          "Ubo a sorti un poisson vivant de la boue sèche, roulé dans un étui de bave séchée. Apprivoise un Ceratodus à la mare Tassée, à l'ouest de Rainmark, et amène-le à Ubo.",
        reminder: "Un poisson à poumons, de la boue mouillée de la mare Tassée.",
        complete: [
          "Là, tu le vois remonter et avaler une goulée ? Il respire l'air, comme toi et moi. Les poissons à branchies meurent quand les mares sèchent. Lui, il n'a pas besoin de l'eau pour respirer.",
          "Quand la boue durcit, il s'enfonce, s'enroule, garde un trou ouvert pour l'air, et dort jusqu'à la pluie. Des mois, peut-être.",
          "Mon père disait que les poissons tombent du ciel avec le premier orage. C'est faux. Ils étaient sous nos pieds depuis le début.",
        ],
      },
    },
  },
  {
    id: "stone-burrows",
    giverId: "ubo",
    turnInId: "ubo",
    requires: ["a-fish-that-breathes"],
    level: 48,
    objectives: [{ kind: "visit", mapId: "monsoon-fens", area: "Cracked Pool", count: 1 }],
    reward: { xp: 4200, money: 880, items: { "horsetail-poultice": 3 } },
    text: {
      en: {
        title: "Stone Burrows",
        offer: [
          "I went to dig at the Cracked Pool too. Further down, where the old mud has turned to stone, there are tubes. Stone tubes as long as my arm, standing straight up.",
          "I broke one open. There was a fish inside. Only its bones, curled the same way as the one in my pot.",
          "Go and look at them for me. I don't want to be the only one who's seen it.",
        ],
        accepted: "The Cracked Pool, south of the reeds. Where the cracks go deepest, look down.",
        summary:
          "Ubo has found stone tubes standing in the old mud under the Cracked Pool, each with a fish's bones curled inside. Look at them at the Cracked Pool, then go back to Ubo.",
        reminder: "The stone tubes under the Cracked Pool. Look at them, then tell me.",
        complete: [
          "Dozens of them? Packed together, all the way down, layer under layer?",
          "Then it has gone like this here since before anyone. A dry year, the fish go down to sleep, and most of them wake when the rain comes. Some don't, and the mud keeps them.",
          "I'm putting back the ones I dug up, every one, with a reed to breathe through. I'll catch crayfish till the rain comes. Here, take these. I won't need them.",
        ],
      },
      fr: {
        title: "Des terriers de pierre",
        offer: [
          "Je suis allé creuser à la mare Craquelée aussi. Plus bas, là où la vieille boue est devenue pierre, il y a des tubes. Des tubes de pierre longs comme mon bras, tout droits.",
          "J'en ai cassé un. Il y avait un poisson dedans. Rien que ses os, roulés de la même façon que celui de mon pot.",
          "Va les voir pour moi. Je ne veux pas être le seul à les avoir vus.",
        ],
        accepted:
          "La mare Craquelée, au sud des roseaux. Là où les fentes sont les plus profondes, regarde en bas.",
        summary:
          "Ubo a trouvé des tubes de pierre plantés dans la vieille boue sous la mare Craquelée, chacun avec les os d'un poisson roulés dedans. Va les voir à la mare Craquelée, puis retourne voir Ubo.",
        reminder: "Les tubes de pierre sous la mare Craquelée. Regarde-les, puis raconte-moi.",
        complete: [
          "Des dizaines ? Serrés les uns contre les autres, jusqu'en bas, couche sous couche ?",
          "Alors ça se passe comme ça ici depuis avant tout le monde. Une année sèche, les poissons descendent dormir, et la plupart se réveillent quand la pluie vient. Certains non, et la boue les garde.",
          "Je remets ceux que j'ai déterrés, tous, avec un roseau pour respirer. Je pêcherai des écrevisses jusqu'à la pluie. Tiens, prends ça. Je n'en aurai pas besoin.",
        ],
      },
    },
  },
];
