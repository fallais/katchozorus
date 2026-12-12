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
          "So you come from the land where the giants go. Welcome to Kilnhold, and to our fire.",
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
          "Tu viens donc du pays où vont les géants. Bienvenue à Kilnhold, et à notre feu.",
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
          "Speaker Abri wants you to see the paintings inside the lava tower. Go into the Painted Hollow, at the foot of the tower in Kilnhold, then go back to Abri.",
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
          "Abri, la porte-parole, veut que tu voies les peintures à l'intérieur de la tour de lave. Entre dans le creux peint, au pied de la tour de Kilnhold, puis retourne voir Abri.",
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
];
