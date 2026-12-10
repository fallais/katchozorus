import type { QuestContent } from "./questContent";

/**
 * The plains' river stops running, and the young long-necks that grew up alone in the bracken walk
 * south down its dry bed without an old one to lead them. At the end of the river, the well-diggers
 * of Sandwell know where the water goes: down, under the sand, to where the reeds stay green.
 */
export const LASTWATER_QUESTS: readonly QuestContent[] = [
  {
    id: "the-river-stops",
    giverId: "pell",
    turnInId: "oru",
    requires: ["a-knot-for-each", "the-long-necks-road"],
    level: 28,
    objectives: [],
    reward: { xp: 1500, money: 300, items: {} },
    text: {
      en: {
        title: "The River Stops",
        offer: [
          "Have you seen the ford? You can cross it without wetting your ankles. South of the camp the river doesn't run at all any more. It just stops.",
          "And the young ones are gone. This season's and last season's, the ones that ran for the bracken. The bracken dried out, and instead of coming to the herd they walked off south together, down the empty riverbed. A herd of nothing but young ones, and not one old cow to lead it.",
          "Hadu says the herd knows its way. But that isn't the herd, is it? There are well-diggers at the end of the river, at Sandwell. Follow the young ones' tracks there and find out where they're going.",
        ],
        accepted:
          "Take the tracks south from the ford. The tally's mine now: I want every one of them counted back.",
        summary:
          "The plains' river has stopped running, and the young long-necks have walked south down its dry bed without an adult to lead them. Follow their tracks south from the Longneck Plains to the well-diggers' camp at Sandwell, in Lastwater Basin.",
        reminder:
          "South from the ford, down the riverbed. The well-diggers' camp is at the end of the river.",
        complete: [
          "Came down the dry bed, did you? Then you saw where the river ends. A few steps of water, then sand.",
          "Every few years the river goes thin. This year it went dry. When it does, everything that drinks walks down to us, because this is where the water ends.",
          "I'm Oru. We dig here: wells, down through the sand, to where the river still runs. Your young long-necks? They came through two days ago, all together, no older than my grandsons. Come and look at the pool. Then you'll see why I'm worried.",
        ],
      },
      fr: {
        title: "La rivière s'arrête",
        offer: [
          "Tu as vu le gué ? On le traverse sans se mouiller les chevilles. Au sud du camp, la rivière ne coule plus du tout. Elle s'arrête, c'est tout.",
          "Et les jeunes sont partis. Ceux de cette saison et de la dernière, ceux qui avaient couru vers les fougères. Les fougères ont séché, et au lieu de venir au troupeau, ils sont partis vers le sud ensemble, dans le lit vide de la rivière. Un troupeau rien que de jeunes, sans une seule vieille femelle pour le mener.",
          "Hadu dit que le troupeau connaît son chemin. Mais ce n'est pas le troupeau, ça, si ? Il y a des puisatiers au bout de la rivière, à Sandwell. Suis les traces des jeunes jusque là-bas et découvre où ils vont.",
        ],
        accepted:
          "Prends les traces vers le sud depuis le gué. Le compte, c'est moi qui le tiens maintenant : je veux qu'on les compte tous au retour.",
        summary:
          "La rivière des plaines ne coule plus, et les jeunes long-cous sont partis vers le sud dans son lit à sec, sans adulte pour les mener. Suis leurs traces au sud des Longneck Plains jusqu'au camp des puisatiers, à Sandwell, dans Lastwater Basin.",
        reminder:
          "Au sud du gué, en suivant le lit de la rivière. Le camp des puisatiers est au bout de la rivière.",
        complete: [
          "Tu es descendu par le lit à sec ? Alors tu as vu où finit la rivière. Quelques pas d'eau, et puis du sable.",
          "Tous les quelques ans, la rivière maigrit. Cette année, elle s'est tarie. Quand ça arrive, tout ce qui boit descend jusqu'à nous, parce que c'est ici que l'eau s'arrête.",
          "Je suis Oru. Ici, on creuse : des puits, à travers le sable, jusqu'à la rivière qui coule encore dessous. Tes jeunes long-cous ? Ils sont passés il y a deux jours, tous ensemble, pas plus vieux que mes petits-fils. Viens voir la mare. Tu comprendras pourquoi je m'inquiète.",
        ],
      },
    },
  },
  {
    id: "the-last-pool",
    giverId: "oru",
    turnInId: "oru",
    requires: ["the-river-stops"],
    level: 29,
    objectives: [{ kind: "visit", mapId: "lastwater-basin", area: "Lastwater", count: 1 }],
    reward: { xp: 1600, money: 0, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "The Last Pool",
        offer: [
          "All the water left in the basin is in one pool, east of the camp, in the old channel. We call it Lastwater. My grandmother called it that, and her grandmother.",
          "Go and stand at the top of the bank. Don't go down. Just look at who's drinking, and who isn't.",
        ],
        accepted: "Downstream from the wells. You'll smell it before you see it.",
        summary:
          "All the water left in the basin is in one pool. Look over Lastwater, east of Sandwell in the old riverbed, then return to Oru.",
        reminder: "Lastwater is downstream from the wells. Look, don't go down.",
        complete: [
          "Every herd in the basin round one pool. The big long-necks at one end, the plated ones at the other, and the hunters lying in the shade between them, waiting for someone to stumble.",
          "And your young herd? Standing back at the top of the bank, all of them. They walk up to the edge and walk away again.",
          "A herd pushes in behind its oldest cow. She knows where the mud holds and where it doesn't. These ones have nobody to push in behind. They don't know which way down is safe, so they don't go down at all.",
          "They can't wait much longer. Neither can the pool.",
        ],
      },
      fr: {
        title: "La dernière mare",
        offer: [
          "Toute l'eau qui reste dans le bassin tient dans une seule mare, à l'est du camp, dans l'ancien lit. On l'appelle Lastwater. Ma grand-mère l'appelait comme ça, et sa grand-mère aussi.",
          "Va te mettre en haut de la berge. Ne descends pas. Regarde seulement qui boit, et qui ne boit pas.",
        ],
        accepted: "En aval des puits. Tu la sentiras avant de la voir.",
        summary:
          "Toute l'eau qui reste dans le bassin tient dans une seule mare. Observe Lastwater, à l'est de Sandwell dans l'ancien lit de la rivière, puis retourne voir Oru.",
        reminder: "Lastwater est en aval des puits. Regarde, ne descends pas.",
        complete: [
          "Tous les troupeaux du bassin autour d'une seule mare. Les grands long-cous d'un côté, les dos à plaques de l'autre, et les chasseurs couchés à l'ombre entre les deux, à attendre que quelqu'un trébuche.",
          "Et ton jeune troupeau ? Tous en haut de la berge. Ils avancent jusqu'au bord et repartent.",
          "Un troupeau s'avance derrière sa plus vieille femelle. Elle sait où la boue tient et où elle ne tient pas. Eux n'ont personne derrière qui s'avancer. Ils ne savent pas par où descendre sans danger, alors ils ne descendent pas du tout.",
          "Ils ne pourront pas attendre longtemps. La mare non plus.",
        ],
      },
    },
  },
  {
    id: "the-bone-pit",
    giverId: "oru",
    turnInId: "oru",
    requires: ["the-last-pool"],
    level: 29,
    objectives: [{ kind: "visit", mapId: "lastwater-basin", area: "Bone Pit", count: 1 }],
    reward: { xp: 1700, money: 300, items: {} },
    text: {
      en: {
        title: "The Bone Pit",
        offer: [
          "You asked why they don't just go down. Go and see the pale mud east of the pool. We call it the Bone Pit.",
          "Walk round the edge of it. Don't step in it, not even with one foot. Look at the bones, and tell me whose they are.",
        ],
        accepted: "East of the pool, where the ground turns pale. Stay on the hard clay.",
        summary:
          "Oru wants you to see the pale mud east of the pool. Look over the Bone Pit, east of Lastwater, without stepping in, then return to Oru.",
        reminder: "East of the pool. Stay on the hard clay, and look at the bones.",
        complete: [
          "Hunters' bones. Skulls with teeth as long as your fingers, and hardly a long-neck among them. Everybody expects the opposite.",
          "Here's how it goes. Something young and thirsty walks down to drink, and the mud takes it to the knees. It calls. Every hunter in the basin hears it, and comes running for an easy meal. Then the mud takes them too.",
          "One calf can drown five hunters. The Bone Pit has been filling up like that since before my grandmother's grandmother.",
          "And there's one more thing. The only firm way down to the water is a bank of flat stones on the pool's south side. This morning something sat down on it, and hasn't got up.",
        ],
      },
      fr: {
        title: "La fosse aux os",
        offer: [
          "Tu demandais pourquoi ils ne descendent pas, tout simplement. Va voir la boue pâle à l'est de la mare. On l'appelle la fosse aux os.",
          "Fais-en le tour. N'y mets pas les pieds, pas même un. Regarde les os, et dis-moi à qui ils sont.",
        ],
        accepted: "À l'est de la mare, là où le sol pâlit. Reste sur l'argile dure.",
        summary:
          "Oru veut que tu voies la boue pâle à l'est de la mare. Observe la Bone Pit, à l'est de Lastwater, sans y mettre les pieds, puis retourne voir Oru.",
        reminder: "À l'est de la mare. Reste sur l'argile dure, et regarde les os.",
        complete: [
          "Des os de chasseurs. Des crânes aux dents longues comme tes doigts, et presque pas un long-cou. Tout le monde s'attend au contraire.",
          "Voilà comment ça se passe. Un jeune assoiffé descend boire, et la boue le prend jusqu'aux genoux. Il appelle. Tous les chasseurs du bassin l'entendent et accourent pour un repas facile. Et la boue les prend à leur tour.",
          "Un seul petit peut noyer cinq chasseurs. La fosse aux os se remplit comme ça depuis avant la grand-mère de ma grand-mère.",
          "Et il y a encore autre chose. Le seul chemin ferme jusqu'à l'eau, c'est un banc de pierres plates, au sud de la mare. Ce matin, quelque chose s'est couché dessus, et ne s'est pas relevé.",
        ],
      },
    },
  },
  {
    id: "the-one-who-waits",
    giverId: "oru",
    turnInId: "oru",
    requires: ["the-bone-pit"],
    level: 30,
    objectives: [{ kind: "setBattle", setBattleId: "lastwater-torvosaurus", count: 1 }],
    reward: { xp: 2800, money: 700, items: {} },
    text: {
      en: {
        title: "The One Who Waits",
        offer: [
          "A Torvosaurus. The biggest hunter that ever comes down to the basin, and the cleverest. It doesn't chase anything. It lies on the drinking stones and lets thirst bring its meals to it.",
          "Your young herd knows it's there. So they'll wait until they can't wait any more, and then they'll go down the soft way, into the mud. That's how the Bone Pit gets its long-necks.",
          "Nobody at Sandwell can move it. I'm told you've faced worse. Get it off the stones.",
        ],
        accepted:
          "The flat stones on the pool's south side. It'll see you coming. It sees everything coming.",
        summary:
          "A Torvosaurus is lying on the only firm way down to Lastwater, waiting for the thirsty to come to it. Face it on the drinking stones south of the pool, beat it or tame it, then return to Oru.",
        reminder: "The drinking stones, south side of the pool. Get it off them.",
        complete: [
          "I watched from the bank. When it went down, it stayed down a long time. Then it got up and limped off east, into the dead trees, without once looking back at the water.",
          "And then the young ones came down the stones. Slowly, one at a time, the smallest last. All of them drank.",
          "...Now look at the water line. It's a hand lower than yesterday. We've bought them a few days. That's all.",
        ],
        completeIfTamed: [
          "I've been digging in this basin for forty years, and I've never seen a Torvosaurus follow anybody anywhere. It follows you like a thirsty calf.",
          "And as soon as it stepped off the stones, the young ones came down. Slowly, one at a time, the smallest last. All of them drank.",
          "...Now look at the water line. It's a hand lower than yesterday. We've bought them a few days. That's all.",
        ],
      },
      fr: {
        title: "Celui qui attend",
        offer: [
          "Un Torvosaurus. Le plus grand chasseur qui descende jamais dans le bassin, et le plus malin. Il ne poursuit rien. Il se couche sur les pierres où l'on boit, et laisse la soif lui amener ses repas.",
          "Ton jeune troupeau sait qu'il est là. Alors ils attendront jusqu'à ne plus pouvoir attendre, et ils descendront par le côté mou, dans la boue. C'est comme ça que la fosse aux os reçoit ses long-cous.",
          "Personne à Sandwell ne peut le faire bouger. On m'a dit que tu avais affronté pire. Chasse-le de ces pierres.",
        ],
        accepted: "Les pierres plates, au sud de la mare. Il te verra venir. Il voit tout venir.",
        summary:
          "Un Torvosaurus est couché sur le seul chemin ferme qui mène à Lastwater, et attend que la soif lui amène ses proies. Affronte-le sur les pierres au sud de la mare, bats-le ou apprivoise-le, puis retourne voir Oru.",
        reminder: "Les pierres où l'on boit, au sud de la mare. Chasse-le de là.",
        complete: [
          "J'ai regardé depuis la berge. Quand il est tombé, il est resté longtemps à terre. Puis il s'est relevé et il est parti vers l'est en boitant, dans les arbres morts, sans un regard pour l'eau.",
          "Et alors, les jeunes sont descendus par les pierres. Lentement, un par un, le plus petit en dernier. Tous ont bu.",
          "... Maintenant, regarde la ligne de l'eau. Elle a baissé d'une main depuis hier. On leur a gagné quelques jours. C'est tout.",
        ],
        completeIfTamed: [
          "Je creuse dans ce bassin depuis quarante ans, et je n'ai jamais vu un Torvosaurus suivre qui que ce soit. Il te suit comme un petit assoiffé.",
          "Et dès qu'il a quitté les pierres, les jeunes sont descendus. Lentement, un par un, le plus petit en dernier. Tous ont bu.",
          "... Maintenant, regarde la ligne de l'eau. Elle a baissé d'une main depuis hier. On leur a gagné quelques jours. C'est tout.",
        ],
      },
    },
  },
  {
    id: "sleepers-in-the-mud",
    giverId: "oru",
    turnInId: "oru",
    requires: ["the-one-who-waits"],
    level: 31,
    objectives: [{ kind: "catch", speciesId: "ceratodus", mapId: "lastwater-basin", count: 1 }],
    reward: { xp: 2000, money: 400, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Sleepers in the Mud",
        offer: [
          "When we dig a well, sometimes the stick turns up a fish. Alive, curled up in a skin of dried slime, fast asleep in mud that hasn't seen water since spring.",
          "Mud-fish. They wait out the dry years down there. My grandmother said a mud-fish always sleeps just above the water, so the diggers follow them down. And she said there was a song about where they sleep closest to the top.",
          "I've forgotten the song. But the mud-fish haven't. There are still a few awake in the pool. Tame me one, and let's see where it wants to go.",
        ],
        accepted: "Gently. They bite, and they hold on. Bring it back here when you have one.",
        summary:
          "Oru's grandmother said the mud-fish sleep just above the water hidden under the sand. Tame a Ceratodus in Lastwater Basin and bring it to Oru at Sandwell.",
        reminder: "A mud-fish, from the pool. Gently. They hold on.",
        complete: [
          "Look at it. Put it down on the clay and it doesn't flap about like a fish. It pulls itself along on those little fins, and it doesn't go back towards the pool.",
          "It goes downstream. Every time I turn it round, it turns back, downstream, towards the south of the basin.",
          "...Now I remember the song. Where the reeds stay green, the river runs under. My grandmother sang it every dry year, and I never once asked her where that was.",
        ],
      },
      fr: {
        title: "Les dormeurs de la boue",
        offer: [
          "Quand on creuse un puits, il arrive que le bâton remonte un poisson. Vivant, roulé dans une peau de bave séchée, profondément endormi dans une boue qui n'a pas vu d'eau depuis le printemps.",
          "Des poissons de boue. Ils attendent la fin des années sèches là-dessous. Ma grand-mère disait qu'un poisson de boue dort toujours juste au-dessus de l'eau, alors les puisatiers les suivent vers le bas. Et elle disait qu'il y avait une chanson sur l'endroit où ils dorment le plus près de la surface.",
          "J'ai oublié la chanson. Mais pas les poissons de boue. Il en reste quelques-uns d'éveillés dans la mare. Apprivoise-m'en un, et voyons où il veut aller.",
        ],
        accepted:
          "Doucement. Ils mordent, et ils ne lâchent pas. Rapporte-le ici quand tu en as un.",
        summary:
          "La grand-mère d'Oru disait que les poissons de boue dorment juste au-dessus de l'eau cachée sous le sable. Apprivoise un Ceratodus dans Lastwater Basin et apporte-le à Oru, à Sandwell.",
        reminder: "Un poisson de boue, de la mare. Doucement. Ils ne lâchent pas.",
        complete: [
          "Regarde-le. Pose-le sur l'argile, et il ne se débat pas comme un poisson. Il se traîne sur ses petites nageoires, et il ne repart pas vers la mare.",
          "Il part vers l'aval. Chaque fois que je le retourne, il fait demi-tour, vers l'aval, vers le sud du bassin.",
          "... Je me souviens de la chanson, maintenant. Là où les roseaux restent verts, la rivière coule dessous. Ma grand-mère la chantait à chaque année sèche, et je ne lui ai jamais demandé où c'était.",
        ],
      },
    },
  },
  {
    id: "where-the-reeds-stay-green",
    giverId: "oru",
    turnInId: "oru",
    requires: ["sleepers-in-the-mud"],
    level: 31,
    objectives: [{ kind: "visit", mapId: "lastwater-basin", area: "Greenline", count: 1 }],
    reward: { xp: 2200, money: 500, items: {} },
    text: {
      en: {
        title: "Where the Reeds Stay Green",
        offer: [
          "The old channel runs on past the pool, to the south-east corner of the basin. Nobody goes down there in a dry year. Why would you, when there's water here?",
          "But the pool will be gone in days. If the river still runs anywhere above the sand, it's down there.",
          "And the young herd will need someone to walk in front. They've never had anybody to follow. Go first, slowly, and let them see you go.",
        ],
        accepted:
          "Follow the channel past the pool. Don't look back at them: an old cow never does.",
        summary:
          "The pool is failing, and the old song says the river still runs where the reeds stay green. Walk down the old channel ahead of the young herd and find the Greenline in the south-east of Lastwater Basin, then return to Oru.",
        reminder: "Down the channel past the pool, to the south-east. Walk in front of them.",
        complete: [
          "You found it? Green reeds, and a trickle running over the sand, in the middle of all this?",
          "And they followed you. The whole young herd, down the channel in a line, the smallest last.",
          "Forty years I've dug wells a morning's walk from water I never went to look for. My grandmother knew. I just never listened to the end of the song.",
          "Your young long-necks will remember the way now. Next dry year, they'll walk straight here. Go and tell the girl with the tally bone. She'll want to know they're all still counted.",
        ],
      },
      fr: {
        title: "Là où les roseaux restent verts",
        offer: [
          "L'ancien lit continue après la mare, jusqu'au coin sud-est du bassin. Personne ne descend par là les années sèches. Pourquoi faire, puisqu'il y a de l'eau ici ?",
          "Mais la mare aura disparu dans quelques jours. Si la rivière coule encore quelque part au-dessus du sable, c'est là-bas.",
          "Et il faudra que quelqu'un marche devant le jeune troupeau. Ils n'ont jamais eu personne à suivre. Passe le premier, lentement, et laisse-les te voir partir.",
        ],
        accepted:
          "Suis le lit après la mare. Ne te retourne pas vers eux : une vieille femelle ne se retourne jamais.",
        summary:
          "La mare se meurt, et le vieux chant dit que la rivière coule encore là où les roseaux restent verts. Descends l'ancien lit devant le jeune troupeau, trouve la Greenline au sud-est de Lastwater Basin, puis retourne voir Oru.",
        reminder: "Descends le lit après la mare, vers le sud-est. Marche devant eux.",
        complete: [
          "Tu l'as trouvée ? Des roseaux verts, et un filet d'eau qui court sur le sable, au milieu de tout ça ?",
          "Et ils t'ont suivi. Tout le jeune troupeau, en file le long du lit, le plus petit en dernier.",
          "Quarante ans que je creuse des puits à une matinée de marche d'une eau que je ne suis jamais allé chercher. Ma grand-mère savait. Je n'ai jamais écouté la chanson jusqu'au bout, c'est tout.",
          "Tes jeunes long-cous se souviendront du chemin, maintenant. À la prochaine année sèche, ils viendront tout droit ici. Va le dire à la petite au bâton de compte. Elle voudra savoir qu'ils sont toujours tous comptés.",
        ],
      },
    },
  },
  {
    id: "a-herd-of-their-own",
    giverId: "oru",
    turnInId: "pell",
    requires: ["where-the-reeds-stay-green"],
    level: 31,
    objectives: [],
    reward: { xp: 1800, money: 600, items: { "clear-amber": 3 } },
    text: {
      en: {
        title: "A Herd of Their Own",
        offer: [
          "Before you go: tell your herd-keepers the well-diggers say thank you. And tell them the river comes back. It always has.",
          "When it does, the young ones will walk home up the channel, and they won't be a herd of young ones any more. Just a herd.",
        ],
        accepted: "North, up the tracks. Mind the stones on the way. Everything's thirsty.",
        summary:
          "The young long-necks have found water at the Greenline, and will remember the way. Go back north to Drumstone in the Longneck Plains and tell Pell.",
        reminder: "Pell is at Drumstone, north up the tracks. Tell her they're safe.",
        complete: [
          "All of them? Every single one, counted back?",
          "And they went down to the water behind you, in a line, because you went first. Because somebody went first.",
          "Hadu always said the herd knows its way. He's right. But somebody has to show it the way once, and then the herd remembers it.",
          "...I'm cutting one more notch. Not for a calf. For the whole of them. The first herd that ever found its own water.",
        ],
      },
      fr: {
        title: "Un troupeau à eux",
        offer: [
          "Avant de partir : dis à tes gardiens de troupeaux que les puisatiers les remercient. Et dis-leur que la rivière revient. Elle est toujours revenue.",
          "Quand elle reviendra, les jeunes remonteront le lit jusque chez eux, et ce ne sera plus un troupeau de jeunes. Juste un troupeau.",
        ],
        accepted:
          "Au nord, en suivant les traces. Attention aux pierres en chemin. Tout le monde a soif.",
        summary:
          "Les jeunes long-cous ont trouvé de l'eau à la Greenline, et ils se souviendront du chemin. Remonte au nord jusqu'à Drumstone, dans les Longneck Plains, et préviens Pell.",
        reminder: "Pell est à Drumstone, au nord en suivant les traces. Dis-lui qu'ils sont saufs.",
        complete: [
          "Tous ? Chacun d'eux, compté au retour ?",
          "Et ils sont descendus à l'eau derrière toi, en file, parce que tu passais le premier. Parce que quelqu'un passait le premier.",
          "Hadu a toujours dit que le troupeau connaît son chemin. Il a raison. Mais il faut bien que quelqu'un lui montre le chemin une fois, et après, le troupeau s'en souvient.",
          "... Je taille encore une encoche. Pas pour un petit. Pour eux tous. Le premier troupeau qui ait jamais trouvé son eau tout seul.",
        ],
      },
    },
  },
  {
    id: "a-hole-in-the-bone",
    giverId: "oru",
    turnInId: "kell",
    requires: ["the-bone-pit", "the-last-trophy"],
    level: 30,
    objectives: [{ kind: "defeat", speciesId: "stegosaurus", mapId: "lastwater-basin", count: 2 }],
    reward: { xp: 1900, money: 400, items: {} },
    text: {
      en: {
        title: "A Hole in the Bone",
        offer: [
          "Did you see the tail bone in the Bone Pit, the one with the hole right through it? Round, smooth, as wide as your thumb. And healed over. Whatever made it, the hunter lived on for years.",
          "My diggers say a horn. I say there's no horn in this basin that shape. But there is something with a point like that, at the wrong end.",
          "The plated ones, by the pool. Stand in front of one and watch what its tail does. Then bring the bone to somebody who knows a hunter's wounds. I'm told there's an old man in the red cliffs who has had most of them.",
        ],
        accepted: "Watch the tail, not the plates. The plates are for show. The tail isn't.",
        summary:
          "A hunter's tail bone in the Bone Pit has a round hole through it. Beat two Stegosaurus in Lastwater Basin to see their tails at work, then take the bone to Old Kell on his ledge in the Redcrag Badlands.",
        reminder: "Two of the plated ones. Watch the tail, then take the bone to the red cliffs.",
        complete: [
          "What's this? A tail bone, with a hole you could put your thumb through, and healed. Somebody's been carrying a present a long way for an old man.",
          "A plated one's spike. I know that hole. When I was younger than Sefa, my uncle took his whole hunt after a plated one, out on the plains. It turned its back on them, and they laughed.",
          "They stopped laughing. It swung that tail once, sideways, low, and my uncle walked with a stick until the day he died.",
          "I told you I didn't need trophies any more. I'll keep this one anyway: it isn't mine, so I can't even brag about it. Sefa will say I'm getting soft. Don't tell her she's right.",
        ],
      },
      fr: {
        title: "Un trou dans l'os",
        offer: [
          "Tu as vu l'os de queue dans la fosse aux os, celui qui est percé de part en part ? Rond, lisse, large comme ton pouce. Et ressoudé. Quoi qui l'ait fait, le chasseur a vécu encore des années.",
          "Mes puisatiers disent une corne. Moi, je dis qu'il n'y a pas de corne de cette forme dans le bassin. Mais il y a quelque chose qui a une pointe comme ça, au mauvais bout.",
          "Les dos à plaques, près de la mare. Mets-toi devant l'un d'eux et regarde ce que fait sa queue. Puis apporte l'os à quelqu'un qui connaît les blessures des chasseurs. On m'a parlé d'un vieil homme des falaises rouges qui les a presque toutes eues.",
        ],
        accepted:
          "Regarde la queue, pas les plaques. Les plaques, c'est pour la parade. La queue, non.",
        summary:
          "Un os de queue de chasseur, dans la fosse aux os, est percé d'un trou rond. Bats deux Stegosaurus dans Lastwater Basin pour voir leur queue à l'œuvre, puis apporte l'os au vieux Kell, sur son rebord des Redcrag Badlands.",
        reminder: "Deux dos à plaques. Regarde la queue, puis apporte l'os aux falaises rouges.",
        complete: [
          "Qu'est-ce que c'est ? Un os de queue, avec un trou où passer le pouce, et ressoudé. Quelqu'un a porté un cadeau bien loin pour un vieil homme.",
          "La pointe d'un dos à plaques. Je connais ce trou. Quand j'étais plus jeune que Sefa, mon oncle a lancé toute sa chasse après un dos à plaques, dans les plaines. Il leur a tourné le dos, et ils ont ri.",
          "Ils ont arrêté de rire. Il a balancé sa queue une fois, de côté, bas, et mon oncle a marché avec un bâton jusqu'à sa mort.",
          "Je t'ai dit que je n'avais plus besoin de trophées. Je garde celui-là quand même : il n'est pas à moi, je ne peux même pas m'en vanter. Sefa dira que je m'adoucis. Ne lui dis pas qu'elle a raison.",
        ],
      },
    },
  },
  {
    id: "taller-than-the-painting",
    giverId: "ysa",
    turnInId: "ysa",
    requires: ["the-last-pool"],
    level: 31,
    objectives: [
      { kind: "defeat", speciesId: "brachiosaurus", mapId: "lastwater-basin", count: 1 },
    ],
    reward: { xp: 2100, money: 500, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "Taller Than the Painting",
        offer: [
          "You've been to the end of the river? Then tell me something, little one. The long-necks in our cave painting: do you remember how my grandmother drew them?",
          "Their heads above the treetops. Higher than Hadu's long-necks ever stand. I always thought she drew them big because they were in a song.",
          "But a dry year brings everything down to the last water, even what lives too far away to be seen in a wet one. If the giants of the painting are real, that's where they'll be drinking. Stand in front of one for me. Then come and tell me how far you had to look up.",
        ],
        accepted: "Go on. And when you find one, don't forget to look at it before you face it.",
        summary:
          "Ysa wonders if the giants of the cave painting, with their heads above the trees, are real. Find and beat a Brachiosaurus in Lastwater Basin, then return to Ysa in Verdant Hollow.",
        reminder: "The giants of the painting. If they're anywhere, they're at the last water.",
        complete: [
          "Its shoulders higher than its hips, and its head so far up you had to step back to see it? Like a tree that walks?",
          "Then she didn't draw them big for the song. She drew them as they are.",
          "Come into the cave with me. Look: the head above the trees, just where you said. Her hand was steadier than mine will ever be.",
          "My grandmother saw one. Now so have you. That's how a painting stays true, little one: someone has to go and look again.",
        ],
      },
      fr: {
        title: "Plus grand que la peinture",
        offer: [
          "Tu es allé jusqu'au bout de la rivière ? Alors dis-moi une chose, petit. Les long-cous de notre peinture, dans la grotte : tu te souviens comment ma grand-mère les a dessinés ?",
          "La tête au-dessus des arbres. Plus haut que les long-cous de Hadu ne se tiendront jamais. J'ai toujours cru qu'elle les avait faits grands parce qu'ils étaient dans une chanson.",
          "Mais une année sèche fait descendre tout le monde jusqu'à la dernière eau, même ce qui vit trop loin pour qu'on le voie les années humides. Si les géants de la peinture existent, c'est là qu'ils boiront. Va te tenir devant l'un d'eux pour moi. Puis reviens me dire jusqu'où tu as dû lever les yeux.",
        ],
        accepted:
          "Vas-y. Et quand tu en trouveras un, n'oublie pas de le regarder avant de l'affronter.",
        summary:
          "Ysa se demande si les géants de la peinture de la grotte, la tête au-dessus des arbres, existent vraiment. Trouve et bats un Brachiosaurus dans Lastwater Basin, puis retourne voir Ysa à Verdant Hollow.",
        reminder: "Les géants de la peinture. S'ils sont quelque part, c'est à la dernière eau.",
        complete: [
          "Les épaules plus hautes que les hanches, et la tête si haut que tu as dû reculer pour la voir ? Comme un arbre qui marche ?",
          "Alors elle ne les a pas faits grands pour la chanson. Elle les a dessinés tels qu'ils sont.",
          "Viens dans la grotte avec moi. Regarde : la tête au-dessus des arbres, juste comme tu dis. Sa main était plus sûre que la mienne ne le sera jamais.",
          "Ma grand-mère en a vu un. Toi aussi, maintenant. C'est comme ça qu'une peinture reste vraie, petit : il faut que quelqu'un retourne regarder.",
        ],
      },
    },
  },
];
