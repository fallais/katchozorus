import type { QuestContent } from "./questContent";

/**
 * Grey snow falls on Ilka's paintings in summer, blown from the Greyhead, an old mountain east of
 * the heights. Under it, the night-fishers of Torchreed watch their nights go quiet: the
 * cone-flowers are buried, the eye-wings that drank from them are gone, and everything that ate
 * them is starving. Joro's grandmother had a song about it, and only the west remembers how it ends.
 */
export const ASHMERE_QUESTS: readonly QuestContent[] = [
  {
    id: "grey-snow-in-summer",
    giverId: "ilka",
    turnInId: "joro",
    requires: ["a-herd-of-their-own"],
    level: 32,
    objectives: [],
    reward: { xp: 1600, money: 300, items: {} },
    text: {
      en: {
        title: "Grey Snow in Summer",
        offer: [
          "Look at this painting. That grey isn't mine. It fell on the wall three mornings running, fine as flour, and it smears when I brush it off. In the middle of summer.",
          "The wind's from the east. Past the woods there's an old mountain the night-fishers call the Greyhead. It has breathed a little smoke since before my grandmother was born, never more. Now it's breathing like the Smoking Rift.",
          "The night-fishers live right under it, on the shore of Ashmere. Go east and see that they're all right. And tell me what the grey snow looks like where it lies thick.",
        ],
        accepted:
          "Take the trail east from the river. Follow the grey: it gets thicker the closer you get.",
        summary:
          "Grey snow is falling on Ilka's paintings in summer, blown from an old mountain east of the heights. Take the trail east from Greypine Heights to the night-fishers' camp at Torchreed, in Ashmere Woods, and see that they are all right.",
        reminder: "East, past the river. Follow the grey snow to the night-fishers.",
        complete: [
          "From the heights? Through all that? Sit down and shake it out of your hair. You're the first visitor since the grey snow began.",
          "I'm Joro. We fish at night here, by torchlight, and sleep through the day. Lately there's hardly any difference: the days are as dim as dusk.",
          "We sweep the camp every morning, and by evening it's grey again. But that's not what keeps me awake. Stay by the fire tonight and listen. You'll hear what's wrong.",
        ],
      },
      fr: {
        title: "Neige grise en été",
        offer: [
          "Regarde cette peinture. Ce gris-là n'est pas de moi. Il est tombé sur la paroi trois matins de suite, fin comme de la farine, et il bave quand je l'époussette. En plein été.",
          "Le vent vient de l'est. Au-delà des bois, il y a une vieille montagne que les pêcheurs de nuit appellent la Greyhead. Elle soufflait un peu de fumée depuis avant la naissance de ma grand-mère, jamais plus. Maintenant, elle souffle comme la Smoking Rift.",
          "Les pêcheurs de nuit vivent juste en dessous, au bord d'Ashmere. Va vers l'est et assure-toi qu'ils vont bien. Et raconte-moi à quoi ressemble la neige grise là où elle est épaisse.",
        ],
        accepted:
          "Prends le sentier vers l'est depuis la rivière. Suis le gris : il s'épaissit à mesure que tu approches.",
        summary:
          "De la neige grise tombe en plein été sur les peintures d'Ilka, soufflée par une vieille montagne à l'est des hauteurs. Prends le sentier vers l'est depuis les Greypine Heights jusqu'au camp des pêcheurs de nuit, à Torchreed, dans les Ashmere Woods, et assure-toi qu'ils vont bien.",
        reminder: "À l'est, après la rivière. Suis la neige grise jusqu'aux pêcheurs de nuit.",
        complete: [
          "Depuis les hauteurs ? À travers tout ça ? Assieds-toi et secoue-toi les cheveux. Tu es le premier visiteur depuis que la neige grise a commencé.",
          "Je suis Joro. Ici, on pêche la nuit, à la lueur des torches, et on dort le jour. Ces temps-ci, ça ne fait presque plus de différence : les jours sont aussi sombres que le crépuscule.",
          "On balaie le camp chaque matin, et le soir il est de nouveau gris. Mais ce n'est pas ça qui m'empêche de dormir. Reste près du feu ce soir et écoute. Tu entendras ce qui ne va pas.",
        ],
      },
    },
  },
  {
    id: "the-quiet-nights",
    giverId: "joro",
    turnInId: "joro",
    requires: ["grey-snow-in-summer"],
    level: 32,
    objectives: [{ kind: "catch", speciesId: "volaticotherium", mapId: "ashmere-woods", count: 1 }],
    reward: { xp: 1800, money: 0, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "The Quiet Nights",
        offer: [
          "Hear that? Nothing. That's what's wrong.",
          "Ashmere nights used to be loud. Eye-wings around our torches, thick as falling leaves. Gliders chittering from pine to pine after them. We fished to it. My children slept to it.",
          "Now the torches burn and nothing comes. And in the mornings we find gliders on the ground under the pines, too weak to climb back up. Catch one for me. Gently. I want to see what's wrong with it.",
        ],
        accepted: "They glide down out of the pines at dusk. The ones that still can.",
        summary:
          "The nights at Ashmere have gone quiet, and furred gliders are falling out of the pines too weak to climb. Tame a Volaticotherium in Ashmere Woods and bring it to Joro at Torchreed.",
        reminder: "A glider, from the pines. Gently.",
        complete: [
          "Look how light it is. You can feel every rib under the fur. It isn't sick. It's starving.",
          "Gliders eat eye-wings, and there are no eye-wings. Last summer it would have caught ten in a night, around our torches.",
          "So where have the eye-wings gone? ...They drink from the cone-flowers in the Starcone Glade. Every night, the same flowers. I haven't been up there since the grey snow began.",
        ],
      },
      fr: {
        title: "Les nuits silencieuses",
        offer: [
          "Tu entends ? Rien. Voilà ce qui ne va pas.",
          "Les nuits d'Ashmere étaient bruyantes. Des ailes-à-yeux autour de nos torches, serrées comme des feuilles qui tombent. Des planeurs qui piaillaient de pin en pin derrière elles. On pêchait avec ce bruit. Mes enfants s'endormaient avec.",
          "Maintenant, les torches brûlent et rien ne vient. Et le matin, on trouve des planeurs par terre sous les pins, trop faibles pour remonter. Attrapes-en un pour moi. Doucement. Je veux voir ce qu'il a.",
        ],
        accepted:
          "Ils descendent des pins en planant au crépuscule. Ceux qui en sont encore capables.",
        summary:
          "Les nuits d'Ashmere sont devenues silencieuses, et des planeurs à fourrure tombent des pins, trop faibles pour grimper. Apprivoise un Volaticotherium dans les Ashmere Woods et amène-le à Joro, à Torchreed.",
        reminder: "Un planeur, des pins. Doucement.",
        complete: [
          "Regarde comme il est léger. On sent chaque côte sous la fourrure. Il n'est pas malade. Il meurt de faim.",
          "Les planeurs mangent des ailes-à-yeux, et il n'y a plus d'ailes-à-yeux. L'été dernier, il en aurait attrapé dix en une nuit, autour de nos torches.",
          "Alors, où sont passées les ailes-à-yeux ? ... Elles boivent aux fleurs-cônes de la Starcone Glade. Toutes les nuits, les mêmes fleurs. Je ne suis pas monté là-haut depuis que la neige grise a commencé.",
        ],
      },
    },
  },
  {
    id: "under-the-grey",
    giverId: "joro",
    turnInId: "joro",
    requires: ["the-quiet-nights"],
    level: 33,
    objectives: [{ kind: "visit", mapId: "ashmere-woods", area: "Starcone Glade", count: 1 }],
    reward: { xp: 1900, money: 400, items: {} },
    text: {
      en: {
        title: "Under the Grey",
        offer: [
          "The Starcone Glade is up the north trail, past the huts. When the cone-flowers open at night, the whole glade smells sweet, and the eye-wings come to drink from them in clouds.",
          "I've got nets out that won't empty themselves. Go up and look at the cone-flowers for me. Tell me they're still there.",
        ],
        accepted:
          "North trail, past the huts. You'll know the glade: it's the only place in the woods without pines.",
        summary:
          "The eye-wings drank from the cone-flowers of the Starcone Glade. Go up the north trail from Torchreed and see whether the cone-flowers are still there, then return to Joro.",
        reminder: "The Starcone Glade, up the north trail. Tell me they're still there.",
        complete: [
          "Buried? All of them? ...Bowed over and grey, with nothing open. No flowers, no sweet drops. No eye-wings. No gliders.",
          "My grandmother had a song about this. 'The Greyhead breathes, the grey snow falls, the lake lies still, the night goes quiet.' She called it the Quiet. I thought it was only a song, something to sing at the nets.",
          "There was more of it. A last verse. I never listened to that part. It was the slow part, and I was young, and the fish were biting.",
        ],
      },
      fr: {
        title: "Sous le gris",
        offer: [
          "La Starcone Glade est en haut du sentier nord, après les huttes. Quand les fleurs-cônes s'ouvrent la nuit, toute la clairière sent le sucre, et les ailes-à-yeux viennent y boire par nuées.",
          "J'ai des filets dehors qui ne vont pas se vider tout seuls. Monte voir les fleurs-cônes pour moi. Dis-moi qu'elles sont toujours là.",
        ],
        accepted:
          "Le sentier nord, après les huttes. Tu reconnaîtras la clairière : c'est le seul endroit des bois sans pins.",
        summary:
          "Les ailes-à-yeux buvaient aux fleurs-cônes de la Starcone Glade. Monte par le sentier nord depuis Torchreed, regarde si les fleurs-cônes sont toujours là, puis retourne voir Joro.",
        reminder: "La Starcone Glade, en haut du sentier nord. Dis-moi qu'elles sont toujours là.",
        complete: [
          "Ensevelies ? Toutes ? ... Courbées et grises, rien d'ouvert. Pas de fleurs, pas de gouttes sucrées. Pas d'ailes-à-yeux. Pas de planeurs.",
          "Ma grand-mère avait une chanson là-dessus. « La Greyhead souffle, la neige grise tombe, le lac se tait, la nuit fait silence. » Elle appelait ça le Silence. Je croyais que ce n'était qu'une chanson, un air pour les filets.",
          "Il y en avait plus. Un dernier couplet. Je n'ai jamais écouté ce passage-là. C'était le passage lent, j'étais jeune, et le poisson mordait.",
        ],
      },
    },
  },
  {
    id: "crests-by-torchlight",
    giverId: "joro",
    turnInId: "joro",
    requires: ["under-the-grey"],
    level: 34,
    objectives: [
      { kind: "defeat", speciesId: "monolophosaurus", mapId: "ashmere-woods", count: 3 },
    ],
    reward: { xp: 2100, money: 500, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Crests by Torchlight",
        offer: [
          "Last night something big walked along the shore, right past the huts. This morning there were crest marks in the ash by every door, where it bent down to sniff.",
          "Crested hunters. They used to keep to the mountain's flanks and follow the herds. The herds have gone. The hunters haven't.",
          "They're hungry, and we're the only thing in the woods that still smells of food. Drive them off before one of them finds out how thin a hut wall is.",
        ],
        accepted:
          "They come down from the mountain side. Keep your torch high: they're too hungry to fear it now.",
        summary:
          "Hungry Monolophosaurus have started prowling the shore around Torchreed at night. Beat three of them in Ashmere Woods, then return to Joro.",
        reminder: "Three crested hunters. Then maybe we'll sleep.",
        complete: [
          "Three. The rest went back up the mountain. I'll sleep tonight for the first time in a week. In the day, I mean.",
          "But I keep thinking. The herds left the woods because there's nothing green to eat. The hunters came to us because the herds left. The gliders fall because the eye-wings are gone.",
          "Everything here is hungry. And everything that's hungry is starting to look at the one green place left: our garden.",
        ],
      },
      fr: {
        title: "Des crêtes à la lueur des torches",
        offer: [
          "Cette nuit, quelque chose de grand a longé la rive, juste devant les huttes. Ce matin, il y avait des marques de crête dans la cendre devant chaque porte, là où il s'est penché pour renifler.",
          "Des chasseurs à crête. Avant, ils restaient sur les flancs de la montagne et suivaient les troupeaux. Les troupeaux sont partis. Les chasseurs, non.",
          "Ils ont faim, et nous sommes la seule chose dans ces bois qui sente encore la nourriture. Chasse-les avant que l'un d'eux découvre à quel point un mur de hutte est mince.",
        ],
        accepted:
          "Ils descendent du flanc de la montagne. Garde ta torche haute : ils ont trop faim pour en avoir peur maintenant.",
        summary:
          "Des Monolophosaurus affamés rôdent la nuit sur la rive autour de Torchreed. Bats-en trois dans les Ashmere Woods, puis retourne voir Joro.",
        reminder: "Trois chasseurs à crête. Après, on dormira peut-être.",
        complete: [
          "Trois. Les autres sont remontés vers la montagne. Je vais dormir ce soir pour la première fois depuis une semaine. Enfin, dans la journée.",
          "Mais je n'arrête pas d'y penser. Les troupeaux ont quitté les bois parce qu'il n'y a plus rien de vert à manger. Les chasseurs sont venus chez nous parce que les troupeaux sont partis. Les planeurs tombent parce que les ailes-à-yeux ont disparu.",
          "Tout le monde a faim ici. Et tout ce qui a faim commence à regarder le seul coin vert qui reste : notre jardin.",
        ],
      },
    },
  },
  {
    id: "the-neck-over-the-fence",
    giverId: "joro",
    turnInId: "joro",
    requires: ["crests-by-torchlight"],
    level: 35,
    objectives: [{ kind: "setBattle", setBattleId: "garden-mamenchisaurus", count: 1 }],
    reward: { xp: 3000, money: 800, items: {} },
    text: {
      en: {
        title: "The Neck Over the Fence",
        offer: [
          "We sweep the garden twice a day: ferns and horsetails behind a fence, for salves, and for the children's sore throats. It's the only green for a day's walk in any direction.",
          "This morning half of it was gone. Not trampled. Cropped, neat as a knife, from outside the fence. There are prints out there as big as a hut floor, and the neck that goes with them reaches over a fence without bending.",
          "It's still out there, behind the garden. Tonight it'll finish what's left, and then there'll be nothing green at all. Move it on.",
        ],
        accepted: "Behind the garden, on the south side. You can't miss it. Look up.",
        summary:
          "A Mamenchisaurus has found Torchreed's swept garden and is eating it over the fence. Face it behind the garden, beat it or tame it, then return to Joro.",
        reminder: "Behind the garden. Look up.",
        complete: [
          "It pulled its head back over the fence and walked off along the shore. Slowly. It stopped at every grey fern on the way, sniffed it, and went on.",
          "I wanted to be angry with it. But it wasn't stealing. It was looking for green, and it found the only green there was. Same as the gliders. Same as the hunters. Same as us.",
          "Half a garden left. That won't last the summer. And the Greyhead is still breathing.",
        ],
        completeIfTamed: [
          "It follows you. A neck that long, and it ducks under the hut eaves to stay close to you. I've never seen anything so big be so careful.",
          "I wanted to be angry with it. But it wasn't stealing. It was looking for green, and it found the only green there was. Same as the gliders. Same as the hunters. Same as us.",
          "Half a garden left. That won't last the summer. And the Greyhead is still breathing.",
        ],
      },
      fr: {
        title: "Le cou par-dessus la clôture",
        offer: [
          "On balaie le jardin deux fois par jour : des fougères et des prêles derrière une clôture, pour les baumes, et pour les maux de gorge des enfants. C'est le seul coin vert à une journée de marche à la ronde.",
          "Ce matin, la moitié avait disparu. Pas piétinée. Broutée, net comme au couteau, depuis l'extérieur de la clôture. Il y a des empreintes dehors grandes comme le sol d'une hutte, et le cou qui va avec passe par-dessus une clôture sans se plier.",
          "Il est toujours là, derrière le jardin. Cette nuit, il finira ce qui reste, et alors il n'y aura plus rien de vert du tout. Fais-le partir.",
        ],
        accepted: "Derrière le jardin, côté sud. Tu ne peux pas le manquer. Lève les yeux.",
        summary:
          "Un Mamenchisaurus a trouvé le jardin balayé de Torchreed et le mange par-dessus la clôture. Affronte-le derrière le jardin, bats-le ou apprivoise-le, puis retourne voir Joro.",
        reminder: "Derrière le jardin. Lève les yeux.",
        complete: [
          "Il a retiré sa tête de par-dessus la clôture et il est parti le long de la rive. Lentement. Il s'est arrêté à chaque fougère grise en chemin, l'a reniflée, et a continué.",
          "J'avais envie de lui en vouloir. Mais il ne volait pas. Il cherchait du vert, et il a trouvé le seul vert qui restait. Comme les planeurs. Comme les chasseurs. Comme nous.",
          "La moitié d'un jardin. Ça ne tiendra pas l'été. Et la Greyhead souffle toujours.",
        ],
        completeIfTamed: [
          "Il te suit. Un cou aussi long, et il se baisse sous l'avant-toit des huttes pour rester près de toi. Je n'ai jamais vu une bête si grande faire si attention.",
          "J'avais envie de lui en vouloir. Mais il ne volait pas. Il cherchait du vert, et il a trouvé le seul vert qui restait. Comme les planeurs. Comme les chasseurs. Comme nous.",
          "La moitié d'un jardin. Ça ne tiendra pas l'été. Et la Greyhead souffle toujours.",
        ],
      },
    },
  },
  {
    id: "the-last-verse",
    giverId: "joro",
    turnInId: "ysa",
    requires: ["the-neck-over-the-fence"],
    level: 35,
    objectives: [],
    reward: { xp: 2000, money: 400, items: {} },
    text: {
      en: {
        title: "The Last Verse",
        offer: [
          "My grandmother didn't make that song up. She learned it from a woman who came over the heights from the west, long ago, carrying a sick child. Somebody in the west must still know how it ends.",
          "You came from the west. If anyone there still keeps the old songs, ask them for the last verse. I want to know what my grandmother knew, the part I didn't listen to.",
        ],
        accepted:
          "'The Greyhead breathes, the grey snow falls, the lake lies still, the night goes quiet.' That's all I have. Take it with you.",
        summary:
          "Joro's grandmother's song about the Quiet came from the west, and he never learned how it ends. Take the song to Elder Ysa at Fernhollow, in Verdant Hollow, and ask her for the last verse.",
        reminder: "Someone in the west who keeps the old songs. Ask for the last verse.",
        complete: [
          "'...the lake lies still, the night goes quiet.' Where did you hear that? Nobody has sung that to me since I was smaller than you.",
          "My grandmother sang it to me when I had the fever. I never knew the grey snow was real, or the lake. I thought it was a song about being ill.",
          "And it is, little one. It's a song about getting better. Listen: 'Then ferns come first, then flowers, then wings, and the night sings again.'",
        ],
      },
      fr: {
        title: "Le dernier couplet",
        offer: [
          "Ma grand-mère n'a pas inventé cette chanson. Elle l'a apprise d'une femme venue de l'ouest par les hauteurs, il y a longtemps, avec un enfant malade dans les bras. Quelqu'un, à l'ouest, doit encore savoir comment elle finit.",
          "Tu viens de l'ouest. Si quelqu'un là-bas garde encore les vieilles chansons, demande-lui le dernier couplet. Je veux savoir ce que ma grand-mère savait, le passage que je n'ai pas écouté.",
        ],
        accepted:
          "« La Greyhead souffle, la neige grise tombe, le lac se tait, la nuit fait silence. » C'est tout ce que j'ai. Emporte-le.",
        summary:
          "La chanson de la grand-mère de Joro sur le Silence venait de l'ouest, et il n'a jamais appris comment elle finit. Porte la chanson à l'ancienne Ysa, à Fernhollow dans le Verdant Hollow, et demande-lui le dernier couplet.",
        reminder:
          "Quelqu'un à l'ouest qui garde les vieilles chansons. Demande-lui le dernier couplet.",
        complete: [
          "« ... le lac se tait, la nuit fait silence. » Où as-tu entendu ça ? Personne ne me l'a chanté depuis que j'étais plus petite que toi.",
          "Ma grand-mère me la chantait quand j'avais la fièvre. Je n'ai jamais su que la neige grise était vraie, ni le lac. Je croyais que c'était une chanson sur la maladie.",
          "Et c'en est une, petit. C'est une chanson sur la guérison. Écoute : « Puis les fougères d'abord, puis les fleurs, puis les ailes, et la nuit chante à nouveau. »",
        ],
      },
    },
  },
  {
    id: "ferns-first",
    giverId: "ysa",
    turnInId: "joro",
    requires: ["the-last-verse"],
    level: 35,
    objectives: [{ kind: "visit", mapId: "ashmere-woods", area: "Fiddlehead Slope", count: 1 }],
    reward: { xp: 2400, money: 500, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "Ferns First",
        offer: [
          "Ferns come first. That's the line that matters, and it's true: after a fire, after a flood, after a landslide, the ferns are always back first. Their roots sleep in the ground, the way your mud-fish slept in the sand, and they wait.",
          "Go back to the lake. Look where the grey lies thinnest, where the wind blows it off the slopes. If the song is right, something green is already waking there.",
          "Then sing your night-fisher the rest of his grandmother's song. Every word.",
        ],
        accepted: "Where the wind blows the grey away. That's where the ground breathes first.",
        summary:
          "Ysa knows the last verse: ferns come first, then flowers, then wings, and the night sings again. Go back to Ashmere Woods, look for green on the Fiddlehead Slope under the Greyhead, where the wind keeps the ash thin, then tell Joro at Torchreed.",
        reminder: "Where the wind blows the grey away. Then sing him the rest.",
        complete: [
          "Ferns? On the slope under the Greyhead? Green, through the grey, curled up tight like a sleeping glider's tail?",
          "'Then ferns come first, then flowers, then wings, and the night sings again.' ...So it isn't a song about the end. It's a song about waiting.",
          "We'll light the torches again tonight. Every night. Not for the fish. So that when the eye-wings come back, they'll know where we are.",
        ],
      },
      fr: {
        title: "Les fougères d'abord",
        offer: [
          "Les fougères d'abord. C'est ce vers-là qui compte, et il dit vrai : après un feu, après une crue, après un éboulement, les fougères reviennent toujours les premières. Leurs racines dorment dans le sol, comme ton poisson de boue dormait dans le sable, et elles attendent.",
          "Retourne au lac. Regarde là où le gris est le plus mince, là où le vent le chasse des pentes. Si la chanson dit vrai, quelque chose de vert s'y réveille déjà.",
          "Puis chante à ton pêcheur de nuit la fin de la chanson de sa grand-mère. Chaque mot.",
        ],
        accepted: "Là où le vent chasse le gris. C'est là que le sol respire en premier.",
        summary:
          "Ysa connaît le dernier couplet : les fougères d'abord, puis les fleurs, puis les ailes, et la nuit chante à nouveau. Retourne dans les Ashmere Woods, cherche du vert sur la Fiddlehead Slope sous la Greyhead, où le vent garde la cendre mince, puis préviens Joro à Torchreed.",
        reminder: "Là où le vent chasse le gris. Puis chante-lui la fin.",
        complete: [
          "Des fougères ? Sur la pente sous la Greyhead ? Vertes, à travers le gris, enroulées serrées comme la queue d'un planeur endormi ?",
          "« Puis les fougères d'abord, puis les fleurs, puis les ailes, et la nuit chante à nouveau. » ... Alors ce n'est pas une chanson sur la fin. C'est une chanson sur l'attente.",
          "On rallumera les torches ce soir. Tous les soirs. Pas pour le poisson. Pour que, quand les ailes-à-yeux reviendront, elles sachent où nous sommes.",
        ],
      },
    },
  },
  {
    id: "the-night-sings-again",
    giverId: "joro",
    turnInId: "ilka",
    requires: ["ferns-first"],
    level: 36,
    objectives: [{ kind: "catch", speciesId: "kalligramma", mapId: "ashmere-woods", count: 1 }],
    reward: { xp: 3200, money: 800, items: { "clear-amber": 3 } },
    text: {
      en: {
        title: "The Night Sings Again",
        offer: [
          "Last night I was the last one at the fire, and something came to the torch. Just one. Wings as wide as my hand, and on each wing an eye, looking right at me.",
          "An eye-wing. The first one back. The cone-flowers on the slope must be opening already.",
          "Ilka sent you to see whether we were all right. Tame an eye-wing and take it to her: she'll want to paint it. And tell her we are.",
        ],
        accepted: "They come to the torches at dusk now. Only a few. Don't take more than one.",
        summary:
          "The first eye-wings are coming back to Torchreed's torches. Tame a Kalligramma in Ashmere Woods and take it to Ilka at Coldspring, in Greypine Heights, to tell her the night-fishers are all right.",
        reminder: "One eye-wing, for Ilka. Tell her we're all right.",
        complete: [
          "The night-fishers are all right? Good. Good. ...And what's this you've brought me?",
          "Oh. It's looking at me. No, its wings are: two great dark eyes, and the creature itself hiding behind them, small and brown, sipping. Clever thing.",
          "I'll paint it here, beside the grey snow on my wall. I never washed that off, in the end. A Quiet, and then the first wing after it. That's a painting worth keeping.",
        ],
      },
      fr: {
        title: "La nuit chante à nouveau",
        offer: [
          "Hier soir, j'étais le dernier au feu, et quelque chose est venu à la torche. Une seule. Des ailes larges comme ma main, et sur chaque aile un œil, qui me regardait droit.",
          "Une aile-à-yeux. La première revenue. Les fleurs-cônes de la pente doivent déjà s'ouvrir.",
          "Ilka t'a envoyé voir si nous allions bien. Apprivoise une aile-à-yeux et porte-la-lui : elle voudra la peindre. Et dis-lui que oui.",
        ],
        accepted:
          "Elles viennent aux torches au crépuscule, maintenant. Quelques-unes seulement. N'en prends pas plus d'une.",
        summary:
          "Les premières ailes-à-yeux reviennent aux torches de Torchreed. Apprivoise un Kalligramma dans les Ashmere Woods et porte-le à Ilka, à Coldspring dans les Greypine Heights, pour lui dire que les pêcheurs de nuit vont bien.",
        reminder: "Une aile-à-yeux, pour Ilka. Dis-lui que nous allons bien.",
        complete: [
          "Les pêcheurs de nuit vont bien ? Bien. Bien. ... Et qu'est-ce que tu m'apportes là ?",
          "Oh. Elle me regarde. Non, ce sont ses ailes : deux grands yeux sombres, et la bête elle-même cachée derrière, petite et brune, qui boit. Maligne.",
          "Je vais la peindre ici, à côté de la neige grise sur ma paroi. Finalement, je ne l'ai jamais lavée. Un Silence, et puis la première aile après lui. Voilà une peinture qui vaut d'être gardée.",
        ],
      },
    },
  },
  {
    id: "the-net-thief",
    giverId: "joro",
    turnInId: "joro",
    requires: ["the-quiet-nights"],
    level: 33,
    objectives: [{ kind: "catch", speciesId: "castorocauda", mapId: "ashmere-woods", count: 1 }],
    reward: { xp: 1800, money: 300, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "The Net Thief",
        offer: [
          "Something has been at our underwater nets. Every morning the fish are gone and the knots are bitten through, neat as you please. The children say it's the lake-spirit.",
          "The lake-spirit doesn't leave tail prints in the mud: flat ones, wide as a paddle, with scales on them. And there's fur caught in the knots. Fur!",
          "Catch me the thief. I want to see what kind of spirit has fur and scales at once.",
        ],
        accepted:
          "It works at night along the shore, the same as us. Look for ripples where there's no wind.",
        summary:
          "Something with fur and a flat, scaly tail is stealing fish from Torchreed's underwater nets. Tame a Castorocauda in Ashmere Woods and bring it to Joro.",
        reminder: "The net thief. Fur, scales and a tail like a paddle.",
        complete: [
          "Look at it! A tail like a paddle, scaled like a fish, and fur on all the rest, thick and oily so the water runs straight off. And teeth bent back like fish-hooks.",
          "It swims better than any of us. No wonder it doesn't bother catching its own fish: it lets us do the work, then helps itself.",
          "...It's had a hard summer too, I suppose. We'll leave one net for it. The children can go on calling it the lake-spirit. It's a better story.",
        ],
      },
      fr: {
        title: "Le voleur de filets",
        offer: [
          "Quelque chose s'en prend à nos filets sous l'eau. Chaque matin, le poisson a disparu et les nœuds sont rongés, bien proprement. Les enfants disent que c'est l'esprit du lac.",
          "L'esprit du lac ne laisse pas d'empreintes de queue dans la boue : plates, larges comme une pagaie, avec des écailles. Et il y a des poils pris dans les nœuds. Des poils !",
          "Attrape-moi ce voleur. Je veux voir quel genre d'esprit a des poils et des écailles à la fois.",
        ],
        accepted:
          "Il travaille la nuit le long de la rive, comme nous. Cherche des rides sur l'eau là où il n'y a pas de vent.",
        summary:
          "Une bête à fourrure et à queue plate et écailleuse vole le poisson des filets immergés de Torchreed. Apprivoise un Castorocauda dans les Ashmere Woods et amène-le à Joro.",
        reminder: "Le voleur de filets. Des poils, des écailles et une queue comme une pagaie.",
        complete: [
          "Regarde-le ! Une queue comme une pagaie, écailleuse comme un poisson, et de la fourrure partout ailleurs, épaisse et grasse pour que l'eau glisse dessus. Et des dents recourbées comme des hameçons.",
          "Il nage mieux que n'importe lequel d'entre nous. Pas étonnant qu'il ne prenne pas la peine de pêcher lui-même : il nous laisse faire le travail, puis il se sert.",
          "... Lui aussi a passé un dur été, j'imagine. On lui laissera un filet. Les enfants peuvent continuer à l'appeler l'esprit du lac. C'est une meilleure histoire.",
        ],
      },
    },
  },
  {
    id: "kept-in-grey",
    giverId: "maren",
    turnInId: "maren",
    requires: ["ferns-first", "stone-and-colour"],
    level: 35,
    objectives: [{ kind: "visit", mapId: "ashmere-woods", area: "Banded Cliff", count: 1 }],
    reward: { xp: 2200, money: 600, items: {} },
    text: {
      en: {
        title: "Kept in Grey",
        offer: [
          "A trader from the east brought me this. Grey stone, split clean, and inside it a glider. Not just its bones: its fur, hair by hair, and the skin stretched between its legs.",
          "My lagoon's bitter water keeps feathers and bones. Nothing I've ever split kept fur. Whatever buried this one was quicker and gentler than anything I know.",
          "The trader said it came from the lake under the smoking mountain. You've been there. Find where that lake keeps its stones.",
        ],
        accepted:
          "Look for a bank the water has cut into. The lake will have stacked its pages there, the way the lagoon does.",
        summary:
          "A trader brought Maren a grey stone from the east that holds a glider's fur, hair by hair. Find where Ashmere keeps its stones, at the Banded Cliff on the lake's east bank, then return to Maren at Flatstone, in Stillwater Lagoon.",
        reminder: "A cut bank by the lake under the smoking mountain. Count the pages.",
        complete: [
          "Pale bands, between thick dark mud? Eleven of them? ...Sit down. Let me think out loud.",
          "The dark mud is the lake, laying a little down every year. Each pale band is a grey snow. Whatever falls into the water while the grey snow comes down is buried soft and quick, fur and all, before anything can eat it. That's my glider.",
          "Eleven Quiets, one on top of another. And above every one of them, the dark mud starts again, full of life. That lake has gone quiet eleven times, and it has come back eleven times. The stone has been saying so all along. We only had to count.",
        ],
      },
      fr: {
        title: "Gardé dans le gris",
        offer: [
          "Un marchand venu de l'est m'a apporté ça. Une pierre grise, fendue net, et dedans un planeur. Pas seulement ses os : sa fourrure, poil par poil, et la peau tendue entre ses pattes.",
          "L'eau amère de ma lagune garde les plumes et les os. Rien de ce que j'ai fendu n'a jamais gardé de fourrure. Ce qui a enseveli celui-là était plus rapide et plus doux que tout ce que je connais.",
          "Le marchand dit qu'elle vient du lac sous la montagne qui fume. Tu y es allé. Trouve où ce lac garde ses pierres.",
        ],
        accepted:
          "Cherche une berge que l'eau a creusée. Le lac y aura empilé ses pages, comme le fait la lagune.",
        summary:
          "Un marchand a apporté à Maren une pierre grise venue de l'est, qui garde la fourrure d'un planeur poil par poil. Trouve où Ashmere garde ses pierres, à la Banded Cliff sur la rive est du lac, puis retourne voir Maren à Flatstone, dans la Stillwater Lagoon.",
        reminder: "Une berge creusée, au bord du lac sous la montagne qui fume. Compte les pages.",
        complete: [
          "Des bandes pâles, entre d'épaisses couches de boue sombre ? Onze ? ... Assieds-toi. Laisse-moi réfléchir à voix haute.",
          "La boue sombre, c'est le lac, qui en dépose un peu chaque année. Chaque bande pâle est une neige grise. Ce qui tombe dans l'eau pendant que la neige grise descend est enseveli doucement et vite, fourrure comprise, avant que quoi que ce soit puisse le manger. Voilà mon planeur.",
          "Onze Silences, l'un sur l'autre. Et au-dessus de chacun, la boue sombre recommence, pleine de vie. Ce lac s'est tu onze fois, et onze fois il est revenu. La pierre le disait depuis le début. Il suffisait de compter.",
        ],
      },
    },
  },
];
