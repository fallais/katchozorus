import type { QuestContent } from "./questContent";

/**
 * A side road off the Smoke Road while the herd waits for the rains: Stilthaven's reef-gatherers find
 * their shellfish beds cracked open, and learn that their stilt houses stand over the shell-crushers'
 * old grazing. Lomi, who fishes off the ladders at night, finds out what reaches for her catch and
 * what scrapes the stilts.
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
  {
    id: "lines-off-the-ladders",
    giverId: "lomi",
    turnInId: "lomi",
    requires: ["the-cracked-beds"],
    level: 50,
    objectives: [{ kind: "catch", speciesId: "tanystropheus", mapId: "tethys-shallows", count: 1 }],
    reward: { xp: 4200, money: 900, items: { "disc-lure": 2 } },
    text: {
      en: {
        title: "Lines Off the Ladders",
        offer: [
          "I fish off the ladders at night, when the others are asleep. Lately something takes the fish off my lines. Not the bait. The fish, once they're hooked.",
          "Last night I saw it. A head came out of the dark on a neck longer than the ladder, took the fish, and went back. Whatever it was on the other end stayed out in the shallows.",
          "Tame it, whatever it is. I want to see the rest of it before it reaches in at a window.",
        ],
        accepted: "Out in the open shallows, off the boardwalk. Look for a neck, not a body.",
        summary:
          "Something takes the fish off Lomi's lines at night with a head on a neck longer than a ladder. Tame a Tanystropheus in Tethys Shallows and bring it to Lomi in Stilthaven.",
        reminder: "A head on a long neck, out in the shallows.",
        complete: [
          "So that's the rest of it. The neck is longer than its body, and so stiff it hardly bends.",
          "It doesn't come near the stilts at all. It stands out in the shallows where the fish can't see it, and reaches.",
          "It doesn't want the village. It wants my fish. Well, I can fish further along the boardwalk. There's sea enough for both of us.",
        ],
      },
      fr: {
        title: "Des lignes au bout des échelles",
        offer: [
          "Je pêche du haut des échelles la nuit, quand les autres dorment. Ces temps-ci, quelque chose prend les poissons sur mes lignes. Pas l'appât. Les poissons, une fois pris.",
          "Cette nuit, je l'ai vu. Une tête est sortie du noir au bout d'un cou plus long que l'échelle, a pris le poisson, et est repartie. Ce qu'il y avait à l'autre bout est resté dans les hauts-fonds.",
          "Apprivoise-le, quoi que ce soit. Je veux voir le reste avant qu'il passe la tête par une fenêtre.",
        ],
        accepted: "Dans les hauts-fonds ouverts, au large du ponton. Cherche un cou, pas un corps.",
        summary:
          "Quelque chose prend les poissons sur les lignes de Lomi la nuit, avec une tête au bout d'un cou plus long qu'une échelle. Apprivoise un Tanystropheus à Tethys Shallows et amène-le à Lomi, à Stilthaven.",
        reminder: "Une tête au bout d'un long cou, dans les hauts-fonds.",
        complete: [
          "Alors voilà le reste. Le cou est plus long que le corps, et si raide qu'il plie à peine.",
          "Il ne vient pas du tout près des pilotis. Il se tient dans les hauts-fonds, là où les poissons ne le voient pas, et il tend le cou.",
          "Il ne veut pas du village. Il veut mes poissons. Eh bien, je pêcherai plus loin sur le ponton. Il y a assez de mer pour nous deux.",
        ],
      },
    },
  },
  {
    id: "stripes-on-the-stilts",
    giverId: "lomi",
    turnInId: "lomi",
    requires: ["lines-off-the-ladders"],
    level: 51,
    objectives: [{ kind: "visit", mapId: "tethys-shallows", area: "Inner Beds", count: 1 }],
    reward: { xp: 4500, money: 1000, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Stripes on the Stilts",
        offer: [
          "Every morning there's less weed on the stilts. Not torn off: scraped, in clean stripes, as if someone had run a comb down the wood.",
          "Our grandparents put the houses on legs to keep ahead of the sea. If something's eating the legs now, there's nowhere left to stand.",
          "Go down to the inner beds under the village at low tide, and watch what grazes round the stilts. I'll stay up here and pretend I'm not worried.",
        ],
        accepted: "Down the ladders while the beds are out of the water. Keep still and watch.",
        summary:
          "Something scrapes the weed off Stilthaven's stilts in clean stripes, and Lomi fears for the wood. Go to the Inner Beds under the village in Tethys Shallows, watch what grazes there, then return to Lomi.",
        reminder: "The inner beds, under the village. Watch the stilts.",
        complete: [
          "The shovel-mouths? Tell me about the mouth. ...As wide as a shovel and split down the middle, like the head of a hammer. Little chisels along the front, and teeth as fine as a comb behind.",
          "So it scrapes the weed off with the front and sieves it with the back. The wood is too hard for teeth like that. It's only cleaning the legs.",
          "The stilts are safe, then. And if the sea keeps coming up, Pesa says, we'll make the legs longer. We've done it before.",
        ],
      },
      fr: {
        title: "Des rayures sur les pilotis",
        offer: [
          "Chaque matin, il y a moins d'algues sur les pilotis. Pas arrachées : raclées, en bandes nettes, comme si quelqu'un avait passé un peigne sur le bois.",
          "Nos grands-parents ont mis les maisons sur des pattes pour garder une longueur d'avance sur la mer. Si quelque chose mange les pattes maintenant, il ne reste plus d'endroit où se tenir.",
          "Descends aux bancs intérieurs, sous le village, à marée basse, et regarde ce qui broute autour des pilotis. Je reste ici à faire semblant de ne pas m'inquiéter.",
        ],
        accepted:
          "Descends les échelles pendant que les bancs sont hors de l'eau. Reste immobile et regarde.",
        summary:
          "Quelque chose racle les algues des pilotis de Stilthaven en bandes nettes, et Lomi a peur pour le bois. Va aux Inner Beds, sous le village, à Tethys Shallows, regarde ce qui y broute, puis retourne voir Lomi.",
        reminder: "Les bancs intérieurs, sous le village. Regarde les pilotis.",
        complete: [
          "Les gueules-pelles ? Raconte-moi la bouche. ...Large comme une pelle et fendue au milieu, comme une tête de marteau. Des petits ciseaux devant, et des dents fines comme un peigne derrière.",
          "Alors elle racle les algues avec l'avant et les tamise avec l'arrière. Le bois est trop dur pour des dents pareilles. Elle ne fait que nettoyer les pattes.",
          "Les pilotis ne risquent rien, alors. Et si la mer continue de monter, dit Pesa, on allongera les pattes. On l'a déjà fait.",
        ],
      },
    },
  },
  {
    id: "five-points-to-a-tooth",
    giverId: "pesa",
    turnInId: "pesa",
    requires: ["under-the-stilts"],
    level: 50,
    objectives: [
      {
        kind: "catch",
        speciesId: "eudimorphodon",
        mapId: "tethys-shallows",
        count: 1,
      },
    ],
    reward: {
      xp: 4200,
      money: 900,
      items: {
        "disc-lure": 1,
      },
    },
    text: {
      en: {
        title: "Five Points to a Tooth",
        offer: [
          "Every time I come up the ladder with a basket of fish, the little fliers drop on it. One snatch and they're gone, fish and all.",
          "I've never seen a flier hold on to a wet fish like that. Most of them drop half of what they grab.",
          "Catch me one from over the beds. I want to look in its mouth before I lose another basket.",
        ],
        accepted:
          "They wheel over the inner beds at low tide, waiting for baskets. Hold up a fish; they'll come.",
        summary:
          "Small fliers snatch the fish from Pesa's baskets and never drop them. Tame a Eudimorphodon over the Inner Beds in Tethys Shallows and bring it to Pesa.",
        reminder: "One of the basket thieves, from over the inner beds.",
        complete: [
          "Careful, it nips. ...Look at the teeth. Every one has points on it, three, four, five, like a little comb.",
          "A fish can't slip off that. However it wriggles, there's always a point in it.",
          "I'll put a net over the baskets on the way up. And I'll stop calling them thieves: they just fish better than we do.",
        ],
      },
      fr: {
        title: "Cinq pointes par dent",
        offer: [
          "Chaque fois que je remonte l'échelle avec un panier de poissons, les petits volants plongent dessus. Un coup de bec et ils sont partis, poisson compris.",
          "Je n'ai jamais vu un volant tenir un poisson mouillé comme ça. La plupart lâchent la moitié de ce qu'ils attrapent.",
          "Attrape-m'en un au-dessus des bancs. Je veux regarder dans sa bouche avant de perdre un autre panier.",
        ],
        accepted:
          "Ils tournent au-dessus des bancs intérieurs à marée basse, en attendant les paniers. Lève un poisson ; ils viendront.",
        summary:
          "De petits volants arrachent les poissons des paniers de Pesa et ne les lâchent jamais. Apprivoise un Eudimorphodon au-dessus des Inner Beds, à Tethys Shallows, et amène-le à Pesa.",
        reminder: "Un des voleurs de paniers, au-dessus des bancs intérieurs.",
        complete: [
          "Attention, il pince. ...Regarde ses dents. Chacune a des pointes, trois, quatre, cinq, comme un petit peigne.",
          "Un poisson ne peut pas glisser de là. Il a beau se tortiller, il y a toujours une pointe dedans.",
          "Je mettrai un filet sur les paniers en montant. Et j'arrêterai de les traiter de voleurs : ils pêchent mieux que nous, voilà tout.",
        ],
      },
    },
  },
  {
    id: "the-basking-rocks",
    giverId: "lomi",
    turnInId: "lomi",
    requires: ["stripes-on-the-stilts"],
    level: 52,
    objectives: [
      {
        kind: "defeat",
        speciesId: "nothosaurus",
        mapId: "tethys-shallows",
        count: 3,
      },
    ],
    reward: {
      xp: 4600,
      money: 1000,
      items: {
        "cone-flower-nectar": 2,
      },
    },
    text: {
      en: {
        title: "The Basking Rocks",
        offer: [
          "When I bring the boat in at midday, there's one flat rock I tie up to. It's mine. It's been mine for years.",
          "Now it's covered in long-necked swimmers lying in the sun with their eyes shut, and when I come close they snap at the boat.",
          "Clear them off. Three should do it. I'm too old to tie up somewhere new.",
        ],
        accepted: "Out by the outer beds. They'll be on the rocks in the hottest part of the day.",
        summary:
          "Long-necked swimmers have taken over the flat rocks where Lomi ties up the boat. Beat three Nothosaurus in Tethys Shallows, then return to Lomi.",
        reminder: "Three of the baskers, off my rock by the outer beds.",
        complete: [
          "Did you see their teeth? Long and curved, and when the jaws close they cross over each other, like the fingers of two hands.",
          "Nothing gets out of that. A fish goes in, the water runs out between the teeth, and the fish stays.",
          "They fish all morning, then come up on the rocks to warm up and sleep it off. I suppose I do the same. I'll share the rock: my end, their end.",
        ],
      },
      fr: {
        title: "Les rochers au soleil",
        offer: [
          "Quand je ramène la barque à midi, il y a un rocher plat où je l'amarre. C'est le mien. Ça fait des années que c'est le mien.",
          "Maintenant, il est couvert de nageurs à long cou couchés au soleil, les yeux fermés, et quand j'approche ils claquent des mâchoires contre la barque.",
          "Chasse-les. Trois devraient suffire. J'ai passé l'âge de m'amarrer ailleurs.",
        ],
        accepted:
          "Du côté des bancs extérieurs. Ils seront sur les rochers au plus chaud de la journée.",
        summary:
          "Des nageurs à long cou ont pris les rochers plats où Lomi amarre sa barque. Bats trois Nothosaurus à Tethys Shallows, puis retourne voir Lomi.",
        reminder: "Trois des dormeurs, hors de mon rocher près des bancs extérieurs.",
        complete: [
          "Tu as vu leurs dents ? Longues et courbes, et quand les mâchoires se ferment, elles se croisent, comme les doigts de deux mains.",
          "Rien ne s'échappe de là. Le poisson entre, l'eau ressort entre les dents, et le poisson reste.",
          "Ils pêchent toute la matinée, puis montent sur les rochers se réchauffer et dormir. Au fond, je fais pareil. Je partagerai le rocher : mon bout, leur bout.",
        ],
      },
    },
  },
];
