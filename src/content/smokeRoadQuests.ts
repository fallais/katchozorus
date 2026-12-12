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
];
