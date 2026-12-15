import type { QuestContent } from "./questContent";

/**
 * The old long-neck bull walked into the Smoking Rift and out into Pangaea. Since the beast that
 * kept the rift left, its smoke has thinned enough to walk, for those who know the way: Ysa's
 * grandmother sang the turns of the road, and the player follows them to Cinder Gate.
 */
export const SMOKE_ROAD_QUESTS: readonly QuestContent[] = [
  {
    id: "tracks-out-of-the-smoke",
    giverId: "ysa",
    turnInId: "varga",
    requires: ["a-new-message-stick", "the-long-necks-road"],
    level: 40,
    objectives: [{ kind: "visit", mapId: "redcrag-badlands", area: "Smoking Rift", count: 1 }],
    reward: { xp: 2700, money: 600, items: {} },
    text: {
      en: {
        title: "Tracks Out of the Smoke",
        offer: [
          "A runner came down from Redcrag while you were by the sea. He drank half my river and then gave me Varga's words, all in one breath.",
          "Since the great hunter left the rift, the smoke has thinned. Her hunters went as far in as they dared. They found the old bull's prints going in. And coming out, tracks no hunter in Redcrag has ever seen.",
          "Varga asks for you. Go and look at those tracks, little one. Then tell her what you saw.",
        ],
        accepted:
          "North through the fen, then east into the red country. Varga will be at her fire.",
        summary:
          "Since the beast that kept the Smoking Rift left, its smoke has thinned, and Varga's hunters have found strange tracks coming out of it. Look at them in the Smoking Rift, in Redcrag Badlands, then go to Chieftain Varga.",
        reminder: "The tracks are in the Smoking Rift, north-east of the camp. Look, then tell me.",
        complete: [
          "You saw them. Three toes, but splayed wide, like a hand pressed in the ash. And the drag mark between them. Nothing that walks our side of the smoke leaves a mark like that.",
          "The bull went in. Those came out. So there is another side, and something lives on it.",
          "Tarn keeps the cleft they come out of. Nobody goes in, and if anything else comes out, we'll know.",
        ],
      },
      fr: {
        title: "Des traces sorties de la fumée",
        offer: [
          "Un coureur est descendu de Redcrag pendant que tu étais au bord de la mer. Il a bu la moitié de ma rivière, puis il m'a donné les paroles de Varga, d'une seule traite.",
          "Depuis que le grand chasseur a quitté la faille, la fumée s'est éclaircie. Ses chasseurs sont entrés aussi loin qu'ils l'ont osé. Ils ont trouvé les empreintes du vieux mâle qui entrent. Et qui en sortent, des traces qu'aucun chasseur de Redcrag n'a jamais vues.",
          "Varga te demande. Va voir ces traces, petit. Puis dis-lui ce que tu as vu.",
        ],
        accepted:
          "Au nord à travers le marais, puis à l'est dans le pays rouge. Varga sera près de son feu.",
        summary:
          "Depuis que la bête qui gardait la faille fumante est partie, la fumée s'est éclaircie, et les chasseurs de Varga ont trouvé d'étranges traces qui en sortent. Va les voir dans la faille fumante, à Redcrag Badlands, puis va trouver la cheffe Varga.",
        reminder:
          "Les traces sont dans la faille fumante, au nord-est du camp. Regarde, puis dis-moi.",
        complete: [
          "Tu les as vues. Trois doigts, mais écartés, comme une main posée dans la cendre. Et la trace de queue traînée entre elles. Rien de ce qui marche de notre côté de la fumée ne laisse une marque pareille.",
          "Le vieux mâle est entré. Ça, c'est sorti. Donc il y a un autre côté, et quelque chose y vit.",
          "Tarn garde la fente d'où elles sortent. Personne n'y entre, et si autre chose en sort, on le saura.",
        ],
      },
    },
  },
  {
    id: "the-song-for-the-road",
    giverId: "varga",
    turnInId: "ysa",
    requires: ["tracks-out-of-the-smoke"],
    level: 40,
    objectives: [],
    reward: { xp: 2700, money: 600, items: {} },
    text: {
      en: {
        title: "The Song for the Road",
        offer: [
          "My hunters went in. Two came back by the way they went, and one walked in a circle for half a day and came out where he started, coughing. The smoke turns you round.",
          "Your elder said her grandmother sang of a road through the smoke. A song that knows the way is worth more than any hunter's eyes in there.",
          "Go and learn it. When you can sing it, Tarn will let you through.",
        ],
        accepted: "Learn the song, hunter. Without it, the smoke will keep you.",
        summary:
          "Varga's hunters lost their way in the smoke of the rift. Elder Ysa's grandmother sang of a road through it: go back to Verdant Hollow and learn the song.",
        reminder: "Ysa is at the river ford in Verdant Hollow. Come back when you know the song.",
        complete: [
          "Varga wants the song? Then she has finally stopped thinking it's for children. Sit. It's short, but every word is a turn.",
          "Walk past the bones and keep them at your left hand. Count the holes that breathe, seven of them, one side and then the other. At the seventh, the red stone stands at your right hand, and the smoke opens.",
          "My grandmother sang it to me the way her grandmother sang it to her, and none of them ever walked it. You will be the first in a long time. Go back to Redcrag and sing it to the boy at the cleft.",
        ],
      },
      fr: {
        title: "Le chant de la route",
        offer: [
          "Mes chasseurs sont entrés. Deux sont revenus par où ils étaient venus, et un a tourné en rond la moitié d'une journée avant de ressortir là où il était parti, en toussant. La fumée te fait tourner.",
          "Ton ancienne a dit que sa grand-mère chantait une route à travers la fumée. Un chant qui connaît le chemin vaut mieux que les yeux de n'importe quel chasseur, là-dedans.",
          "Va l'apprendre. Quand tu sauras le chanter, Tarn te laissera passer.",
        ],
        accepted: "Apprends le chant. Sans lui, la fumée te gardera.",
        summary:
          "Les chasseurs de Varga se sont perdus dans la fumée de la faille. La grand-mère de l'ancienne Ysa chantait une route à travers elle : retourne à Verdant Hollow apprendre le chant.",
        reminder:
          "Ysa est au gué de la rivière, à Verdant Hollow. Reviens quand tu sauras le chant.",
        complete: [
          "Varga veut le chant ? Alors elle a enfin cessé de croire que c'est une chanson pour les enfants. Assieds-toi. Il est court, mais chaque mot est un tournant.",
          "Passe les os et garde-les à ta main gauche. Compte les trous qui respirent, sept, d'un côté puis de l'autre. Au septième, la pierre rouge se tient à ta main droite, et la fumée s'ouvre.",
          "Ma grand-mère me l'a chanté comme sa grand-mère le lui avait chanté, et aucune d'elles ne l'a jamais marché. Tu seras la première personne depuis longtemps. Retourne à Redcrag et chante-le au garçon de la fente.",
        ],
      },
    },
  },
  {
    id: "out-of-the-smoke",
    giverId: "ysa",
    turnInId: "abri",
    requires: ["the-song-for-the-road"],
    level: 40,
    objectives: [],
    reward: { xp: 2700, money: 500, items: {} },
    text: {
      en: {
        title: "Out of the Smoke",
        offer: [
          "Now you know the song. Sing it under your breath as you walk, and don't stop to listen to the smoke.",
          "Whatever you find on the other side, be polite to it. My grandmother's song says the people there paint, too.",
        ],
        accepted: "Bones at your left hand. Seven holes. The red stone at your right.",
        summary:
          "Ysa has taught you her grandmother's song for the road through the smoke. Walk the Smoke Road from the Smoking Rift in Redcrag Badlands, and find whoever lives on the other side.",
        reminder:
          "The cleft in the Smoking Rift, past Tarn. Sing the song, and see where it takes you.",
        complete: [
          "Out of the smoke, on your own two legs, and not even coughing. You knew the turns, then. Somebody taught you the song.",
          "So you come from the land where the giants go. Welcome to Stonefire, and to our fire.",
          "I am Abri, and I speak for the Gate-folk. When you've rested, come and see me by the tower. There's something you should see.",
        ],
      },
      fr: {
        title: "Sortir de la fumée",
        offer: [
          "Maintenant tu connais le chant. Chante-le tout bas en marchant, et ne t'arrête pas pour écouter la fumée.",
          "Ce que tu trouveras de l'autre côté, sois poli avec. Le chant de ma grand-mère dit que les gens de là-bas peignent, eux aussi.",
        ],
        accepted: "Les os à ta main gauche. Sept trous. La pierre rouge à ta main droite.",
        summary:
          "Ysa t'a appris le chant de sa grand-mère pour la route à travers la fumée. Prends la route de la fumée depuis la faille fumante, à Redcrag Badlands, et trouve qui vit de l'autre côté.",
        reminder:
          "La fente de la faille fumante, après Tarn. Chante le chant, et vois où il te mène.",
        complete: [
          "Sorti de la fumée, sur tes deux jambes, et sans même tousser. Tu connaissais les tournants, alors. Quelqu'un t'a appris le chant.",
          "Tu viens donc du pays où vont les géants. Bienvenue à Stonefire, et à notre feu.",
          "Je suis Abri, et je parle pour les gens de la Porte. Quand tu te seras reposé, viens me voir près de la tour. Il y a quelque chose que tu dois voir.",
        ],
      },
    },
  },
  {
    id: "the-same-giants",
    giverId: "abri",
    turnInId: "abri",
    requires: ["out-of-the-smoke"],
    level: 41,
    objectives: [{ kind: "visit", mapId: "painted-hollow", area: "Painted Hollow", count: 1 }],
    reward: { xp: 2800, money: 600, items: {} },
    text: {
      en: {
        title: "The Same Giants",
        offer: [
          "Our mothers have painted inside the tower since before anyone counted the years. Go in at its foot, and look at the far wall.",
        ],
        accepted: "Take your time. The paint is older than the town.",
        summary:
          "Speaker Abri wants you to see the paintings inside the lava tower. Go into the Painted Hollow, at the foot of the tower in Stonefire, then go back to Abri.",
        reminder: "The hollow at the foot of the tower. Look at the far wall.",
        complete: [
          "You saw them. Giants in a line, walking into the smoke. We paint them leaving: they came by here, drank at our springs, walked into the smoke and never came back.",
          "And your elder's people paint them arriving, you say. So that's where they went. Both songs are true.",
          "One came back, though. An old bull came out of the smoke three days ago, dragging one foot, and went east. He was in no hurry. Something will make him hurry.",
        ],
      },
      fr: {
        title: "Les mêmes géants",
        offer: [
          "Nos mères peignent l'intérieur de la tour depuis avant qu'on compte les années. Entre par le pied de la tour, et regarde le mur du fond.",
        ],
        accepted: "Prends ton temps. La peinture est plus vieille que la ville.",
        summary:
          "Abri, la porte-parole, veut que tu voies les peintures à l'intérieur de la tour de lave. Entre dans le creux peint, au pied de la tour de Stonefire, puis retourne voir Abri.",
        reminder: "Le creux au pied de la tour. Regarde le mur du fond.",
        complete: [
          "Tu les as vus. Des géants en file, qui marchent dans la fumée. Nous, nous les peignons qui partent : ils sont passés par ici, ont bu à nos sources, sont entrés dans la fumée et ne sont jamais revenus.",
          "Et les gens de ton ancienne les peignent qui arrivent, dis-tu. Voilà donc où ils allaient. Les deux chants disent vrai.",
          "Il y en a un qui est revenu, pourtant. Un vieux mâle est sorti de la fumée il y a trois jours, en traînant une patte, et il est parti vers l'est. Il ne se pressait pas. Quelque chose va le presser.",
        ],
      },
    },
  },
  {
    id: "teeth-in-the-ash",
    giverId: "abri",
    turnInId: "abri",
    requires: ["the-same-giants"],
    level: 42,
    objectives: [{ kind: "defeat", speciesId: "saurosuchus", mapId: "cinder-gate", count: 3 }],
    reward: { xp: 3200, money: 800, items: { "emberroot-tonic": 2 } },
    text: {
      en: {
        title: "Teeth in the Ash",
        offer: [
          "Since the bull came through, the big hunters have come down out of the rocks. Saurosuchus. They walk upright, like we do, and they never tire.",
          "They're following him. They can smell a beast that's slowing down. Beat three of them back before they catch him out on the open ash.",
        ],
        accepted: "They'll come to you. They come to anything that walks alone.",
        summary:
          "Saurosuchus have followed the old bull since he came out of the smoke. Beat three of them in Cinder Gate before they catch up with him, then go back to Abri.",
        reminder: "Three of the upright hunters, out on the ash. Then come back.",
        complete: [
          "Three. The rest will think twice before they follow a trail out of the Gate.",
          "That buys the bull a few days, no more. Rest in our longhouse. The road east is long.",
        ],
      },
      fr: {
        title: "Des dents dans la cendre",
        offer: [
          "Depuis que le vieux mâle est passé, les grands chasseurs sont descendus des rochers. Des Saurosuchus. Ils marchent debout, comme nous, et ne se fatiguent jamais.",
          "Ils le suivent. Ils sentent une bête qui ralentit. Repousse-en trois avant qu'ils le rattrapent sur la cendre nue.",
        ],
        accepted: "Ils viendront à toi. Ils viennent à tout ce qui marche seul.",
        summary:
          "Des Saurosuchus suivent le vieux mâle depuis qu'il est sorti de la fumée. Bats-en trois à Cinder Gate avant qu'ils le rattrapent, puis retourne voir Abri.",
        reminder: "Trois des chasseurs qui marchent debout, là-bas sur la cendre. Puis reviens.",
        complete: [
          "Trois. Les autres réfléchiront à deux fois avant de suivre une piste hors de la Porte.",
          "Ça donne quelques jours au vieux mâle, pas plus. Repose-toi dans notre maison longue. La route de l'est est longue.",
        ],
      },
    },
  },
  {
    id: "toward-the-red-flats",
    giverId: "abri",
    turnInId: "ebba",
    requires: ["teeth-in-the-ash"],
    level: 43,
    objectives: [],
    reward: { xp: 3300, money: 700, items: {} },
    text: {
      en: {
        title: "Toward the Red Flats",
        offer: [
          "The bull went east, along the old road. Past the Gate it runs out onto the red flats, where the herd-singers live.",
          "They follow the long-necks from water to water and sing to them. If a strange bull has come among their herds, Ebba will know it.",
          "Take the east gate and follow the road. Tell Ebba that Abri sent you, and that you've come a long way for one old bull.",
        ],
        accepted: "East gate, then follow the road. The flats begin where the ash ends.",
        summary:
          "The old bull went east along the long-necks' road. Follow it out of Stonefire's east gate to Redbed Flats, and find Herd-singer Ebba in Redfold.",
        reminder: "Ebba is at Redfold, on the red flats east of the Gate. Follow the road.",
        complete: [
          "Abri sent you? Then you've come out of the smoke. Sit down, before the sun cooks you.",
          "An old bull, dragging a foot. Yes. He came onto the flats four days ago and walked down the road as if he'd always known it. He didn't stop at the water. He didn't even look at it.",
          "Strangers don't walk our road like that. Before you go after him, let me show you what he was following.",
        ],
      },
      fr: {
        title: "Vers les plaines rouges",
        offer: [
          "Le vieux mâle est parti vers l'est, par l'ancienne route. Passé la Porte, elle sort sur les plaines rouges, où vivent les chanteurs de troupeau.",
          "Ils suivent les longs-cous d'un point d'eau à l'autre et leur chantent. Si un mâle étranger s'est mêlé à leurs troupeaux, Ebba le saura.",
          "Prends la porte de l'est et suis la route. Dis à Ebba qu'Abri t'envoie, et que tu viens de loin pour un seul vieux mâle.",
        ],
        accepted:
          "La porte de l'est, puis suis la route. Les plaines commencent là où finit la cendre.",
        summary:
          "Le vieux mâle est parti vers l'est par la route des longs-cous. Suis-la depuis la porte est de Stonefire jusqu'à Redbed Flats, et trouve Ebba, la chanteuse de troupeau, à Redfold.",
        reminder: "Ebba est à Redfold, sur les plaines rouges à l'est de la Porte. Suis la route.",
        complete: [
          "C'est Abri qui t'envoie ? Alors tu sors de la fumée. Assieds-toi, avant que le soleil te cuise.",
          "Un vieux mâle qui traîne une patte. Oui. Il est arrivé sur les plaines il y a quatre jours et il a suivi la route comme s'il l'avait toujours connue. Il ne s'est pas arrêté à l'eau. Il ne l'a même pas regardée.",
          "Les étrangers ne marchent pas sur notre route comme ça. Avant de partir après lui, viens voir ce qu'il suivait.",
        ],
      },
    },
  },
  {
    id: "a-road-older-than-songs",
    giverId: "ebba",
    turnInId: "ebba",
    requires: ["toward-the-red-flats"],
    level: 44,
    objectives: [
      { kind: "visit", mapId: "redbed-flats", area: "Dry Ford Heap", count: 1 },
      { kind: "visit", mapId: "redbed-flats", area: "Lone Mesa Heap", count: 1 },
      { kind: "visit", mapId: "redbed-flats", area: "Rim Heap", count: 1 },
    ],
    reward: { xp: 3400, money: 700, items: {} },
    text: {
      en: {
        title: "A Road Older Than Songs",
        offer: [
          "Along the road there are heaps of round stones, smooth as eggs. You won't find a stone like them anywhere else on the flats.",
          "Nobody piled them up. The long-necks swallow stones and carry them in their bellies, and when the herd rests, they drop them. They always rest in the same places, so the heaps grow.",
          "Our oldest songs name every heap, and the heaps were there before the songs were made. Walk to three of them: by the dry ford, under the lone mesa and up on the north rim. Then tell me where the road goes.",
        ],
        accepted: "The ford, the mesa, the rim. Follow the tracks and you can't miss them.",
        summary:
          "The long-necks drop the stones they swallow where the herd rests. Visit three of their heaps in Redbed Flats, then go back to Ebba in Redfold.",
        reminder: "Three heaps: the dry ford, the lone mesa, the north rim. Then come back.",
        complete: [
          "You saw them. Now you can see the road: heap to heap, from the ford to the mesa to the rim, and on north to the fens.",
          "The herds walked it before anyone sang about it. We only learned the songs to keep up.",
          "Your old bull walked it too, heap by heap, as if he was born knowing it.",
        ],
      },
      fr: {
        title: "Une route plus vieille que les chants",
        offer: [
          "Le long de la route, il y a des tas de pierres rondes, lisses comme des œufs. Tu ne trouveras de pierres pareilles nulle part ailleurs sur les plaines.",
          "Personne ne les a empilées. Les longs-cous avalent des pierres et les portent dans leur ventre, et quand le troupeau se repose, ils les lâchent. Ils se reposent toujours aux mêmes endroits, alors les tas grandissent.",
          "Nos plus vieux chants nomment chaque tas, et les tas étaient là avant les chants. Va en voir trois : près du gué à sec, sous la mesa solitaire et là-haut, sur le rebord nord. Puis dis-moi où va la route.",
        ],
        accepted: "Le gué, la mesa, le rebord. Suis les traces, tu ne peux pas les manquer.",
        summary:
          "Les longs-cous lâchent les pierres qu'ils avalent là où le troupeau se repose. Va voir trois de ces tas à Redbed Flats, puis retourne voir Ebba à Redfold.",
        reminder: "Trois tas : le gué à sec, la mesa solitaire, le rebord nord. Puis reviens.",
        complete: [
          "Tu les as vus. Maintenant, tu vois la route : de tas en tas, du gué à la mesa et au rebord, puis plus loin au nord, jusqu'aux marais.",
          "Les troupeaux la suivaient avant que quiconque la chante. Nous n'avons appris les chants que pour suivre le pas.",
          "Ton vieux mâle l'a suivie, lui aussi, tas après tas, comme s'il était né en la connaissant.",
        ],
      },
    },
  },
  {
    id: "tusks-at-the-water",
    giverId: "ebba",
    turnInId: "ebba",
    requires: ["a-road-older-than-songs"],
    level: 45,
    objectives: [{ kind: "catch", speciesId: "placerias", mapId: "redbed-flats", count: 1 }],
    reward: { xp: 3700, money: 800, items: { "amber-lure": 2 } },
    text: {
      en: {
        title: "Tusks at the Water",
        offer: [
          "The herd is thirsty. The river has shrunk to a few holes in its bed, south of the road, and the tusk-beasts have taken them.",
          "Placerias. They come in from the dry country every year when the water goes, and they stand in the holes shoulder to shoulder. Not even a long-neck will push past those tusks.",
          "Tame one of them for me. Where one walks off, the others follow, and I can lead them away from the water long enough for the herd to drink.",
        ],
        accepted: "The water holes, south of the ford. Mind the tusks; they swing them sideways.",
        summary:
          "Placerias have crowded into the last water holes of Redbed Flats, and the long-neck herd can't drink. Tame a Placerias at the Water Holes and bring it to Ebba in Redfold, so Ebba can lead the rest away.",
        reminder:
          "A tusk-beast, from the water holes south of the ford. Then I can lead the rest off.",
        complete: [
          "Good. At first light I'll walk it down the riverbed, slowly, and the others will follow it out of the holes. When one goes, they all go. They're like us that way.",
          "And the herd will drink. Your bull too: I saw him at the back of the herd this morning. He's thin, and he drinks last, but he's still walking.",
        ],
      },
      fr: {
        title: "Des défenses au point d'eau",
        offer: [
          "Le troupeau a soif. La rivière n'est plus que quelques trous dans son lit, au sud de la route, et les bêtes à défenses les ont pris.",
          "Des Placerias. Ils arrivent du pays sec chaque année quand l'eau s'en va, et ils se tiennent dans les trous, épaule contre épaule. Même un long-cou ne passe pas devant ces défenses.",
          "Apprivoise-m'en un. Là où l'un s'en va, les autres suivent, et je pourrai les éloigner de l'eau le temps que le troupeau boive.",
        ],
        accepted:
          "Les points d'eau, au sud du gué. Attention aux défenses : ils les balancent de côté.",
        summary:
          "Des Placerias ont envahi les derniers points d'eau de Redbed Flats, et le troupeau de longs-cous ne peut pas boire. Apprivoise un Placerias aux points d'eau et apporte-le à Ebba, à Redfold, pour qu'elle éloigne les autres.",
        reminder:
          "Une bête à défenses, des points d'eau au sud du gué. Alors je pourrai éloigner les autres.",
        complete: [
          "Bien. Demain, aux premières lueurs, je le mènerai le long du lit, lentement, et les autres le suivront hors des trous. Quand l'un part, ils partent tous. Ils sont comme nous, pour ça.",
          "Et le troupeau boira. Ton mâle aussi : je l'ai vu à l'arrière du troupeau ce matin. Il est maigre, et il boit le dernier, mais il marche encore.",
        ],
      },
    },
  },
  {
    id: "dog-teeth",
    giverId: "ebba",
    turnInId: "ebba",
    requires: ["tusks-at-the-water"],
    level: 46,
    objectives: [{ kind: "defeat", speciesId: "cynognathus", mapId: "redbed-flats", count: 4 }],
    reward: { xp: 4100, money: 900, items: { "emberroot-tonic": 2 } },
    text: {
      en: {
        title: "Dog-Teeth",
        offer: [
          "The herd has drunk, and now the dog-teeth have found it. They hunt at night, in packs, round the edges of the herd.",
          "Cynognathus. They won't go for a long-neck that stands its ground. They go for the one that lags behind. Your old bull lags behind.",
          "Beat four of them in the brush. A pack that loses four hunters goes off to look for an easier herd.",
        ],
        accepted: "They lie up in the brush by day. Walk through it and they'll come out to you.",
        summary:
          "Packs of Cynognathus harry the edges of the long-neck herd at night, and the old bull lags behind it. Beat four Cynognathus in Redbed Flats, then go back to Ebba in Redfold.",
        reminder: "Four of the dog-teeth, out in the brush. Then the packs will look elsewhere.",
        complete: [
          "Four. Last night not one pack came near the herd. We sang to it all night anyway, to be sure.",
          "The old bull slept lying down, for the first time since he came. Long-necks only lie down when they feel safe.",
          "But look at the sky to the north. The clouds are piling up over the fens. When they do, the herd turns north to follow them, and your bull will go with it.",
        ],
      },
      fr: {
        title: "Dents de chien",
        offer: [
          "Le troupeau a bu, et maintenant les dents-de-chien l'ont trouvé. Ils chassent la nuit, en meute, au bord du troupeau.",
          "Des Cynognathus. Ils ne s'attaquent pas à un long-cou qui tient bon. Ils s'attaquent à celui qui traîne derrière. Ton vieux mâle traîne derrière.",
          "Bats-en quatre dans les broussailles. Une meute qui perd quatre chasseurs s'en va chercher un troupeau plus facile.",
        ],
        accepted:
          "Le jour, ils se couchent dans les broussailles. Marche au travers, et ils sortiront vers toi.",
        summary:
          "Des meutes de Cynognathus harcèlent la nuit le bord du troupeau de longs-cous, et le vieux mâle traîne derrière. Bats quatre Cynognathus à Redbed Flats, puis retourne voir Ebba à Redfold.",
        reminder:
          "Quatre des dents-de-chien, dans les broussailles. Alors les meutes iront voir ailleurs.",
        complete: [
          "Quatre. La nuit dernière, pas une meute ne s'est approchée du troupeau. Nous lui avons chanté toute la nuit quand même, pour être sûrs.",
          "Le vieux mâle a dormi couché, pour la première fois depuis son arrivée. Les longs-cous ne se couchent que lorsqu'ils se sentent en sécurité.",
          "Mais regarde le ciel, au nord. Les nuages s'amoncellent sur les marais. Quand ils s'amoncellent, le troupeau tourne au nord pour les suivre, et ton mâle partira avec lui.",
        ],
      },
    },
  },
  {
    id: "where-the-rains-go",
    giverId: "ebba",
    turnInId: "kiri",
    requires: ["dog-teeth"],
    level: 46,
    objectives: [],
    reward: { xp: 3500, money: 750, items: {} },
    text: {
      en: {
        title: "Where the Rains Go",
        offer: [
          "There. See how the whole herd is facing north? They smell the rain before we see it. When the clouds pile up over the fens, the long-necks go to meet them.",
          "Your bull goes with them. Follow the road north to the fens. Kiri watches for the rain there; nobody knows the sky better.",
          "Tell Kiri the herd is coming. The fen-folk like a warning before a hundred long-necks walk through their pools.",
        ],
        accepted: "North, along the road. You'll know you're there when the ground turns green.",
        summary:
          "The long-neck herd has turned north toward the clouds over the fens, and the old bull with it. Follow the road north from Redbed Flats to Monsoon Fens, and find Kiri the rain-watcher in Rainmark.",
        reminder: "Kiri is at Rainmark, in the fens north of the flats. Say the herd is coming.",
        complete: [
          "The herd is coming? Then they know something I don't. Look at my post.",
          "One notch for every day without rain. The rains should have come forty notches ago. The pools are shrinking, and everything that lives in them is getting hungry.",
          "A hundred thirsty long-necks will find our pools half mud. Go and look at them, and you'll see.",
        ],
      },
      fr: {
        title: "Là où vont les pluies",
        offer: [
          "Là. Tu vois comme tout le troupeau regarde vers le nord ? Ils sentent la pluie avant qu'on la voie. Quand les nuages s'amoncellent sur les marais, les longs-cous vont à leur rencontre.",
          "Ton mâle part avec eux. Suis la route au nord jusqu'aux marais. Kiri y guette la pluie ; personne ne connaît mieux le ciel.",
          "Dis à Kiri que le troupeau arrive. Les gens du marais aiment être prévenus avant qu'une centaine de longs-cous traverse leurs mares.",
        ],
        accepted: "Au nord, par la route. Tu sauras que tu y es quand le sol deviendra vert.",
        summary:
          "Le troupeau de longs-cous est parti vers le nord, vers les nuages des marais, et le vieux mâle avec lui. Suis la route au nord depuis Redbed Flats jusqu'à Monsoon Fens, et trouve Kiri, qui guette la pluie à Rainmark.",
        reminder:
          "Kiri est à Rainmark, dans les marais au nord des plaines. Dis que le troupeau arrive.",
        complete: [
          "Le troupeau arrive ? Alors ils savent quelque chose que j'ignore. Regarde mon poteau.",
          "Une entaille pour chaque jour sans pluie. Les pluies auraient dû venir il y a quarante entailles. Les mares rétrécissent, et tout ce qui vit dedans a de plus en plus faim.",
          "Une centaine de longs-cous assoiffés vont trouver nos mares à moitié en boue. Va les voir, et tu comprendras.",
        ],
      },
    },
  },
  {
    id: "late-rains",
    giverId: "kiri",
    turnInId: "kiri",
    requires: ["where-the-rains-go"],
    level: 46,
    objectives: [
      { kind: "visit", mapId: "monsoon-fens", area: "Reed Pool", count: 1 },
      { kind: "visit", mapId: "monsoon-fens", area: "Cracked Pool", count: 1 },
      { kind: "visit", mapId: "monsoon-fens", area: "Packed Pool", count: 1 },
    ],
    reward: { xp: 3700, money: 750, items: {} },
    text: {
      en: {
        title: "Late Rains",
        offer: [
          "There are three pools west of the village. In a wet year they're one lake, and you can't tell where one ends and the next begins.",
          "Go and look at them: the reed pool, the cracked one and the one past it. Look at what's still living in them. Then come and tell me.",
        ],
        accepted: "West from the village. Watch your feet; the mud isn't all as dry as it looks.",
        summary:
          "The rains are late, and the pools of the fens are shrinking. Visit the three pools west of Rainmark, then go back to Kiri.",
        reminder: "The three pools west of the village. Look at what's left in them.",
        complete: [
          "The reed pool still has water. The cracked one has a puddle. And the last one... you saw them. Packed into the mud like fish in a basket.",
          "Flat-heads. Metoposaurus. When the water goes, they crowd together in the last of the mud and wait. If the rain comes, they swim away. If it doesn't, they stay there.",
          "They can't walk to deep water, not across that much dry ground. But they can be carried.",
        ],
      },
      fr: {
        title: "Les pluies en retard",
        offer: [
          "Il y a trois mares à l'ouest du village. Une année humide, elles ne font qu'un lac, et on ne voit pas où l'une finit et où l'autre commence.",
          "Va les voir : la mare aux roseaux, la mare fendue et celle d'après. Regarde ce qui vit encore dedans. Puis reviens me le dire.",
        ],
        accepted:
          "À l'ouest du village. Attention où tu marches : la boue n'est pas toute aussi sèche qu'elle en a l'air.",
        summary:
          "Les pluies sont en retard, et les mares du marais rétrécissent. Va voir les trois mares à l'ouest de Rainmark, puis retourne voir Kiri.",
        reminder: "Les trois mares à l'ouest du village. Regarde ce qu'il en reste.",
        complete: [
          "La mare aux roseaux a encore de l'eau. La mare fendue, une flaque. Et la dernière... tu les as vus. Entassés dans la boue comme des poissons dans un panier.",
          "Des têtes-plates. Des Metoposaurus. Quand l'eau s'en va, ils se serrent dans la dernière boue et attendent. Si la pluie vient, ils repartent à la nage. Sinon, ils restent là.",
          "Ils ne peuvent pas marcher jusqu'à l'eau profonde, pas sur une telle étendue de sol sec. Mais on peut les porter.",
        ],
      },
    },
  },
  {
    id: "flat-heads-in-the-mud",
    giverId: "kiri",
    turnInId: "kiri",
    requires: ["late-rains"],
    level: 46,
    objectives: [{ kind: "catch", speciesId: "metoposaurus", mapId: "monsoon-fens", count: 1 }],
    reward: { xp: 4000, money: 800, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "Flat Heads in the Mud",
        offer: [
          "The flat-heads in the packed pool won't last until the rain. But a tamed one lets itself be carried, and the deep pool, south-east of the village, still has water.",
          "Tame one and bring it here. Show the fen-folk it can be done, and they'll carry the rest.",
        ],
        accepted:
          "The packed pool, past the cracked one. Mind the jaws; they open wider than they look.",
        summary:
          "The Metoposaurus packed into the last mud of the fens won't live until the rain. Tame one at the Packed Pool and bring it to Kiri in Rainmark.",
        reminder: "A flat-head, from the packed pool. Then the fen-folk can carry the rest.",
        complete: [
          "You did it. So they lie still in a wet net, and two people can carry one. The fen-folk will start at dawn.",
          "My grandmother said the fen remembers droughts like this one. Dig anywhere round that pool and you hit their bones, packed the same way. Hundreds of them.",
          "This time some of them will be carried out. But the deep pool has troubles of its own. Rest first, and I'll tell you.",
        ],
      },
      fr: {
        title: "Des têtes plates dans la boue",
        offer: [
          "Les têtes-plates de la dernière mare ne tiendront pas jusqu'à la pluie. Mais une bête apprivoisée se laisse porter, et la mare profonde, au sud-est du village, a encore de l'eau.",
          "Apprivoise-m'en un et rapporte-le ici. Montre aux gens du marais que c'est possible, et ils porteront les autres.",
        ],
        accepted:
          "La dernière mare, après la mare fendue. Attention aux mâchoires : elles s'ouvrent plus grand qu'on ne croit.",
        summary:
          "Les Metoposaurus entassés dans la dernière boue du marais ne vivront pas jusqu'à la pluie. Apprivoises-en un dans la mare où ils s'entassent et apporte-le à Kiri, à Rainmark.",
        reminder:
          "Une tête-plate, de la mare où ils s'entassent. Alors les gens du marais pourront porter les autres.",
        complete: [
          "Tu as réussi. Ils restent donc tranquilles dans un filet mouillé, et deux personnes peuvent en porter un. Les gens du marais commenceront à l'aube.",
          "Ma grand-mère disait que le marais se souvient des sécheresses comme celle-ci. Creuse n'importe où autour de cette mare et tu tombes sur leurs os, entassés de la même façon. Des centaines.",
          "Cette fois, certains seront portés dehors. Mais la mare profonde a ses propres ennuis. Repose-toi d'abord, et je te raconterai.",
        ],
      },
    },
  },
  {
    id: "the-last-deep-pool",
    giverId: "kiri",
    turnInId: "kiri",
    requires: ["flat-heads-in-the-mud"],
    level: 46,
    objectives: [{ kind: "setBattle", setBattleId: "deep-pool-mastodonsaurus", count: 1 }],
    reward: { xp: 5200, money: 1200, items: { "emberroot-tonic": 3 } },
    text: {
      en: {
        title: "The Last Deep Pool",
        offer: [
          "The herd has come. They're standing round the deep pool, your old bull with them, and not one of them will drink.",
          "There's a Mastodonsaurus lying in it. The biggest flat-head there is, as long as two of our huts, with a mouth that can take a long-neck by the leg. It's been in there since the other pools dried.",
          "Nothing goes down to that water while it's there. Get it out of the pool.",
        ],
        accepted:
          "South-east of the village. It's the only pool with any water left. You'll know it by the long-necks round it.",
        summary:
          "A huge Mastodonsaurus has taken the last deep pool in the fens, and the long-neck herd can't drink. Drive it out of the Deep Pool, south-east of Rainmark, then go back to Kiri.",
        reminder: "The deep pool, south-east. The herd won't drink while it's in there.",
        complete: [
          "It's gone off down the stream into the reeds. Look at them: they're drinking. Your old bull went in up to his knees.",
          "They'll drink here, but they won't cross the Dry Heart until the rain has filled its springs. And the rain comes from the west, off the world ocean.",
          "The cliff people of Panthalassa Reach can read the sea. They'll know when the rain is coming.",
        ],
        completeIfTamed: [
          "It came out after you? Out of the water, on those little legs? I've watched that pool all my life, and I've never seen one leave it.",
          "Look at the herd: they're going down to drink. Your old bull went in up to his knees.",
          "They'll drink here, but they won't cross the Dry Heart until the rain has filled its springs. The rain comes from the west, off the world ocean, and the cliff people of Panthalassa Reach can read when it's coming.",
        ],
      },
      fr: {
        title: "La dernière mare profonde",
        offer: [
          "Le troupeau est arrivé. Ils se tiennent autour de la mare profonde, ton vieux mâle avec eux, et aucun ne boit.",
          "Il y a un Mastodonsaurus couché dedans. La plus grande des têtes-plates, aussi long que deux de nos huttes, avec une gueule qui peut prendre un long-cou par la patte. Il est là depuis que les autres mares ont séché.",
          "Rien ne descend à cette eau tant qu'il y est. Fais-le sortir de la mare.",
        ],
        accepted:
          "Au sud-est du village. C'est la seule mare où il reste de l'eau. Tu la reconnaîtras aux longs-cous qui l'entourent.",
        summary:
          "Un énorme Mastodonsaurus a pris la dernière mare profonde du marais, et le troupeau de longs-cous ne peut pas boire. Chasse-le de la mare profonde, au sud-est de Rainmark, puis retourne voir Kiri.",
        reminder: "La mare profonde, au sud-est. Le troupeau ne boira pas tant qu'il y est.",
        complete: [
          "Il est reparti par le ruisseau, au fond des roseaux. Regarde-les : ils boivent. Ton vieux mâle est entré dans l'eau jusqu'aux genoux.",
          "Ils boiront ici, mais ils ne traverseront pas le désert tant que la pluie n'aura pas rempli ses sources. Et la pluie vient de l'ouest, de l'océan du monde.",
          "Les gens des falaises de Panthalassa Reach savent lire la mer. Ils sauront quand la pluie arrive.",
        ],
        completeIfTamed: [
          "Il est sorti derrière toi ? Hors de l'eau, sur ces petites pattes ? Je surveille cette mare depuis toujours, et je n'en ai jamais vu un la quitter.",
          "Regarde le troupeau : ils descendent boire. Ton vieux mâle est entré dans l'eau jusqu'aux genoux.",
          "Ils boiront ici, mais ils ne traverseront pas le désert tant que la pluie n'aura pas rempli ses sources. La pluie vient de l'ouest, de l'océan du monde, et les gens des falaises de Panthalassa Reach savent lire quand elle arrive.",
        ],
      },
    },
  },
  {
    id: "rain-from-the-west",
    giverId: "kiri",
    turnInId: "wenna",
    requires: ["the-last-deep-pool"],
    level: 52,
    objectives: [],
    reward: { xp: 4600, money: 1000, items: {} },
    text: {
      en: {
        title: "Rain From the West",
        offer: [
          "The herd will stay by the deep pool now. But the Dry Heart is the only way north, and they won't walk into it until its springs are full.",
          "My post counts the days, and that's all it does. Wenna the tide-reader can see the rain coming while it's still out over the world ocean.",
          "Go back past the Gate, and on west to the cliffs. Ask Wenna when the rain will reach the Dry Heart.",
        ],
        accepted: "West of the Gate, where the land stops. You'll hear the sea before you see it.",
        summary:
          "The herd won't cross the Dry Heart until its springs fill. Go back past Cinder Gate and west to Panthalassa Reach, and ask Wenna the tide-reader in Spraycliff when the rain will come.",
        reminder: "Wenna is at Spraycliff, on the cliffs west of the Gate. Ask her about the rain.",
        complete: [
          "Kiri sent you? Kiri counts days on a post. I read the swell.",
          "Look at it. Long and slow, from the west, all the way from the far side of the world ocean. The rain is out there. But I can't tell you when; the bay is too churned up to read.",
          "Something comes into it at every spring tide and stirs the whole bay white.",
        ],
      },
      fr: {
        title: "La pluie de l'ouest",
        offer: [
          "Le troupeau va rester près de la mare profonde, maintenant. Mais le désert est le seul chemin vers le nord, et ils n'y entreront pas avant que ses sources soient pleines.",
          "Mon poteau compte les jours, et c'est tout. Wenna, qui lit les marées, voit venir la pluie quand elle est encore au-dessus de l'océan du monde.",
          "Repasse par la Porte, et continue vers l'ouest jusqu'aux falaises. Demande à Wenna quand la pluie atteindra le désert.",
        ],
        accepted:
          "À l'ouest de la Porte, là où la terre s'arrête. Tu entendras la mer avant de la voir.",
        summary:
          "Le troupeau ne traversera pas le désert avant que ses sources soient pleines. Repasse par Cinder Gate et va à l'ouest jusqu'à Panthalassa Reach, demander à Wenna, à Spraycliff, quand viendra la pluie.",
        reminder:
          "Wenna est à Spraycliff, sur les falaises à l'ouest de la Porte. Demande-lui pour la pluie.",
        complete: [
          "Kiri t'envoie ? Kiri compte les jours sur un poteau. Moi, je lis la houle.",
          "Regarde-la. Longue et lente, venue de l'ouest, de l'autre bout de l'océan du monde. La pluie est là-bas. Mais je ne peux pas dire quand ; la baie est trop agitée pour être lue.",
          "Quelque chose y entre à chaque grande marée, et toute la baie en devient blanche d'écume.",
        ],
      },
    },
  },
  {
    id: "the-long-shape",
    giverId: "wenna",
    turnInId: "wenna",
    requires: ["rain-from-the-west"],
    level: 53,
    objectives: [{ kind: "visit", mapId: "panthalassa-reach", area: "Calving Bay", count: 1 }],
    reward: { xp: 4800, money: 1050, items: {} },
    text: {
      en: {
        title: "The Long Shape",
        offer: [
          "Whatever it is, it's longer than a longhouse. Imke's door is held up by one of its ribs, from one that died on the beach.",
          "The tide is going out now. Take the gully down to the beach and watch the bay at low water. Then come and tell me what you saw.",
        ],
        accepted: "The gully is just below the fire. Watch your feet on the wet rock.",
        summary:
          "Something huge comes into the bay below Spraycliff at every spring tide. Take the gully down to the beach, watch the Calving Bay at low water, then go back to Wenna.",
        reminder: "Down the gully to the beach. Watch the bay at low water.",
        complete: [
          "Great swimmers, dozens of them, in our bay? And the little ones, coming out tail first?",
          "They come in to give birth. The bay is shallow, and the hunters of the open sea are too long to follow them in.",
          "That's what churns the water. Every spring tide, for longer than there has been a Spraycliff, and we never once looked down at low water.",
        ],
      },
      fr: {
        title: "La longue forme",
        offer: [
          "Quoi que ce soit, c'est plus long qu'une maison longue. La porte d'Imke tient grâce à une de ses côtes, venue d'une bête morte sur la plage.",
          "La marée descend. Prends le ravin jusqu'à la plage et regarde la baie à marée basse. Puis reviens me dire ce que tu as vu.",
        ],
        accepted: "Le ravin est juste sous le feu. Attention à la roche mouillée.",
        summary:
          "Quelque chose d'énorme entre dans la baie sous Spraycliff à chaque grande marée. Descends le ravin jusqu'à la plage, regarde la baie à marée basse, puis retourne voir Wenna.",
        reminder: "Descends le ravin jusqu'à la plage. Regarde la baie à marée basse.",
        complete: [
          "Des grands nageurs, des dizaines, dans notre baie ? Et les petits, qui sortent par la queue ?",
          "Ils viennent mettre bas. La baie est peu profonde, et les chasseurs du large sont trop longs pour les y suivre.",
          "C'est ça qui agite l'eau. À chaque grande marée, depuis plus longtemps qu'il n'y a de Spraycliff, et nous n'avons jamais regardé en bas à marée basse.",
        ],
      },
    },
  },
  {
    id: "the-hunters-outside",
    giverId: "wenna",
    turnInId: "wenna",
    requires: ["the-long-shape"],
    level: 54,
    objectives: [
      { kind: "defeat", speciesId: "cymbospondylus", mapId: "panthalassa-reach", count: 3 },
    ],
    reward: { xp: 5200, money: 1150, items: { "amber-lure": 2 } },
    text: {
      en: {
        title: "The Hunters Outside",
        offer: [
          "Imke has been watching from the cliff. The hunters can't come into the bay, so they wait outside it. Long snouts, whip tails, all teeth. Cymbospondylus.",
          "Every calf has to go out through the mouth of the bay sooner or later. Go out along the sandspit, and drive off three of them.",
        ],
        accepted: "Out along the spit, to where the bay narrows. Don't go in past your knees.",
        summary:
          "Cymbospondylus wait at the mouth of the bay for the newborn calves to come out. Go out along the sandspit and beat three Cymbospondylus, then go back to Wenna.",
        reminder: "Three of the long snouts, out at the bay's mouth.",
        complete: [
          "Three. The rest will be back. They always are, every spring tide; that's how the sea is.",
          "But the bay is still churning, and now Imke says it's the wrong way. The mothers want to go out, and something is stopping them.",
        ],
      },
      fr: {
        title: "Les chasseurs du dehors",
        offer: [
          "Imke surveille depuis la falaise. Les chasseurs ne peuvent pas entrer dans la baie, alors ils attendent dehors. Longs museaux, queues en fouet, et rien que des dents. Des Cymbospondylus.",
          "Tôt ou tard, chaque petit doit sortir par l'entrée de la baie. Va au bout de la langue de sable, et chasses-en trois.",
        ],
        accepted:
          "Au bout de la langue de sable, là où la baie se resserre. Ne t'avance pas plus haut que les genoux.",
        summary:
          "Des Cymbospondylus attendent à l'entrée de la baie que les petits sortent. Va au bout de la langue de sable et bats trois Cymbospondylus, puis retourne voir Wenna.",
        reminder: "Trois longs museaux, à l'entrée de la baie.",
        complete: [
          "Trois. Les autres reviendront. Ils reviennent toujours, à chaque grande marée ; la mer est ainsi.",
          "Mais la baie s'agite encore, et Imke dit maintenant que c'est dans le mauvais sens. Les mères veulent sortir, et quelque chose les en empêche.",
        ],
      },
    },
  },
  {
    id: "the-channel",
    giverId: "wenna",
    turnInId: "wenna",
    requires: ["the-hunters-outside"],
    level: 55,
    objectives: [{ kind: "setBattle", setBattleId: "channel-shonisaurus", count: 1 }],
    reward: { xp: 6400, money: 1500, items: { "emberroot-tonic": 3 } },
    text: {
      en: {
        title: "The Channel",
        offer: [
          "A bull. The biggest great swimmer Imke has ever seen came in after the mothers on the spring tide, and the falling tide has left him stuck in the channel.",
          "He's lying right across the way out. The mothers and calves can't get past him, and the water is going down around them all.",
          "Get him off the bar before the tide is all the way out.",
        ],
        accepted:
          "The end of the sandspit. You'll hear him before you see him. He's thrashing at everything that comes near.",
        summary:
          "A huge Shonisaurus bull is stuck across the channel at the mouth of the bay, and the mothers and calves can't get out past him. Get him off the bar at the end of the sandspit, then go back to Wenna.",
        reminder: "The end of the sandspit. Get the bull off the bar before the tide is out.",
        complete: [
          "He slid off the bar into deep water and went straight out to sea. Look: the mothers are following him out, calves and all.",
          "And now the bay is quiet... I can read the sea again.",
          "Give me until the tide turns. Then I'll tell you when the rain will reach the Dry Heart.",
        ],
        completeIfTamed: [
          "He came with you? Something as long as the bay is wide, and he came with you?",
          "Look: with the channel clear, the mothers are going out, calves and all. And now the bay is quiet... I can read the sea again.",
          "Give me until the tide turns. Then I'll tell you when the rain will reach the Dry Heart.",
        ],
      },
      fr: {
        title: "Le chenal",
        offer: [
          "Un mâle. Le plus grand des grands nageurs qu'Imke ait jamais vu est entré derrière les mères avec la grande marée, et la marée descendante l'a laissé coincé dans le chenal.",
          "Il est couché en travers de la sortie. Les mères et les petits ne peuvent pas passer, et l'eau baisse autour d'eux tous.",
          "Fais-le descendre du banc avant que la marée soit tout à fait basse.",
        ],
        accepted:
          "Au bout de la langue de sable. Tu l'entendras avant de le voir. Il frappe tout ce qui s'approche.",
        summary:
          "Un énorme Shonisaurus mâle est coincé en travers du chenal, à l'entrée de la baie, et les mères et leurs petits ne peuvent pas sortir. Fais-le descendre du banc, au bout de la langue de sable, puis retourne voir Wenna.",
        reminder:
          "Au bout de la langue de sable. Fais descendre le mâle du banc avant la marée basse.",
        complete: [
          "Il a glissé du banc dans l'eau profonde, et il est parti droit vers le large. Regarde : les mères le suivent, avec tous les petits.",
          "Et maintenant, la baie est calme... Je peux de nouveau lire la mer.",
          "Laisse-moi jusqu'au retour de la marée. Ensuite, je te dirai quand la pluie atteindra le désert.",
        ],
        completeIfTamed: [
          "Il est venu avec toi ? Une bête aussi longue que la baie est large, et elle est venue avec toi ?",
          "Regarde : le chenal est libre, et les mères sortent, avec tous les petits. Et maintenant, la baie est calme... Je peux de nouveau lire la mer.",
          "Laisse-moi jusqu'au retour de la marée. Ensuite, je te dirai quand la pluie atteindra le désert.",
        ],
      },
    },
  },
  {
    id: "the-next-new-moon",
    giverId: "wenna",
    turnInId: "sabu",
    requires: ["the-channel"],
    level: 54,
    objectives: [{ kind: "visit", mapId: "dry-heart", area: "Warmwell", count: 1 }],
    reward: { xp: 5400, money: 1100, items: {} },
    text: {
      en: {
        title: "The Next New Moon",
        offer: [
          "There. Now that the bay is quiet, the swell is plain as a painting. Long, low and steady: rain, a great deal of it, still far out.",
          "It will come ashore at the next new moon and blow east over the Gate, into the Dry Heart. That's when its springs fill, and that's when your herd will cross.",
          "Go ahead of them. North of the Gate, at the only warm water in the sand, Sabu keeps the spring at Warmwell. Nobody knows the Dry Heart better.",
        ],
        accepted:
          "North from Stonefire, into the sand. If you can't see steam by midday, you've gone the wrong way.",
        summary:
          "Wenna reads the rain coming: it will reach the Dry Heart's springs at the next new moon, and the herd will cross then. Go ahead of it, north of Cinder Gate, and find Sabu at Warmwell.",
        reminder: "North of Stonefire, into the Dry Heart. Sabu keeps the warm spring at Warmwell.",
        complete: [
          "A traveller, from the south? Sit by the spring. The water is warm, and it is free.",
          "A herd of long-necks, and an old bull with a dragging foot, coming at the new moon? Then they will need the springs. And the springs need looking at.",
        ],
      },
      fr: {
        title: "La prochaine nouvelle lune",
        offer: [
          "Voilà. Maintenant que la baie est calme, la houle se lit comme une peinture. Longue, basse et régulière : de la pluie, beaucoup, encore loin au large.",
          "Elle touchera terre à la prochaine nouvelle lune et soufflera vers l'est par-dessus la Porte, jusqu'au désert. C'est là que ses sources se rempliront, et que ton troupeau traversera.",
          "Prends-leur de l'avance. Au nord de la Porte, à la seule eau chaude du sable, Sabu garde la source de Warmwell. Personne ne connaît mieux le désert.",
        ],
        accepted:
          "Au nord de Stonefire, dans le sable. Si tu ne vois pas de vapeur à midi, tu t'es trompé de chemin.",
        summary:
          "Wenna voit venir la pluie : elle atteindra les sources du désert à la prochaine nouvelle lune, et le troupeau traversera alors. Prends-lui de l'avance, au nord de Cinder Gate, et trouve Sabu à Warmwell.",
        reminder: "Au nord de Stonefire, dans le désert. Sabu garde la source chaude de Warmwell.",
        complete: [
          "Un voyageur, venu du sud ? Assieds-toi près de la source. L'eau est chaude, et elle est gratuite.",
          "Un troupeau de longs-cous, et un vieux mâle qui traîne la patte, à la nouvelle lune ? Alors ils auront besoin des sources. Et les sources ont besoin qu'on aille les voir.",
        ],
      },
    },
  },
  {
    id: "the-last-springs",
    giverId: "sabu",
    turnInId: "sabu",
    requires: ["the-next-new-moon"],
    level: 55,
    objectives: [
      { kind: "visit", mapId: "dry-heart", area: "Red Spring", count: 1 },
      { kind: "visit", mapId: "dry-heart", area: "Bone Spring", count: 1 },
      { kind: "visit", mapId: "dry-heart", area: "Last Spring", count: 1 },
    ],
    reward: { xp: 5800, money: 1200, items: {} },
    text: {
      en: {
        title: "The Last Springs",
        offer: [
          "Mine is warm, and the herds won't drink it; it tastes of stone. They drink at three cold springs on the way north: the Red Spring east of here, the Bone Spring north, and the Last Spring west, on the road to the highlands.",
          "My legs don't walk that far any more. Go and look at all three, and tell me what's in them.",
        ],
        accepted: "East, north and west. Take water. Don't count on finding any.",
        summary:
          "The herd drinks at three springs on its way north. Look at the Red Spring to the east, the Bone Spring to the north and the Last Spring to the west, then go back to Sabu.",
        reminder: "The Red Spring east, the Bone Spring north, the Last Spring west. All three.",
        complete: [
          "Dry and dry. And the last one still filling, slowly, from underneath.",
          "That's a bad year, but not the worst. When the rain comes, the dry ones fill from the top, and fast.",
          "The tracks round the Last Spring worry me more. Big tracks that come and don't go. Something is lying up there, waiting for whatever comes to drink.",
        ],
      },
      fr: {
        title: "Les dernières sources",
        offer: [
          "La mienne est chaude, et les troupeaux n'en veulent pas ; elle a un goût de pierre. Ils boivent à trois sources froides en montant vers le nord : la source Rouge à l'est d'ici, la source aux Os au nord, et la Dernière source à l'ouest, sur la route des hautes terres.",
          "Mes jambes ne vont plus si loin. Va voir les trois, et dis-moi ce qu'il y a dedans.",
        ],
        accepted: "À l'est, au nord et à l'ouest. Prends de l'eau. Ne compte pas en trouver.",
        summary:
          "Le troupeau boit à trois sources en montant vers le nord. Va voir la source Rouge à l'est, la source aux Os au nord et la Dernière source à l'ouest, puis retourne voir Sabu.",
        reminder:
          "La source Rouge à l'est, la source aux Os au nord, la Dernière source à l'ouest. Les trois.",
        complete: [
          "Sèche, et sèche. Et la dernière qui se remplit encore, lentement, par en dessous.",
          "C'est une mauvaise année, mais pas la pire. Quand la pluie vient, les sèches se remplissent par le haut, et vite.",
          "Ce qui m'inquiète, ce sont les traces autour de la Dernière source. De grosses traces qui viennent et ne repartent pas. Quelque chose est couché là-bas, et attend ce qui vient boire.",
        ],
      },
    },
  },
  {
    id: "sails-at-dawn",
    giverId: "sabu",
    turnInId: "sabu",
    requires: ["the-last-springs"],
    level: 56,
    objectives: [{ kind: "catch", speciesId: "dimetrodon", mapId: "dry-heart", count: 1 }],
    reward: { xp: 6000, money: 1250, items: { "forkfern-tea": 2 } },
    text: {
      en: {
        title: "Sails at Dawn",
        offer: [
          "Before you go near that spring, you should understand the old ones. Everything out here was old before the long-necks came, and the old ones live by the sun.",
          "At dawn the sail-backs line up on the rocks north-east of here, sails turned to the light. Bring me one, and I'll show you.",
        ],
        accepted: "The Sail Rocks, at first light. They're slow then. Later, they won't be.",
        summary:
          "Sabu wants to show you how the old creatures of the Dry Heart live. Tame a Dimetrodon, which bask on the Sail Rocks north-east of Warmwell, then go back to Sabu.",
        reminder: "A sail-back, from the rocks north-east. Bring it to me.",
        complete: [
          "Feel its sail. Cold, still? Now hold it to the sun a while... and feel again.",
          "The sun warms the sail, and the sail warms the beast. Until it has, it can barely walk. That's how most of the old ones are.",
          "And that's why the hunters wait. A cold beast at dawn can't run. Whatever lies at the Last Spring knows the herd will come to drink at first light, stiff from the night.",
        ],
      },
      fr: {
        title: "Des voiles à l'aube",
        offer: [
          "Avant d'approcher de cette source, tu dois comprendre les anciens. Tout ce qui vit ici était déjà vieux avant l'arrivée des longs-cous, et les anciens vivent par le soleil.",
          "À l'aube, les dos-à-voile s'alignent sur les rochers au nord-est d'ici, la voile tournée vers la lumière. Ramène-m'en un, et je te montrerai.",
        ],
        accepted:
          "Les rochers aux Voiles, aux premières lueurs. Ils sont lents à cette heure-là. Plus tard, beaucoup moins.",
        summary:
          "Sabu veut te montrer comment vivent les vieilles créatures du désert. Apprivoise un Dimetrodon, qui se chauffent sur les rochers aux Voiles au nord-est de Warmwell, puis retourne voir Sabu.",
        reminder: "Un dos-à-voile, des rochers du nord-est. Ramène-le-moi.",
        complete: [
          "Touche sa voile. Froide, encore ? Maintenant, tiens-la au soleil un moment... et touche de nouveau.",
          "Le soleil chauffe la voile, et la voile chauffe la bête. Tant que ce n'est pas fait, elle marche à peine. La plupart des anciens sont ainsi.",
          "Et c'est pour ça que les chasseurs attendent. À l'aube, une bête froide ne peut pas courir. Ce qui est couché à la Dernière source sait que le troupeau viendra boire aux premières lueurs, raide de la nuit.",
        ],
      },
    },
  },
  {
    id: "the-old-hunter",
    giverId: "sabu",
    turnInId: "sabu",
    requires: ["sails-at-dawn"],
    level: 57,
    objectives: [{ kind: "setBattle", setBattleId: "last-spring-inostrancevia", count: 1 }],
    reward: { xp: 7200, money: 1600, items: { "forkfern-balm": 3 } },
    text: {
      en: {
        title: "The Old Hunter",
        offer: [
          "I went up to the Last Spring last night, as close as I dared. It's one of the sabre-teeth. Not the small kind that hunt in the scrub. The big one.",
          "My grandmother saw one once, and nobody has since. I thought they were gone.",
          "When the herd comes to drink at dawn, the bull will be last and slowest. Get it away from the water before the new moon.",
        ],
        accepted:
          "The Last Spring, on the road west. It lies in the mud on the near side. Go while you are warm and it isn't.",
        summary:
          "A huge Inostrancevia lies in the mud at the Last Spring, waiting for the herd and the slow old bull to come and drink. Drive it off before the new moon, then go back to Sabu.",
        reminder: "The Last Spring, to the west. Get the sabre-tooth away from the water.",
        complete: [
          "It went back into the rocks? Then it will go hungry a while, and hunt the scrub like the others.",
          "That may be the last of its kind, out there. There was a time the whole world belonged to its kind. Now one of them waits at a spring for an old long-neck.",
        ],
        completeIfTamed: [
          "It came with you. The big sabre-tooth, walking behind you like a dog.",
          "That may be the last of its kind. There was a time the whole world belonged to them, and now the last one follows a traveller from the south.",
          "Look after it. Nobody will ever see another.",
        ],
      },
      fr: {
        title: "Le vieux chasseur",
        offer: [
          "Je suis monté à la Dernière source cette nuit, aussi près que j'ai osé. C'est un des dents-de-sabre. Pas les petits qui chassent dans les broussailles. Le grand.",
          "Ma grand-mère en a vu un, une fois, et personne depuis. Je les croyais disparus.",
          "Quand le troupeau viendra boire à l'aube, le vieux mâle sera le dernier et le plus lent. Éloigne cette bête de l'eau avant la nouvelle lune.",
        ],
        accepted:
          "La Dernière source, sur la route de l'ouest. Il est couché dans la boue, du côté de la route. Vas-y pendant que tu es chaud et lui non.",
        summary:
          "Un énorme Inostrancevia est couché dans la boue de la Dernière source, et attend que le troupeau et le vieux mâle viennent boire. Chasse-le avant la nouvelle lune, puis retourne voir Sabu.",
        reminder: "La Dernière source, à l'ouest. Éloigne le dent-de-sabre de l'eau.",
        complete: [
          "Il est reparti dans les rochers ? Alors il aura faim un moment, et il chassera dans les broussailles comme les autres.",
          "C'est peut-être le dernier de son espèce, là-bas. Il fut un temps où le monde entier appartenait aux siens. Aujourd'hui, l'un d'eux attend un vieux long-cou au bord d'une source.",
        ],
        completeIfTamed: [
          "Il est venu avec toi. Le grand dent-de-sabre, qui te suit comme un chien.",
          "C'est peut-être le dernier de son espèce. Il fut un temps où le monde entier appartenait aux siens, et voilà que le dernier suit un voyageur venu du sud.",
          "Prends soin de lui. Personne n'en reverra jamais un autre.",
        ],
      },
    },
  },
  {
    id: "the-herd-comes-through",
    giverId: "sabu",
    turnInId: "sabu",
    requires: ["the-old-hunter"],
    level: 58,
    objectives: [{ kind: "visit", mapId: "dry-heart", area: "Last Spring", count: 1 }],
    reward: { xp: 7600, money: 1700, items: {} },
    text: {
      en: {
        title: "The Herd Comes Through",
        offer: [
          "Smell that? Rain, at last, on the far side of the sand. Tonight is the new moon.",
          "By morning the springs will be full and the herd will be here. Go to the Last Spring and watch them drink. Then come and tell an old man about it.",
        ],
        accepted: "The Last Spring. Stand back from the water and let them come.",
        summary:
          "The rain has reached the Dry Heart at the new moon, and the herd is coming through. Go to the Last Spring to watch them drink, then go back to Sabu.",
        reminder: "The Last Spring, to the west. Watch the herd drink.",
        complete: [
          "They all drank? And the old bull too, last of all, standing in the water up to his knees?",
          "And then west, toward the highlands. They always go that way. The road goes up through the Fernwall to the slopes where the long-necks lay their eggs. Where they all began, my grandmother said.",
          "If you follow him there, come back one day and tell me how it ends.",
        ],
      },
      fr: {
        title: "Le troupeau passe",
        offer: [
          "Tu sens ? La pluie, enfin, de l'autre côté du sable. Cette nuit, c'est la nouvelle lune.",
          "Au matin, les sources seront pleines et le troupeau sera là. Va à la Dernière source et regarde-les boire. Puis reviens raconter ça à un vieil homme.",
        ],
        accepted: "La Dernière source. Tiens-toi loin de l'eau, et laisse-les venir.",
        summary:
          "La pluie a atteint le désert à la nouvelle lune, et le troupeau traverse. Va à la Dernière source les regarder boire, puis retourne voir Sabu.",
        reminder: "La Dernière source, à l'ouest. Regarde le troupeau boire.",
        complete: [
          "Ils ont tous bu ? Et le vieux mâle aussi, le dernier, dans l'eau jusqu'aux genoux ?",
          "Et ensuite vers l'ouest, vers les hautes terres. Ils vont toujours par là. La route monte par le Fernwall jusqu'aux pentes où les longs-cous pondent. Là où tout a commencé pour eux, disait ma grand-mère.",
          "Si tu le suis là-bas, reviens un jour me dire comment ça finit.",
        ],
      },
    },
  },
  {
    id: "up-the-fernwall",
    giverId: "sabu",
    turnInId: "teru",
    requires: ["the-herd-comes-through"],
    level: 58,
    objectives: [{ kind: "visit", mapId: "fernwall-highlands", area: "Highnest", count: 1 }],
    reward: { xp: 6200, money: 1300, items: {} },
    text: {
      en: {
        title: "Up the Fernwall",
        offer: [
          "Still here? The herd left at first light. The bull went last, as always, and slower than yesterday.",
          "The road climbs west out of the sand into the Fernwall. At the top there's a village of nest-wardens, Highnest. Teru keeps the count of the giants' eggs there, as her mother did.",
          "Tell her Sabu sent you, and that the bull is coming. She'll want to know.",
        ],
        accepted: "West, past the Last Spring, and up. You'll smell the ferns before you see them.",
        summary:
          "The herd has left the Dry Heart for the highlands, the old bull last of all. Follow the road west into Fernwall Highlands, to the nest-wardens' village of Highnest, and find Teru.",
        reminder: "West, up into the ferns. Highnest is at the top of the road.",
        complete: [
          "Sabu sent you? Then the old salt is still alive. Sit down, sit.",
          "The bull? Yes. The herd came up this morning, and he came after it, a long way after. He's lying in the ferns below the village now, getting his breath back.",
          "Every summer the giants come up this road to lay, and every summer a few old ones come with them who won't go down again. We call it walking home.",
        ],
      },
      fr: {
        title: "Vers le Fernwall",
        offer: [
          "Encore là ? Le troupeau est parti aux premières lueurs. Le vieux mâle en dernier, comme toujours, et plus lent qu'hier.",
          "La route quitte le sable vers l'ouest et monte dans le Fernwall. Tout en haut, il y a un village de gardiens de nids, Highnest. Teru y tient le compte des œufs des géants, comme sa mère avant elle.",
          "Dis-lui que c'est Sabu qui t'envoie, et que le vieux mâle arrive. Elle voudra le savoir.",
        ],
        accepted:
          "À l'ouest, après la Dernière source, et ça monte. Tu sentiras les fougères avant de les voir.",
        summary:
          "Le troupeau a quitté le désert pour les hautes terres, le vieux mâle le dernier de tous. Suis la route vers l'ouest dans les Fernwall Highlands, jusqu'au village des gardiens de nids, Highnest, et trouve Teru.",
        reminder: "À l'ouest, dans les fougères. Highnest est tout en haut de la route.",
        complete: [
          "Sabu t'envoie ? Alors le vieux sel est toujours en vie. Assieds-toi, assieds-toi.",
          "Le vieux mâle ? Oui. Le troupeau est monté ce matin, et lui derrière, très loin derrière. Il est couché dans les fougères sous le village, il reprend son souffle.",
          "Chaque été, les géants montent par cette route pour pondre, et chaque été, quelques vieux montent avec eux et ne redescendent plus. On appelle ça rentrer chez soi.",
        ],
      },
    },
  },
  {
    id: "mouse-small",
    giverId: "teru",
    turnInId: "teru",
    requires: ["up-the-fernwall"],
    level: 58,
    objectives: [{ kind: "catch", speciesId: "mussaurus", mapId: "fernwall-highlands", count: 1 }],
    reward: { xp: 6400, money: 1350, items: { "forkfern-tea": 2 } },
    text: {
      en: {
        title: "Mouse-Small",
        offer: [
          "Before anything else, you should see what the road is for. Up on the Hatchling Slope, east of here, last summer's young are out of the nest.",
          "Mussaurus. They come out of the egg small enough to sit in your hand, and they keep together, the young with the young, away from the grown ones. The grown ones keep to the edges of the slope.",
          "Bring me one of the grown ones, and I'll show you something nobody believes.",
        ],
        accepted:
          "The Hatchling Slope, north-east. Mind where you step: the little ones hide in the ferns.",
        summary:
          "Mussaurus hatchlings fill the Hatchling Slope, keeping apart from the grown ones. Tame a grown Mussaurus on the Hatchling Slope, north-east of Highnest, and bring it to Teru.",
        reminder: "A grown Mussaurus, from the edge of the Hatchling Slope.",
        complete: [
          "Look at the size of it. Now look at this one, asleep in my hand. Its tail goes twice round my thumb.",
          "That's all they are when they hatch. Eight summers later, they're that. The one you tamed sat in a warden's hand once. We keep the count, so we'd know.",
          "The young keep with the young until they're too big for anything on the slope to take. Then they go over to the grown ones. Nobody shows them. They just go.",
        ],
      },
      fr: {
        title: "Petit comme une souris",
        offer: [
          "Avant tout, tu dois voir à quoi sert la route. Là-haut, sur la pente aux Petits, à l'est d'ici, les jeunes de l'été dernier sont sortis du nid.",
          "Des Mussaurus. Ils sortent de l'œuf assez petits pour tenir dans la main, et ils restent ensemble, les jeunes avec les jeunes, loin des grands. Les grands se tiennent au bord de la pente.",
          "Ramène-moi un des grands, et je te montrerai une chose que personne ne croit.",
        ],
        accepted:
          "La pente aux Petits, au nord-est. Fais attention où tu marches : les petits se cachent dans les fougères.",
        summary:
          "Des petits Mussaurus remplissent la pente aux Petits, à l'écart des grands. Apprivoise un Mussaurus adulte sur la pente aux Petits, au nord-est de Highnest, et amène-le à Teru.",
        reminder: "Un Mussaurus adulte, du bord de la pente aux Petits.",
        complete: [
          "Regarde comme il est grand. Maintenant, regarde celui-ci, endormi dans ma main. Sa queue fait deux fois le tour de mon pouce.",
          "Voilà tout ce qu'ils sont à l'éclosion. Huit étés plus tard, ils sont comme ça. Celui que tu as apprivoisé a tenu dans la main d'un gardien, un jour. On tient le compte, alors on le sait.",
          "Les jeunes restent avec les jeunes jusqu'à ce qu'ils soient trop gros pour que quoi que ce soit sur la pente les attrape. Alors ils passent chez les grands. Personne ne leur montre. Ils y vont, c'est tout.",
        ],
      },
    },
  },
  {
    id: "red-jaws-in-the-ferns",
    giverId: "teru",
    turnInId: "teru",
    requires: ["mouse-small"],
    level: 59,
    objectives: [
      { kind: "defeat", speciesId: "erythrosuchus", mapId: "fernwall-highlands", count: 3 },
    ],
    reward: { xp: 6800, money: 1450, items: {} },
    text: {
      en: {
        title: "Red Jaws in the Ferns",
        offer: [
          "When the herds come up to lay, the red jaws come down. Erythrosuchus. They lie in the red ferns south-east of the village, the same colour as the leaves, and wait.",
          "They're all head. They take eggs, hatchlings, anything slow. And there's nothing on this road slower than your bull.",
          "Drive three of them off before he's on his feet again.",
        ],
        accepted:
          "The Red Ferns, down the east road and south. You'll see them when they open their mouths, and not before.",
        summary:
          "Erythrosuchus have come down to the Red Ferns to hunt the nesting herds, and the old bull is slow. Beat three Erythrosuchus in Fernwall Highlands, then go back to Teru.",
        reminder: "Three red jaws, from the ferns south-east of the village.",
        complete: [
          "Three? They'll keep off for a night or two, and a night or two is what he needed.",
          "He's up. He went past the gate an hour ago without looking at any of us, straight for the Oldest Slope. He knows where he's going.",
        ],
      },
      fr: {
        title: "Des gueules rouges dans les fougères",
        offer: [
          "Quand les troupeaux montent pondre, les gueules rouges descendent. Des Erythrosuchus. Ils se couchent dans les fougères rousses au sud-est du village, de la même couleur que les feuilles, et ils attendent.",
          "Ils ne sont qu'une tête. Ils prennent les œufs, les petits, tout ce qui est lent. Et il n'y a rien de plus lent sur cette route que ton vieux mâle.",
          "Chasses-en trois avant qu'il soit de nouveau debout.",
        ],
        accepted:
          "Les fougères Rousses, par la route de l'est puis vers le sud. Tu les verras quand ils ouvriront la gueule, pas avant.",
        summary:
          "Des Erythrosuchus sont descendus dans les fougères Rousses pour chasser les troupeaux qui pondent, et le vieux mâle est lent. Bats trois Erythrosuchus dans les Fernwall Highlands, puis retourne voir Teru.",
        reminder: "Trois gueules rouges, des fougères au sud-est du village.",
        complete: [
          "Trois ? Ils se tiendront à l'écart une nuit ou deux, et c'est tout ce qu'il lui fallait.",
          "Il est debout. Il est passé devant la porte il y a une heure sans regarder personne, droit vers la pente Ancienne. Il sait où il va.",
        ],
      },
    },
  },
  {
    id: "the-bull-lies-down",
    giverId: "teru",
    turnInId: "teru",
    requires: ["red-jaws-in-the-ferns"],
    level: 59,
    objectives: [{ kind: "visit", mapId: "fernwall-highlands", area: "Oldest Slope", count: 1 }],
    reward: { xp: 7000, money: 1500, items: {} },
    text: {
      en: {
        title: "The Bull Lies Down",
        offer: [
          "The Oldest Slope is the first nesting ground, north-west, above the village. Only the big ones lay there now, the Riojasaurus mothers. They dig their nests into the old nests, and those were dug into older ones still.",
          "Go up after him. Quietly. I want to know where he stops.",
        ],
        accepted: "North-west, up through the ferns. If the mothers lie down, you stand still.",
        summary:
          "The old bull has walked past Highnest to the Oldest Slope, where the Riojasaurus mothers nest. Follow him there, then go back to Teru.",
        reminder: "The Oldest Slope, north-west of the village. Follow the bull.",
        complete: [
          "By the top nest? Lying down with his neck along the ground, among the mothers? And they let him?",
          "That's the oldest nest on the slope. My mother's mother said the first giants hatched there. He's walked all the way back from your red cliffs to lie down where his kind began.",
          "He won't get up again, I think. But he isn't done yet. You weren't the only one who saw him go up there.",
        ],
      },
      fr: {
        title: "Le vieux mâle se couche",
        offer: [
          "La pente Ancienne, c'est le premier lieu de ponte, au nord-ouest, au-dessus du village. Seuls les plus grands y pondent aujourd'hui, les mères Riojasaurus. Elles creusent leurs nids dans les vieux nids, et ceux-là étaient creusés dans de plus vieux encore.",
          "Monte derrière lui. Doucement. Je veux savoir où il s'arrête.",
        ],
        accepted:
          "Au nord-ouest, à travers les fougères. Si les mères se couchent, toi, tu ne bouges plus.",
        summary:
          "Le vieux mâle est passé devant Highnest et monte vers la pente Ancienne, où nichent les mères Riojasaurus. Suis-le jusque-là, puis retourne voir Teru.",
        reminder: "La pente Ancienne, au nord-ouest du village. Suis le vieux mâle.",
        complete: [
          "Près du nid du haut ? Couché, le cou allongé sur le sol, parmi les mères ? Et elles l'ont laissé faire ?",
          "C'est le plus vieux nid de la pente. La mère de ma mère disait que les premiers géants y ont éclos. Il est revenu à pied de tes falaises rouges pour se coucher là où les siens ont commencé.",
          "Il ne se relèvera plus, je crois. Mais ce n'est pas fini. Tu n'es pas le seul à l'avoir vu monter là-haut.",
        ],
      },
    },
  },
  {
    id: "guarding-the-nests",
    giverId: "teru",
    turnInId: "teru",
    requires: ["the-bull-lies-down"],
    level: 60,
    objectives: [{ kind: "setBattle", setBattleId: "oldest-slope-erythrosuchus", count: 1 }],
    reward: { xp: 8400, money: 1900, items: { "forkfern-balm": 3 } },
    text: {
      en: {
        title: "Guarding the Nests",
        offer: [
          "Last night something came up the slope, and the mothers stood up off their nests, all together. Nothing makes them do that.",
          "It's the biggest red jaw anyone here has ever seen. It came for the nest the bull is lying by, and he lifted his head at it, and it went back down. But he can't do that twice.",
          "Be up there before it comes back.",
        ],
        accepted: "The top of the Oldest Slope. Stand between it and the nest.",
        summary:
          "A huge Erythrosuchus is hunting the oldest nest, where the old bull lies. Stand between it and the nest on the Oldest Slope, then go back to Teru.",
        reminder: "The top of the Oldest Slope, by the bull. Keep the red jaw off the nest.",
        complete: [
          "It went down into the red ferns and stayed there? Then the eggs will hatch, and he'll see them.",
          "The mothers lay back down when it had gone. All of them at once, the way they stood up. Then the bull put his head down too.",
        ],
        completeIfTamed: [
          "It came with you. The red jaw, down through the ferns behind you, past every nest on the slope, and it didn't look at one of them.",
          "The mothers lay back down when it had gone. Then the bull put his head down too.",
          "Keep it away from the slopes, though. It won't forget what eggs taste like.",
        ],
      },
      fr: {
        title: "La garde des nids",
        offer: [
          "Cette nuit, quelque chose est monté sur la pente, et les mères se sont levées de leurs nids, toutes ensemble. Rien ne leur fait faire ça.",
          "C'est la plus grosse gueule rouge qu'on ait jamais vue ici. Elle est venue pour le nid près duquel le vieux mâle est couché, et il a levé la tête vers elle, et elle est redescendue. Mais il ne pourra pas le faire deux fois.",
          "Sois là-haut avant qu'elle revienne.",
        ],
        accepted: "Le haut de la pente Ancienne. Mets-toi entre elle et le nid.",
        summary:
          "Un énorme Erythrosuchus chasse autour du plus vieux nid, là où le vieux mâle est couché. Mets-toi entre lui et le nid sur la pente Ancienne, puis retourne voir Teru.",
        reminder:
          "Le haut de la pente Ancienne, près du vieux mâle. Tiens la gueule rouge loin du nid.",
        complete: [
          "Elle est redescendue dans les fougères rousses, et elle y est restée ? Alors les œufs écloront, et il les verra.",
          "Les mères se sont recouchées quand elle est partie. Toutes en même temps, comme elles s'étaient levées. Puis le vieux mâle a reposé la tête, lui aussi.",
        ],
        completeIfTamed: [
          "Elle est venue avec toi. La gueule rouge, derrière toi à travers les fougères, devant chaque nid de la pente, et elle n'en a pas regardé un seul.",
          "Les mères se sont recouchées quand elle est partie. Puis le vieux mâle a reposé la tête, lui aussi.",
          "Garde-la loin des pentes, quand même. Elle n'oubliera pas le goût des œufs.",
        ],
      },
    },
  },
  {
    id: "the-first-painting",
    giverId: "teru",
    turnInId: "teru",
    requires: ["guarding-the-nests"],
    level: 60,
    objectives: [{ kind: "visit", mapId: "first-wall", area: "The First Wall", count: 1 }],
    reward: { xp: 7400, money: 1600, items: {} },
    text: {
      en: {
        title: "The First Painting",
        offer: [
          "You've done what the road asked of you. Now I'll show you why it goes where it goes.",
          "Under the ridge, north of the village, there's a cave. The first wardens painted the giants there, before Sabu's people, before your Ysa's, before the Gate-folk. Go in and look at the far wall.",
        ],
        accepted:
          "North, under the ridge. Take your time in there: it's dark, and the paint is old.",
        summary:
          "Teru wants you to see the oldest painting of the giants, in the First Wall cave under the ridge north of Highnest. Look at it, then go back to Teru.",
        reminder: "The cave under the ridge, north of the village. Look at the far wall.",
        complete: [
          "Two lines, leaving the nests. One into smoke, one into waves. You saw them.",
          "The smoke line is your road. The giants went through the rift to your red cliffs, and Ysa's grandmother painted them coming out. The other line went west across the sea, to a land where the world is younger, my mother said, and the beasts are bigger and stranger again.",
          "Nobody from here has followed that line. Maybe nobody ever will.",
          "I've painted the wall for you on a hide, both lines. Take it home to your elder. She's been singing half a song all her life.",
        ],
      },
      fr: {
        title: "La première peinture",
        offer: [
          "Tu as fait ce que la route te demandait. Maintenant, je vais te montrer pourquoi elle va là où elle va.",
          "Sous la crête, au nord du village, il y a une grotte. Les premiers gardiens y ont peint les géants, avant les gens de Sabu, avant ceux de ton Ysa, avant ceux de la Porte. Entre, et regarde le mur du fond.",
        ],
        accepted:
          "Au nord, sous la crête. Prends ton temps là-dedans : il fait noir, et la peinture est vieille.",
        summary:
          "Teru veut que tu voies la plus vieille peinture des géants, dans la grotte du Premier Mur, sous la crête au nord de Highnest. Regarde-la, puis retourne voir Teru.",
        reminder: "La grotte sous la crête, au nord du village. Regarde le mur du fond.",
        complete: [
          "Deux files qui quittent les nids. L'une dans la fumée, l'autre dans les vagues. Tu les as vues.",
          "La file de la fumée, c'est ta route. Les géants sont passés par la faille jusqu'à tes falaises rouges, et la grand-mère d'Ysa les a peints en train d'en sortir. L'autre file est partie vers l'ouest, par-delà la mer, vers un pays où le monde est plus jeune, disait ma mère, et où les bêtes sont plus grandes et plus étranges encore.",
          "Personne d'ici n'a suivi cette file-là. Peut-être que personne ne le fera jamais.",
          "Je t'ai peint le mur sur une peau, les deux files. Rapporte-la à ton ancienne. Elle chante la moitié d'un chant depuis toujours.",
        ],
      },
    },
  },
  {
    id: "the-end-of-the-song",
    giverId: "teru",
    turnInId: "ysa",
    requires: ["the-first-painting"],
    level: 60,
    objectives: [],
    reward: { xp: 9000, money: 2500, items: { "stonewood-lure": 3 } },
    text: {
      en: {
        title: "The End of the Song",
        offer: [
          "Take the hide. Go back the way the bull came: down to Warmwell, past the Gate, through the smoke.",
          "Tell Sabu on your way. He asked you to, didn't he? He asks everybody.",
          "Your elder will know what to do with it.",
        ],
        accepted:
          "Down the road and through the smoke. The bull's tracks will be gone by now, but you know the way.",
        summary:
          "Teru has painted the First Wall on a hide for Elder Ysa. Take it home to Verdant Hollow, back through the Smoking Rift, and give it to Ysa at the river ford.",
        reminder: "Home through the smoke, to your elder. She has waited long enough.",
        complete: [
          "You've come back. And you're carrying something wrapped in a hide, carefully, the way you'd carry eggs.",
          "Two lines. Into the smoke, and into the waves. My grandmother only ever sang the first. She stopped at the smoke and said: the rest is for whoever walks it.",
          "So. The giants came out of the eggs on the high slopes, and went out two ways. One way to us. The other across the sea, to a land where the world is younger.",
          "And the bull lay down where he began. That's a good end for anyone. There: that's the whole song now.",
          "Except that it has a second road in it, little one, and nobody has walked that one. Rest first. Then we'll see.",
        ],
      },
      fr: {
        title: "La fin du chant",
        offer: [
          "Prends la peau. Repars par où le vieux mâle est venu : en bas jusqu'à Warmwell, après la Porte, à travers la fumée.",
          "Préviens Sabu en passant. Il te l'a demandé, non ? Il le demande à tout le monde.",
          "Ton ancienne saura quoi en faire.",
        ],
        accepted:
          "Descends la route et traverse la fumée. Les traces du vieux mâle ont disparu depuis longtemps, mais tu connais le chemin.",
        summary:
          "Teru a peint le Premier Mur sur une peau pour l'ancienne Ysa. Rapporte-la à Verdant Hollow, en repassant par la faille fumante, et donne-la à Ysa au gué de la rivière.",
        reminder: "Rentre par la fumée, jusqu'à ton ancienne. Elle a assez attendu.",
        complete: [
          "Te voilà revenu. Et tu portes quelque chose enveloppé dans une peau, avec soin, comme on porte des œufs.",
          "Deux files. Dans la fumée, et dans les vagues. Ma grand-mère ne chantait que la première. Elle s'arrêtait à la fumée et disait : la suite est pour celui qui la marchera.",
          "Alors. Les géants sont sortis des œufs sur les hautes pentes, et ils sont partis de deux côtés. D'un côté, vers nous. De l'autre, par-delà la mer, vers un pays où le monde est plus jeune.",
          "Et le vieux mâle s'est couché là où il a commencé. C'est une belle fin, pour n'importe qui. Voilà : le chant est entier, maintenant.",
          "Sauf qu'il y a une deuxième route dedans, petit, et personne ne l'a encore marchée. Repose-toi d'abord. Ensuite, on verra.",
        ],
      },
    },
  },
];
