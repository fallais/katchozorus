import type { QuestContent } from "./questContent";

/**
 * Stillwater Lagoon: a split stone that Ilka cannot paint leads to the stone-readers of Flatstone,
 * whose lagoon keeps everything that sinks into its still water. The waking earth has shaken a
 * rockfall into the Reef Gate, cutting the lagoon off from the sea with a sea giant trapped inside.
 * The player faces the giant so Flatstone can dig the Gate open, then brings Ilka a stone to hang
 * beside her paintings. Quests appear in story order.
 */
export const STILLWATER_QUESTS: readonly QuestContent[] = [
  {
    id: "feathers-in-stone",
    giverId: "ilka",
    turnInId: "maren",
    requires: ["painted-wings"],
    level: 24,
    objectives: [],
    reward: { xp: 1400, money: 300, items: {} },
    text: {
      en: {
        title: "Feathers in Stone",
        offer: [
          "Before you go, look at this. A trader from the north left it with me in the spring.",
          "A flat stone, split in two like a shell. Inside, a creature with feathers, claws on its wings and teeth in its beak. Every feather is there, but not a speck of colour.",
          "I paint creatures in their true colours, and this one has none. The trader said it came from Flatstone, by a still lagoon past the river gorge north of here. Find whoever split it, and ask where its kind lives.",
        ],
        accepted:
          "Follow the river trail north through the gorge. When the pines end, you'll smell salt.",
        summary:
          "Ilka has a split stone with a feathered creature pressed inside. Take it north through the river gorge to Flatstone, by Stillwater Lagoon, and find whoever split it.",
        reminder:
          "Follow the river north through the gorge. Flatstone is on the lagoon's southern shore.",
        complete: [
          "Ilka's stone! I split that one myself, three summers ago, and traded it for a pot of her red paint.",
          "We are the stone-readers. The middle of the lagoon is heavy salt water where nothing breathes. What sinks there never rots: the mud closes over it, the mud turns to stone, and the stone keeps it.",
          "Split a stone along its grain and sometimes there is a creature inside, sleeping. This one we call a stone-bird.",
          "Where does its kind live? You'll have to meet the living ones to find out. But I warn you: lately the lagoon has been giving us more of its dead than ever.",
        ],
      },
      fr: {
        title: "Des plumes dans la pierre",
        offer: [
          "Avant que tu partes, regarde ça. Un marchand venu du nord me l'a laissé au printemps.",
          "Une pierre plate, fendue en deux comme un coquillage. Dedans, une créature avec des plumes, des griffes aux ailes et des dents dans le bec. Toutes les plumes y sont, mais pas une trace de couleur.",
          "Je peins les créatures dans leurs vraies couleurs, et celle-ci n'en a aucune. Le marchand disait qu'elle venait de Flatstone, près d'une lagune immobile, au-delà des gorges de la rivière au nord d'ici. Trouve qui l'a fendue, et demande où vivent ses semblables.",
        ],
        accepted:
          "Suis le sentier de la rivière vers le nord à travers les gorges. Quand les pins s'arrêtent, ça sent le sel.",
        summary:
          "Ilka a une pierre fendue où une créature à plumes est imprimée. Apporte-la au nord, par les gorges de la rivière, jusqu'à Flatstone, près de la Stillwater Lagoon, et trouve qui l'a fendue.",
        reminder:
          "Suis la rivière vers le nord à travers les gorges. Flatstone est sur la rive sud de la lagune.",
        complete: [
          "La pierre d'Ilka ! C'est moi qui l'ai fendue, il y a trois étés, et je l'ai échangée contre un pot de sa peinture rouge.",
          "Nous sommes les liseurs de pierres. Au milieu de la lagune, l'eau est lourde et salée, et rien n'y respire. Ce qui coule là-bas ne pourrit jamais : la vase se referme dessus, la vase devient pierre, et la pierre le garde.",
          "Fends une pierre dans le sens du grain et parfois, il y a une créature dedans, endormie. Celle-ci, nous l'appelons un oiseau de pierre.",
          "Où vivent ses semblables ? Il faudra rencontrer les vivants pour le savoir. Mais je te préviens : ces temps-ci, la lagune nous rend plus de morts que jamais.",
        ],
      },
    },
  },
  {
    id: "stone-birds",
    giverId: "maren",
    turnInId: "maren",
    requires: ["feathers-in-stone"],
    level: 25,
    objectives: [
      { kind: "catch", speciesId: "archaeopteryx", mapId: "stillwater-lagoon", count: 1 },
    ],
    reward: { xp: 1500, money: 0, items: { "clear-amber": 2 } },
    text: {
      en: {
        title: "Stone-Birds",
        offer: [
          "Half of Flatstone thinks the stone-birds are the spirits of drowned things, waiting in the stone. The other half thinks their kind still glides about the islets.",
          "I argued about it with my teacher for twenty years. He has been gone for ten, and I would still like to win.",
          "Those clumsy fliers that glide between the thickets and the shore: tame one and bring it to me. If it matches the stone, I win.",
        ],
        accepted:
          "Try the thickets and the shore. They glide more than they flap, so they never go far.",
        summary:
          "Maren wants to compare a living creature with her stone-bird. Tame an Archaeopteryx at Stillwater Lagoon, then show it to her at Flatstone.",
        reminder: "A stone-bird, alive. They glide between the thickets and the shore.",
        complete: [
          "Hold it still... There. Three claws on each wing. Small teeth. A long bony tail under the feathers. The same, down to the last bone.",
          "So the stone is not a spirit. It is a memory: one stone-bird that fell into the still water long ago, and was kept.",
          "I win, teacher. I'll tell you all about it when I see you.",
          "And yet... look at the shore. Dead fish everywhere, more every morning. The lagoon is keeping too much.",
        ],
      },
      fr: {
        title: "Oiseaux de pierre",
        offer: [
          "La moitié de Flatstone croit que les oiseaux de pierre sont les esprits des noyés, qui attendent dans la pierre. L'autre moitié croit que leurs semblables planent encore autour des îlots.",
          "J'en ai discuté avec mon maître pendant vingt ans. Il nous a quittés il y a dix ans, et j'aimerais quand même gagner.",
          "Ces voleteurs maladroits qui planent entre les fourrés et la rive : apprivoise-en un et amène-le-moi. S'il ressemble à la pierre, j'ai gagné.",
        ],
        accepted:
          "Cherche dans les fourrés et sur la rive. Ils planent plus qu'ils ne volent, alors ils ne vont jamais loin.",
        summary:
          "Maren veut comparer une créature vivante à son oiseau de pierre. Apprivoise un Archaeopteryx à la Stillwater Lagoon, puis montre-le-lui à Flatstone.",
        reminder: "Un oiseau de pierre, vivant. Ils planent entre les fourrés et la rive.",
        complete: [
          "Tiens-le bien... Voilà. Trois griffes à chaque aile. De petites dents. Une longue queue osseuse sous les plumes. Pareil, jusqu'au dernier os.",
          "Alors la pierre n'est pas un esprit. C'est un souvenir : un oiseau de pierre tombé dans l'eau immobile il y a longtemps, et qu'elle a gardé.",
          "J'ai gagné, maître. Je te raconterai tout quand je te reverrai.",
          "Et pourtant... regarde la rive. Des poissons morts partout, un peu plus chaque matin. La lagune garde trop de choses.",
        ],
      },
    },
  },
  {
    id: "the-reef-gate",
    giverId: "maren",
    turnInId: "maren",
    requires: ["stone-birds"],
    level: 25,
    objectives: [{ kind: "visit", mapId: "stillwater-lagoon", area: "Reef Gate", count: 1 }],
    reward: { xp: 1600, money: 300, items: {} },
    text: {
      en: {
        title: "The Reef Gate",
        offer: [
          "Twice a day the sea comes into the lagoon through the Reef Gate, the gap in the limestone to the north. It brings fresh water and fresh fish, and it keeps the still water down in the deep, where it belongs.",
          "This moon the tide hasn't come in once. The still water is rising, the fish are choking in the shallows, and the shore is turning white with salt.",
          "My knees can't climb the reef any more. Go to the Reef Gate and tell me what you see.",
        ],
        accepted:
          "Walk round the shore to the north side. The Gate is where the limestone opens onto the sea.",
        summary:
          "The tide no longer comes into Stillwater Lagoon. Go to the Reef Gate on its northern shore to find out why, then report back to Maren.",
        reminder: "The Reef Gate is on the lagoon's north side, where the reef opens onto the sea.",
        complete: [
          "A rockfall? The Gate has stood open since before my grandmother's grandmother.",
          "...The ground has been trembling all year. Small shakes, at night. Travellers say the earth is waking up under the red cliffs.",
          "If it woke enough to shake the reef, the Gate stays shut unless someone opens it.",
          "And there's worse. The rafters say the water by the Gate goes flat and quiet at dusk, as if something huge were holding its breath under it. Something big was in the lagoon when the Gate closed, and it's still in here with us.",
        ],
      },
      fr: {
        title: "La Reef Gate",
        offer: [
          "Deux fois par jour, la mer entre dans la lagune par la Reef Gate, la brèche dans le calcaire, au nord. Elle apporte de l'eau fraîche et du poisson frais, et elle maintient l'eau immobile au fond, là où elle doit rester.",
          "Depuis le début de la lune, la marée n'est pas entrée une seule fois. L'eau immobile remonte, les poissons étouffent dans les hauts-fonds, et la rive blanchit sous le sel.",
          "Mes genoux ne peuvent plus grimper sur le récif. Va à la Reef Gate et dis-moi ce que tu vois.",
        ],
        accepted:
          "Fais le tour de la rive jusqu'au côté nord. La Gate est là où le calcaire s'ouvre sur la mer.",
        summary:
          "La marée n'entre plus dans la Stillwater Lagoon. Va à la Reef Gate, sur la rive nord, pour comprendre pourquoi, puis reviens voir Maren.",
        reminder: "La Reef Gate est au nord de la lagune, là où le récif s'ouvre sur la mer.",
        complete: [
          "Un éboulement ? La Gate est ouverte depuis avant la grand-mère de ma grand-mère.",
          "... Le sol tremble depuis le début de l'année. De petites secousses, la nuit. Les voyageurs disent que la terre se réveille sous les falaises rouges.",
          "Si elle s'est assez réveillée pour secouer le récif, la Gate restera fermée, à moins que quelqu'un ne l'ouvre.",
          "Et il y a pire. Les gens des radeaux disent qu'au crépuscule, l'eau devient lisse et silencieuse près de la Gate, comme si quelque chose d'immense retenait son souffle dessous. Quelque chose de gros était dans la lagune quand la Gate s'est fermée, et c'est toujours là, avec nous.",
        ],
      },
    },
  },
  {
    id: "shell-crackers",
    giverId: "maren",
    turnInId: "maren",
    requires: ["the-reef-gate"],
    level: 26,
    objectives: [
      { kind: "defeat", speciesId: "machimosaurus", mapId: "stillwater-lagoon", count: 3 },
    ],
    reward: { xp: 1800, money: 0, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "Shell-Crackers",
        offer: [
          "We can't move those rocks while something huge hunts the water beside them. First the lagoon has to calm down.",
          "With the fish dying, the Machimosaurus have left the channels. They crawl up the shore at night and crack anything with a shell: turtles, crabs, and yesterday my best water jar.",
          "Every crunch draws the big one closer to the shore. Drive three of them back into the deep, so the shallows go quiet.",
        ],
        accepted: "Mind their bite. They crack turtles like nuts, and you're softer than a turtle.",
        summary:
          "Machimosaurus crawl ashore at night, and their crunching draws the trapped giant to the shallows. Beat three of them at Stillwater Lagoon, then return to Maren.",
        reminder: "Three Machimosaurus. Listen for the crunching along the shore.",
        complete: [
          "Listen... Nothing cracking. That's the first quiet night we've had all moon.",
          "The rafters went out at dusk and saw it by the Gate: a back as long as three rafts, rising and sinking, rising and sinking.",
          "It isn't hunting us. It's swimming along the rocks, looking for the way out it remembers. Like a creature in a pen.",
        ],
      },
      fr: {
        title: "Casseurs de coquilles",
        offer: [
          "On ne peut pas déplacer ces rochers tant que quelque chose d'immense chasse dans l'eau juste à côté. D'abord, il faut que la lagune se calme.",
          "Avec les poissons qui meurent, les Machimosaurus ont quitté les chenaux. La nuit, ils rampent sur la rive et cassent tout ce qui a une coquille : tortues, crabes, et hier, ma plus belle jarre.",
          "Chaque craquement attire le gros plus près du bord. Renvoie-en trois au fond, que les hauts-fonds retrouvent le silence.",
        ],
        accepted:
          "Attention à leur morsure. Ils cassent les tortues comme des noix, et tu es plus tendre qu'une tortue.",
        summary:
          "Les Machimosaurus rampent sur la rive la nuit, et leurs craquements attirent le géant prisonnier vers les hauts-fonds. Bats-en trois à la Stillwater Lagoon, puis retourne voir Maren.",
        reminder: "Trois Machimosaurus. Guette les craquements le long de la rive.",
        complete: [
          "Écoute... Plus rien ne craque. C'est la première nuit calme depuis le début de la lune.",
          "Les gens des radeaux sont sortis au crépuscule et l'ont vu près de la Gate : un dos aussi long que trois radeaux, qui monte et qui plonge, qui monte et qui plonge.",
          "Il ne nous chasse pas. Il longe les rochers en cherchant la sortie dont il se souvient. Comme une bête dans un enclos.",
        ],
      },
    },
  },
  {
    id: "the-shadow-under-the-rafts",
    giverId: "maren",
    turnInId: "maren",
    requires: ["shell-crackers"],
    level: 28,
    objectives: [{ kind: "setBattle", setBattleId: "trapped-liopleurodon", count: 1 }],
    reward: { xp: 2600, money: 700, items: {} },
    text: {
      en: {
        title: "The Shadow Under the Rafts",
        offer: [
          "Here's what we'll do. At low tide, everyone in Flatstone goes up to the Gate with poles and ropes to shift the rocks.",
          "But nobody will stand in that water while the giant patrols it. Someone has to face it first: wear it out, or win it over.",
          "You've done this before, I think. You have the look of someone who has stood in front of something much bigger than themselves. Go to the Gate at dusk.",
        ],
        accepted:
          "It waits by the rockfall. If it comes for you, don't back into the deep water. Nothing comes back out of the still water.",
        summary:
          "A Liopleurodon has been trapped in the lagoon since the Reef Gate closed. Face it by the Gate, beat it or tame it so Flatstone can dig the Gate open, then return to Maren.",
        reminder: "The giant waits by the rockfall at the Reef Gate. Go at dusk.",
        complete: [
          "We watched from the shore. It sank down into the still water and stayed there, worn out, while we shifted rocks all night.",
          "At dawn the first stone rolled into the sea, and the tide came pouring through the gap. You should have heard it, after a whole moon of silence.",
          "And the giant rose with the tide and went out with it. One flick of its tail, and the lagoon was ours again.",
          "It will take the still water a long time to sink back down where it belongs. But it will. The sea is breathing in here again.",
        ],
        completeIfTamed: [
          "It's following you. It's following you! I've read stones for forty years and never read anything like that.",
          "With the giant on the shore at your heels, the rafters didn't wait for low tide. They had the first rocks off the Gate before dark.",
          "At dawn the tide came pouring through the gap. You should have heard it, after a whole moon of silence.",
          "Look after it. It belongs to the open sea, and now it belongs with you as well. That's a lot for one creature to carry.",
        ],
      },
      fr: {
        title: "L'ombre sous les radeaux",
        offer: [
          "Voilà ce qu'on va faire. À marée basse, tout Flatstone montera à la Gate avec des perches et des cordes pour déplacer les rochers.",
          "Mais personne n'ira dans cette eau tant que le géant y patrouille. Quelqu'un doit l'affronter d'abord : l'épuiser, ou le gagner à sa cause.",
          "Tu as déjà fait ça, je crois. Tu as l'air de quelqu'un qui s'est déjà dressé devant bien plus grand que soi. Va à la Gate au crépuscule.",
        ],
        accepted:
          "Il attend près de l'éboulement. S'il fonce sur toi, ne recule pas vers l'eau profonde. Rien ne ressort de l'eau immobile.",
        summary:
          "Un Liopleurodon est prisonnier de la lagune depuis la fermeture de la Reef Gate. Affronte-le près de la Gate, bats-le ou apprivoise-le pour que Flatstone puisse la dégager, puis retourne voir Maren.",
        reminder: "Le géant attend près de l'éboulement, à la Reef Gate. Vas-y au crépuscule.",
        complete: [
          "On regardait depuis la rive. Il a coulé dans l'eau immobile et il y est resté, épuisé, pendant qu'on déplaçait les rochers toute la nuit.",
          "À l'aube, la première pierre a roulé dans la mer, et la marée s'est engouffrée dans la brèche. Il fallait entendre ça, après toute une lune de silence.",
          "Et le géant est remonté avec la marée, et il est reparti avec elle. Un coup de queue, et la lagune était de nouveau à nous.",
          "Il faudra longtemps pour que l'eau immobile redescende là où elle doit être. Mais elle redescendra. La mer respire de nouveau ici.",
        ],
        completeIfTamed: [
          "Il te suit. Il te suit ! Je lis les pierres depuis quarante ans et je n'ai jamais rien lu de pareil.",
          "Avec le géant sur la rive, sur tes talons, les gens des radeaux n'ont pas attendu la marée basse. Les premiers rochers ont quitté la Gate avant la nuit.",
          "À l'aube, la marée s'est engouffrée dans la brèche. Il fallait entendre ça, après toute une lune de silence.",
          "Prends soin de lui. Il appartient à la haute mer, et maintenant il est aussi avec toi. C'est beaucoup à porter pour une seule créature.",
        ],
      },
    },
  },
  {
    id: "stone-and-colour",
    giverId: "maren",
    turnInId: "ilka",
    requires: ["the-shadow-under-the-rafts"],
    level: 28,
    objectives: [],
    reward: { xp: 1800, money: 500, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Stone and Colour",
        offer: [
          "Before you go, take this. I split it this morning on the shelf, with the tide roaring in behind me.",
          "A stone-bird with its wings open, as if it fell asleep in the air. The finest I've ever split. It's for Ilka, to hang beside her paintings.",
          "She keeps the colours and we keep the shapes. Between the two of us, nothing that lives here will be forgotten.",
        ],
        accepted:
          "South through the gorge to Coldspring. Carry it flat, and don't drop it: it has waited long enough.",
        summary:
          "Maren split a perfect stone-bird for Ilka. Carry it south through the gorge to Ilka at Coldspring, in Greypine Heights.",
        reminder: "Ilka is at Coldspring, south through the gorge. Carry the stone flat.",
        complete: [
          "Oh. Look at the wings. Every feather, just as it lay.",
          "I spend my days chasing colours that fade the moment a creature dies. And the stone-readers keep creatures that died before anyone ever saw them.",
          "Help me hang it here, among the paintings. Tomorrow I'll paint a stone-bird in its true colours beside it. You've seen one up close, so you can tell me if I get them wrong.",
          "Maren says there are stones like this all over the world, waiting to be split. Imagine what's sleeping in them.",
        ],
      },
      fr: {
        title: "La pierre et la couleur",
        offer: [
          "Avant que tu partes, prends ceci. Je l'ai fendue ce matin sur la terrasse, avec la marée qui grondait derrière moi.",
          "Un oiseau de pierre aux ailes ouvertes, comme endormi en plein vol. La plus belle que j'aie jamais fendue. Elle est pour Ilka, à accrocher près de ses peintures.",
          "Elle garde les couleurs, et nous les formes. À nous deux, rien de ce qui vit ici ne sera oublié.",
        ],
        accepted:
          "Au sud par les gorges, jusqu'à Coldspring. Porte-la à plat, et ne la fais pas tomber : elle a assez attendu.",
        summary:
          "Maren a fendu un oiseau de pierre parfait pour Ilka. Apporte-le au sud, par les gorges, à Ilka, à Coldspring, dans les Greypine Heights.",
        reminder: "Ilka est à Coldspring, au sud par les gorges. Porte la pierre à plat.",
        complete: [
          "Oh. Regarde les ailes. Chaque plume, exactement comme elle est tombée.",
          "Je passe mes journées à courir après des couleurs qui s'effacent dès qu'une créature meurt. Et les liseurs de pierres gardent des créatures mortes avant que quiconque les ait vues.",
          "Aide-moi à l'accrocher ici, parmi les peintures. Demain, je peindrai à côté un oiseau de pierre dans ses vraies couleurs. Tu en as vu un de près : tu me diras si je me trompe.",
          "Maren dit qu'il y a des pierres comme celle-ci partout dans le monde, qui attendent d'être fendues. Imagine ce qui dort dedans.",
        ],
      },
    },
  },
];
