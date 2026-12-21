import type { QuestContent } from "./questContent";

/**
 * A side road at Driftwall: once Nib is back with the hunters, Tilo finds out that one call he
 * always knew belongs to a creature he never guessed.
 */
export const DRIFTWALL_QUESTS: readonly QuestContent[] = [
  {
    id: "seventeen-bones",
    giverId: "tilo",
    turnInId: "tilo",
    requires: ["the-same-call"],
    level: 39,
    objectives: [
      {
        kind: "catch",
        speciesId: "miragaia",
        mapId: "emberstrand",
        count: 1,
      },
    ],
    reward: {
      xp: 2800,
      money: 600,
      items: {
        "clear-amber": 2,
      },
    },
    text: {
      en: {
        title: "Seventeen Bones",
        offer: [
          "There's a call on this beach I've got wrong for years. A long, low one from the river mouth, the kind a long-neck makes. So I always said: long-neck.",
          "Then this morning I saw what was making it. Plates on its back, spikes on its tail, like the plated ones. And a neck as long as a long-neck's.",
          "I don't trust my ears any more. Tame me one and bring it to Driftwall. I want to count its neck.",
        ],
        accepted: "Up by the river mouth, in the morning. Listen for the long-neck that isn't one.",
        summary:
          "The long, low call Tilo always took for a long-neck's comes from a plated creature with a very long neck. Tame a Miragaia in Emberstrand and bring it to Tilo at Driftwall.",
        reminder: "The plated one with the long neck, from the river mouth.",
        complete: [
          "Hold its head. I'll go down the neck, bone by bone. ...Fifteen. Sixteen. Seventeen.",
          "Seventeen bones in its neck. Mother says even the big whip-tails inland have fewer than that. It's a plated one that grew a long-neck's neck, and it got the call with it.",
          "So I wasn't wrong about the call. I was wrong about the rest of it.",
        ],
      },
      fr: {
        title: "Dix-sept os",
        offer: [
          "Il y a un cri sur cette plage que je reconnais de travers depuis des années. Un long cri grave, venu de l'embouchure, comme celui d'un long-cou. Alors j'ai toujours dit : long-cou.",
          "Et ce matin, j'ai vu qui le poussait. Des plaques sur le dos, des pointes sur la queue, comme les bêtes à plaques. Et un cou aussi long que celui d'un long-cou.",
          "Je ne me fie plus à mes oreilles. Apprivoise-m'en une et amène-la à Driftwall. Je veux compter son cou.",
        ],
        accepted: "Du côté de l'embouchure, le matin. Écoute le long-cou qui n'en est pas un.",
        summary:
          "Le long cri grave que Tilo prenait pour celui d'un long-cou vient d'une bête à plaques au cou très long. Apprivoise un Miragaia à Emberstrand et amène-le à Tilo, à Driftwall.",
        reminder: "La bête à plaques au long cou, de l'embouchure.",
        complete: [
          "Tiens-lui la tête. Je descends le long du cou, os par os. ...Quinze. Seize. Dix-sept.",
          "Dix-sept os dans le cou. Maman dit que même les grands fouets-queues de l'intérieur en ont moins. C'est une bête à plaques à qui il a poussé un cou de long-cou, et le cri est venu avec.",
          "Alors je ne me trompais pas sur le cri. Je me trompais sur tout le reste.",
        ],
      },
    },
  },
];
