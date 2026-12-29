import type { Poem, RcfEpisode, SoundCloudTrack, RadioPanikShow } from './types';

// Catalogue des textes originaux et pistes audio de Mireille Serck (« Mine de rien » / « Do ré mi reille »)
// Sources : page Facebook « Mine de rien » et SoundCloud public.

export const POEMS: Poem[] = [
  {
    id: 'lobscurite-est-rentre',
    title: 'L’obscurité est rentré',
    subtitle: 'Prendre le temps par la main',
    date: 'Décembre 2026',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    soundCloudUrl: 'https://soundcloud.com/user-778922505/mireille-demain',
    rcfEpisodeId: '740038',
    excerpt:
      'Respiration. Expiration. Je laisse couler les idées, je suis plus forte, je suis plus qu’une continuité du passé. Je veux dresser demain, le rebâtir.',
    sourceNote: 'Chronique « Des mots sur des maux » (Radio RCF) — 17 décembre 2026',
    stanzas: [
      [
        'L’obscurité est entrée en ce début de soirée.',
        'Le vent souffle sur une feuille morte.',
        'Elle tombe, s’envole, le tout l’emporte.',
        'A-t-elle un moment résisté ou s’est-elle simplement laissé aller ?',
      ],
      [
        'La feuille, l’homme, tout se transforme, échange, prend différentes formes.',
        'J’erre souvent entre la réalité et un monde que j’aime imaginer.',
        'Je veux m’enfuir de cette bataille, je veux respirer, pas une médaille.',
      ],
      [
        'Il y a toi, temps, qui engloutis tout ce qui passe :',
        'parfois je te vois comme un ami, parfois comme un rapace.',
        'Respiration. Expiration.',
      ],
      [
        'Je laisse couler les idées, je suis plus forte,',
        'je suis plus qu’une continuité du passé.',
        'Je veux prendre le temps par la main et ne pas se détruire.',
        'Je veux dresser demain, le rebâtir.',
      ],
    ],
  },
  {
    id: 'jaime-le-soleil',
    title: 'J’aime le soleil',
    subtitle: 'Un chemin de moi intérieur vers un moi extérieur',
    date: 'Décembre 2026',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    soundCloudUrl: 'https://soundcloud.com/user-778922505/jaime-le-soleil-bnc-final',
    rcfEpisodeId: '740036',
    excerpt:
      'Même derrière les nuages, il est là quelque part au fond de moi… Un chemin de moi intérieur qui me prépare vers un moi extérieur.',
    sourceNote: 'Chronique « Des mots sur des maux » (Radio RCF) — 3 décembre 2026',
    stanzas: [
      [
        'Je vais d’une saison à l’autre, je cherche le soleil.',
        'Je sais que ses rayons me repénétreront un jour ou l’autre.',
        'Il repointe son nez déjà de temps en temps,',
        'et même derrière les nuages, il est là quelque part au fond de moi.',
      ],
      [
        'J’aime, j’aime la chaleur.',
        'J’aime l’abondance de la pluie torrentielle qui tombe aujourd’hui',
        'et s’enterre sous terre là où le sol en a besoin.',
        'J’aime la nuance de gris dans les cieux et j’aime les couleurs des feuilles.',
      ],
      [
        'J’aime les regards des gens souriants, bienveillants.',
        'J’aime les gestes précis d’affection dont je suis la cible,',
        'et je vais là où les portes s’ouvrent, s’entrouvrent —',
        'et même parfois j’entre là où les portes étaient fermées.',
      ],
      [
        'Je m’aventure, j’avance d’un pas décidé.',
        'Je m’aime, j’ai décidé de croire en l’amour,',
        'et même s’il n’est pas parfait, j’y crois.',
        'Je crois aux aides que je n’ai pas toujours sous les yeux, mais qui sont là, de cœur à cœur.',
      ],
      [
        'Je crois en la coquille, image de mon être,',
        'de mes intentions qui se réalisent au fond du fond, dans le silence :',
        'un chemin de moi intérieur qui me prépare vers un moi extérieur.',
      ],
    ],
  },
  {
    id: 'imagine',
    title: 'Imagine',
    subtitle: 'La poésie sans un brin de lumière',
    date: 'Novembre 2026',
    theme: 'voix',
    themeLabel: 'Mots & Voix',
    soundCloudUrl: 'https://soundcloud.com/user-778922505/imagine-mireille',
    rcfEpisodeId: '724183',
    excerpt:
      'Imagine-nous, grains de sable dans l’univers. Imagine la poésie sans un brin de lumière. Imagine-toi.',
    sourceNote: 'Chronique « Des mots sur des maux » (Radio RCF) — 5 novembre 2026',
    stanzas: [
      [
        'Imagine une brise d’été.',
        'Souviens-toi du dernier baiser échangé.',
        'Imagine la douce caresse de l’écume sur l’océan.',
        'Imagine ces gestes déposés tendrement.',
      ],
      [
        'Imagine la bête à bon Dieu, si petite soit-elle.',
        'Imagine un ange sans ses ailes.',
        'Imagine le pouvoir des vœux.',
        'Imagine la porte qui ouvre les cieux.',
      ],
      [
        'Imagine le domino responsable de nombreuses chutes.',
        'Imagine aussi la guerre qui débute.',
        'Imagine la touche de la cerise sur le gâteau.',
        'Imagine le vase qui déborde à cause de la goutte d’eau.',
      ],
      [
        'Imagine-nous, grains de sable dans l’univers.',
        'Imagine la poésie sans un brin de lumière.',
        'Imagine-toi.',
      ],
      [
        'Imagine une brise d’été et souviens-toi du dernier baiser échangé.',
        'Imagine la douce caresse de l’écume sur l’océan,',
        'imagine ces gestes déposés tendrement.',
      ],
    ],
  },
  {
    id: 'j-aide-la-chance',
    title: 'J’aide la chance',
    subtitle: 'Allumer une bougie sur ses ténèbres',
    date: 'Octobre 2026',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    rcfEpisodeId: '724182',
    excerpt:
      'J’allume une bougie pour l’éclaircie de mes ténèbres… Je le raccommode avec un joli fil doré. Ça commence avec moi, avec lui, avec vous, ici, maintenant.',
    sourceNote: 'Chronique « Des mots sur des maux » (Radio RCF) — 22 octobre 2026',
    stanzas: [
      [
        'Ça commence. Ça commence avec toi. Ça commence avec moi.',
        'Tout petit moi, identité plurielle complexe et réel bordel,',
        'né il y a 36 ans ma foi.',
      ],
      [
        'J’allume la lumière sur mes ténèbres.',
        'J’allume une bougie, je souris.',
        'Je m’assieds, je marche sur un fil, je bats des cils.',
        'Ma boule dans le thorax doucement se dissout et je pense à vous.',
      ],
      [
        'Je pense à ce beau moment malgré mes humeurs qui déraillent,',
        'parfois se balancent, me racontent des histoires, je m’en balance.',
        'Voyager, ne pas partir, rester.',
        'Quelque chose de merveilleux peut encore arriver — et arrive.',
      ],
      [
        'Et je pense, je pense à lui.',
        'J’ai de la chance, j’aide la chance.',
        'J’allume une bougie pour l’éclaircie de mes ténèbres,',
        'ténèbres qui m’appartiennent, t’appartiennent.',
      ],
      [
        'Doucement on parle, la vie c’est ici maintenant,',
        'avec le cœur amour rouge passion.',
        'Parfois je lui ouvre une fenêtre, celui-là, chiffonné, a ses raisons de saigner ;',
        'je le raccommode avec un joli fil doré. Je ne peux que le cajoler et le remercier.',
      ],
      [
        'Ça commence avec moi, ça commence avec lui,',
        'ça commence avec vous,',
        'ici, dans cette vie, maintenant, aujourd’hui.',
      ],
    ],
  },
  {
    id: 'miracle',
    title: 'Miracle',
    subtitle: 'Je suis un miracle, tu es un miracle',
    date: 'Octobre 2026',
    theme: 'resilience',
    themeLabel: 'Résilience',
    rcfEpisodeId: '724181',
    excerpt:
      'Je suis un miracle, tu es un miracle. Viens, propageons l’espoir, mettons de la lumière dans les yeux ainsi que dans les cœurs. Soyons tendres.',
    sourceNote: 'Chronique « Des mots sur des maux » (Radio RCF) — 8 octobre 2026',
    stanzas: [
      [
        'Difficultés, obstacles à surmonter.',
        'Je trouve les ressources, la main d’un ange pour m’élever,',
        'ses ailes afin de me donner du zèle. Doser, oser son effort.',
      ],
      [
        'C’est la course, la vie secoue, déborde, agite — qui en profite ?',
        'Dose, médicament. Je vais bien entre autres grâce à mon traitement :',
        'la main de l’ange, des béquilles psychologiques.',
        'Si mon monde tourne enfin, c’est aussi grâce aux regards, paroles bienveillantes, paroles soignantes.',
      ],
      [
        'Qu’est-ce que j’ai envie de cracher ce mot idiot,',
        'de le remettre à sa place, c’est-à-dire nulle part :',
        'personne ne mérite d’être diminué et amoindri.',
        'À chacun ses forces, ses remèdes, à chacun ce qui l’aide.',
      ],
      [
        'Je suis un miracle, tu es un miracle.',
        'Viens, propageons l’espoir, mettons de la lumière dans les yeux ainsi que dans les cœurs.',
        'Il en faut si peu. J’ai le droit d’être et même plus que ça :',
        'je suis, tu es, je suis.',
      ],
      [
        'Rien qu’une relation sincère me remplit de plaisir, ça m’aide à bien mûrir.',
        'Je me bats souvent, je me débats parfois — chacun ses galères, s’aider, s’entraider.',
        'Être dans mes godasses ou sauter bruyamment dans une flaque comme une gosse,',
        'être responsable de mon jeu, de ma narration : j’ai le droit d’être heureuse.',
      ],
      [
        'Je me rappelle mon passé qui souvent me fait des clins d’œil ;',
        'puis je détends mon regard : bienveillance envers nos lacunes, nos tracas, nos attentions fêlées.',
        'Je suis un miracle, tu es un miracle. Soyons tendres.',
        'L’instant présent est à construire, sans attendre.',
      ],
    ],
  },
  {
    id: 'linstant-present',
    title: 'L’instant présent',
    subtitle: 'Vivant comme jamais, puissant et insignifiant',
    date: 'Septembre 2026',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    soundCloudUrl: 'https://soundcloud.com/user-778922505/instant-present',
    rcfEpisodeId: '715224',
    excerpt:
      'Sans faire de bruit, tu es arrivé… En cette seconde précise, vivant comme jamais, puissant et insignifiant. L’instant présent. Merci d’être là.',
    sourceNote: 'Chronique « Des mots sur des maux » (Radio RCF) — 24 septembre 2026',
    stanzas: [
      [
        'Je t’ai oublié quelque part.',
        'Sans faire de bruit, tu es arrivé.',
      ],
      [
        'J’ai oublié de te sentir.',
        'J’ai oublié de t’entendre.',
        'Je n’ai pas pensé te regarder.',
        'Je ne t’ai pas assez bien goûté.',
      ],
      [
        'Et toi, tu es là.',
        'En cette seconde précise, vivant comme jamais,',
        'puissant et insignifiant.',
        'L’instant présent. Merci d’être là. Merci d’être là.',
      ],
    ],
  },
  {
    id: 'langage-allie',
    title: 'Le langage comme allié',
    subtitle: 'Faire écho dans le brouillard',
    date: 'Septembre 2026',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    excerpt:
      'L’espace est un brouillard, j’ai le langage comme allié… j’avance jusqu’à percevoir le beau, l’unique dans ton regard fatigué.',
    sourceNote: 'Page « Mine de rien », 25 septembre 2026',
    stanzas: [
      [
        'Envie de partager, rien que des petits mots…',
        'Peut-être pour, ensemble, s’alléger… faire écho.',
        'Adaptation, se présenter, se préserver. Comment ?',
      ],
      [
        'Différentes facettes m’animent.',
        'Je cherche ce qui m’aligne.',
        'Ma mémoire me fait défaut, je perçois quelque part au fond de moi le temps défiler.',
        'Comme une mélodie qui berce ou renverse.',
      ],
      [
        'Je ne me souviens plus d’hier et de son soleil.',
        'Il y a encore des fleurs qui se montrent au ciel.',
        'Rien n’est jamais pareil.',
        'L’espace est un brouillard, j’ai le langage comme allié.',
        '… J’avance jusqu’à percevoir le beau, l’unique dans ton regard fatigué.',
      ],
    ],
  },
  {
    id: 'porte-secrete',
    title: 'Porte secrète',
    subtitle: 'Manifeste de slam & pair-aidance',
    date: 'Avril 2026',
    theme: 'resilience',
    themeLabel: 'Résilience',
    excerpt:
      'Semblable à un mouton, discrète, le slam m’ouvre une porte secrète. J’aime déclamer, devenir lion.',
    sourceNote: 'Lancement de « Mine de rien : J’existe » — Avril 2026',
    stanzas: [
      [
        'Le slam me dévoile',
        'Semblable à un mouton,',
        'discrète, il m’ouvre une porte secrète.',
      ],
      [
        'J’aime la sensibilité. La poésie, je la chéris.',
        'Elle est venue à moi. On s’est choisis.',
      ],
      [
        'J’aime déclamer, devenir lion.',
        'Sortir de ma cage par passion.',
        'Raconter mon combat : normalité et marginalité.',
      ],
      [
        'Je résiste, j’insiste, je vis avec un diagnostic.',
        'Paire aidante, j’aime à travers les mots qui m’entourent',
        'aider les humains dans leur parcours.',
      ],
    ],
  },
  {
    id: 'la-flamme',
    title: 'La flamme',
    subtitle: 'Éclairer la route dans le brouillard',
    date: 'Décembre 2025',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    videoUrl: 'https://www.facebook.com/reel/754258844353856',
    excerpt:
      'Un panneau, un signal : Allumez vos feux ! Pas pour incendier ma vie, juste pour éclairer mon chemin, l’air de rien.',
    sourceNote: 'Transcrit du reel « La flamme — Mine de rien », 1er décembre 2025',
    stanzas: [
      [
        'J’étais là, sur une grande, une immense, une vaste route.',
        'Interminable bitume, voie rapide, lasse d’errer,',
        'pas de sortie à l’horizon, pas de destination prévue,',
        'ni psy, ni famille, ni GPS : personne capable de m’indiquer une direction.',
      ],
      [
        'Tout est flou. Brouillard. Cafard. Sombre. J’ai la trouille.',
        'Je cherche un but, un objectif, une sortie, une entrée.',
        'J’aimerais trouver mon rayon de soleil, ma raison de vivre — ou même plusieurs.',
      ],
      [
        'Là : un panneau, un signal : « Allumez vos feux ! »',
        'Pas pour incendier ma vie, juste pour éclairer mon chemin, l’air de rien.',
        'J’allume, j’essaie. Je veux goûter à la chaleur, la flamme de mon cœur.',
      ],
      [
        'Allumer mon feu intérieur, chercher des brindilles, souffler, faire un vœu, guetter l’étincelle :',
        'le soleil, le sourire, l’amour, l’amitié, les liens, la légitimité, la passion.',
        'J’embrasse de toutes mes forces mes lumières, je traque les bonnes nouvelles.',
        'J’allume la flamme, ma flamme, dans mon impénétrable nuit.',
      ],
    ],
  },
  {
    id: 'nuit-vers-jour',
    title: 'De la nuit vers le jour',
    subtitle: 'La porte du cœur',
    date: 'Août 2025',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    excerpt:
      'Je réfléchis trop. Je fléchis une fois, puis à nouveau. Ma flèche cible le lendemain… avec ceux qui me tiennent la main.',
    sourceNote: 'Page « Mine de rien », 2 août 2025',
    stanzas: [
      [
        'Je réfléchis trop.',
        'Je fléchis une fois, puis à nouveau.',
        'Ma flèche cible le lendemain…',
      ],
      [
        'Avec ceux qui me tiennent la main.',
        'Pour aller de la nuit vers le jour,',
        'D’un cœur à cœur… Je cherche le bonheur.',
      ],
      [
        'Je vois, je perçois un chemin, un train. Une connexion.',
        'Je te parle de la chance de l’amitié,',
        'Des étoiles qui aiment t’animer.',
        'De la porte de ton cœur par laquelle tu me laisses entrer.',
      ],
    ],
  },
  {
    id: 'coquelicot-fragile',
    title: 'Fragile et forte comme la vie',
    subtitle: 'Ouvrir fragile',
    date: 'Mai 2025',
    theme: 'resilience',
    themeLabel: 'Résilience',
    excerpt:
      'Je suis forte comme ce Coquelicot, je m’en sors, chiffonné, mais j’existe. Fragile et forte comme la vie.',
    sourceNote: 'Page « Mine de rien », 26 mai 2025',
    stanzas: [
      [
        'Fragile, je suis',
        'Comme une boîte en carton prête à être déménagée.',
        'La vaisselle est emballée de papiers journaux pour ne pas être cassée.',
        'Je suis fragile comme le sourire soudain d’un passant qui s’envole.',
        'Je suis fragile comme cette motivation qui se consolide au fur et à mesure du temps.',
      ],
      [
        'Je suis la goutte dans l’océan.',
        'On est ensemble, on s’écoute, on est fort.',
        'Forte comme l’endurance, la persévérance.',
        'Je suis forte et sécure comme une maison.',
      ],
      [
        'Je suis comme Samson, j’ai de la force tant qu’on ne me coupe pas de moi-même.',
        'Je suis forte comme ce Coquelicot,',
        'Je m’en sors, chiffonné, mais j’existe.',
        'Je suis résiliente, fragile et forte comme la vie.',
      ],
    ],
  },
  {
    id: 'les-declics',
    title: 'Les déclics',
    subtitle: 'Des lettres qui se relient',
    date: 'Mai 2023',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    excerpt:
      'Les déclics sont ces petites perles qui arrosent, mettent du bonheur dans des parcelles d’esprit remplies de pensées de malheur.',
    sourceNote: 'Page « Mine de rien », 22 mai 2023',
    stanzas: [
      [
        'De mon univers jaillissent des lettres qui se relient.',
        'As-tu connu des déclics dans ta vie ?',
        'Les déclics sont ces petites perles qui arrosent, mettent du bonheur',
        'dans des parcelles d’esprit remplies de pensées de malheur.',
      ],
      [
        '« Tout ne doit pas être parfait pour que je me sente satisfait / satisfaite,',
        'cela dépend du regard qu’on dépose sur les objets, les faits. »',
        'Une phrase vient à moi, change ma réalité dans son entier…',
      ],
      [
        'La lumière qui réchauffe venant de l’extérieur crépite aussi dans mon cœur.',
        'La vie est un parcours rempli de perpétuelles adaptations à surmonter…',
        '… Et ça, c’est souvent une question d’émotions à digérer.',
      ],
    ],
  },
  {
    id: 'effet-papillon',
    title: 'Par effet papillon',
    subtitle: 'Éclairer l’intérieur des peurs',
    date: 'Février 2023',
    theme: 'resilience',
    themeLabel: 'Résilience',
    excerpt:
      'Là dans le très fond, dans le néant, dans mon cœur, maintenant, j’ose souffler et laisser la place à ma fragilité.',
    sourceNote: 'Page « Mine de rien », 7 février 2023',
    stanzas: [
      [
        'J’aimerais cesser ce tintamarre, cet agaçant bourdonnement…',
        'Cette envie de fuir n’importe comment.',
        'J’aimerais dans le silence, éclairer l’intérieur de mes peurs…',
      ],
      [
        'Là dans le très fond, dans le néant, dans mon cœur,',
        'maintenant, j’ose souffler et laisser la place à ma fragilité.',
      ],
      [
        'Par effet papillon, en un battement de cil,',
        'Que s’envole ce qui est difficile…',
        'Et que puisse régner la joie, l’amitié, l’envie, l’espoir,',
        'ressortir de cette fosse ce soir.',
      ],
    ],
  },
  {
    id: 'je-suis-vague',
    title: 'Je suis vague',
    subtitle: 'Remplacer le gris par du bleu',
    date: 'Avril 2022',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    excerpt:
      'J’essaie de remplacer mon gris par du bleu afin d’adoucir la vie… Ce matin, j’ai regardé par la fenêtre : il y avait du bleu dans le ciel.',
    sourceNote: 'Transcrit du reel « Je suis vague » — 28 avril 2022',
    stanzas: [
      [
        'Je sais, il fait encore froid, mais je te parle d’un vent venant d’un autre horizon.',
        'C’est un vent, une brise de printemps, tu vois ? Tu viens ? Tu veux ?',
        'Il y a du sable, des coquillages, des vallons, la dune sous le regard du goéland.',
      ],
      [
        'Sur son chemin, il a rencontré une vague que je suis :',
        'je suis mer, je suis vague, je suis vague remplie d’écume.',
        'Je suis vague d’espoir avec quelques interrogations grisantes.',
      ],
      [
        'J’essaie de remplacer mon gris par du bleu afin d’adoucir la vie. J’apprends.',
        'Ce matin je me suis levée, sortie de mon lit, sortie de mes rêves : j’ai été assez vague.',
        'J’ai regardé par la fenêtre : il y avait du bleu dans le ciel.',
      ],
    ],
  },
  {
    id: 'poesie-magique',
    title: 'La poésie, elle est magique',
    subtitle: 'Nuages de pensées & pluie de mots',
    date: 'Décembre 2021',
    theme: 'voix',
    themeLabel: 'Mots & Voix',
    excerpt:
      'J’aime cueillir, accueillir, faire naître grâce aux nuages de pensées, de la pluie qui, mot à mot, forme des images, des sensations, des voyages…',
    sourceNote: 'Page « Mine de rien », 20 décembre 2021',
    stanzas: [
      [
        'On m’a dit que j’avais là un bel outil.',
        'Alors je creuse ma tête avec mon stylo.',
        'J’aime cueillir, accueillir,',
        'faire naître grâce aux nuages de pensées,',
        'de la pluie qui, mot à mot, forme des images, des sensations, des voyages…',
      ],
      [
        'La poésie, elle est magique,',
        'elle fabrique avec du fragile',
        'du doux qui touche et caresse le cœur des gens.',
      ],
    ],
  },
  {
    id: 'kaleidoscope',
    title: 'Le kaléidoscope qu’est la vie',
    subtitle: 'Ombres de lumière',
    date: 'Décembre 2021',
    theme: 'voix',
    themeLabel: 'Mots & Voix',
    excerpt:
      'Ce sont des ombres de lumière, ou des lumières sombres… Mes pensées divaguent souvent, font d’énormes vagues et m’emportent.',
    sourceNote: 'Page « Mine de rien », 13 décembre 2021',
    stanzas: [
      [
        'Parfois j’me dis : À quoi bon partager mon point de vue sur le kaléidoscope qu’est la vie ?',
        'Puis je souris et tout de même j’écris :',
      ],
      [
        'Ce sont des ombres de lumière, ou des lumières sombres,',
        'des pensées concrétisées ou juste là quelque part, belles ou remplies de honte…',
      ],
      [
        'Faut-il se contenter de qui on est ou toujours se dépasser soi-même ? Être mieux ?',
        'Mes pensées divaguent souvent, font d’énormes vagues et m’emportent dans un océan de pensées,',
        'en attendant, je les laisse passer. Peut-être que j’ai bien failli t’éclabousser ?',
      ],
    ],
  },
  {
    id: 'jexiste-slam',
    title: 'J’existe, je me risque',
    subtitle: 'Le coloriage de la vie',
    date: 'Août 2020',
    theme: 'resilience',
    themeLabel: 'Résilience',
    soundCloudUrl: 'https://soundcloud.com/user-778922505/jexiste-mireille',
    rcfEpisodeId: '715223',
    excerpt:
      'J’ai dépassé sur le coloriage de la vie. Entre audace et maîtrise, c’est un peu la crise. Exister, c’est risquer de tout déchirer.',
    sourceNote: 'Transcrit de l’enregistrement SoundCloud « J’existe » (2020)',
    stanzas: [
      [
        'J’existe. Je me risque.',
        'J’ai dépassé sur le coloriage de la vie.',
        'J’ai même fait un gros gribouillis, juste comme ça, parce que j’en avais envie.',
      ],
      [
        'Parfois je m’active tel un cheval : je saute les obstacles un par un, je cavale.',
        'Je me sens pousser des ailes, c’est génial.',
        'Puis d’un coup, je freine. Je bride l’animal.',
      ],
      [
        'S’il suffisait de respirer, et parfois de s’entraider, de s’écouter…',
        'Pour ça il faut s’ouvrir, comme une fleur.',
      ],
      [
        'Entre audace et maîtrise, c’est un peu la crise.',
        'Bizarre, trop, pas assez : la vie, c’est un peu se chercher.',
        'Exister, c’est risquer de tout déchirer.',
      ],
    ],
  },
  {
    id: 'les-mots-slam',
    title: 'Les Mots',
    subtitle: 'Un ange qui danse entre les situations',
    date: 'Août 2020',
    theme: 'voix',
    themeLabel: 'Mots & Voix',
    soundCloudUrl: 'https://soundcloud.com/user-778922505/les-mots-mireille-bnc1',
    excerpt:
      'En déclamant ces lignes tu t’alignes, tu te courbes, tu rages, tu laisses tout sortir de sa cage… C’est un ange qui danse : les mots.',
    sourceNote: 'Transcrit de l’enregistrement SoundCloud « Les Mots » (2020)',
    stanzas: [
      [
        'Les mots pour ne rien dire et ceux qui en disent long.',
        'Il y a ceux qui ricochent, me touchent dans les tripes, le cœur.',
        'Ce sont des images, des formes, des envies, des couleurs, des odeurs, des questions.',
      ],
      [
        'Tu les sors ces mots, tu les as sortis : tu oses.',
        'Tu t’étonnes toi-même, tu t’exprimes, en déclamant ces lignes tu t’alignes.',
        'Tu te courbes, tu rages, tu laisses tout sortir de sa cage.',
      ],
      [
        'Mais avant… avant tu te calmes. Pendant un instant tu reposes ton âme.',
        'Avant et après chaque chose, il y a le blanc :',
        'juste un espace qui prend la place qu’il faut.',
        'C’est un ange qui danse entre les situations : les mots.',
      ],
    ],
  },
  {
    id: 'les-yeux',
    title: 'Les yeux',
    subtitle: 'Qui suis-je ?',
    date: 'Juillet 2019',
    theme: 'resilience',
    themeLabel: 'Résilience',
    excerpt:
      'Habituée à me taire, ne pas me donner confiance je m’oublie… Je suis la troupe de moutons, je suis parole troublée… Et vous, qui êtes-vous ?',
    sourceNote: 'Page « Mine de rien », 5 juillet 2019',
    stanzas: [
      [
        'Habituée à me taire, ne pas me donner confiance je m’oublie.',
        'Verts, bleus, jaunes… Grands, petits, bridés.',
        'J’ai tes yeux, j’ai ses yeux, j’ai vos yeux !',
      ],
      [
        'Je ne vois qu’à travers toi, je ne juge qu’à travers ton avis — de travers.',
        'Je suis la foule folle, je me fonds dans la masse.',
        'Je suis la troupe de moutons, le fond de la source est oublié.',
      ],
      [
        'Je suis parole troublée.',
        'Vous mes repères, mes codes, appuis, canne…',
        'Je… Qui suis-je ? Où je me situe ? Et vous, qui êtes-vous ?',
      ],
    ],
  },
  {
    id: 'entre-deux-portes',
    title: 'Entre deux portes',
    subtitle: 'Sur scène (poésie parlée)',
    date: 'Scène · 2019',
    theme: 'resilience',
    themeLabel: 'Résilience',
    excerpt:
      'La porte n’est ni ouverte, ni fermée : elle laisse simplement passer la liberté.',
    sourceNote: 'Transcrit d’une vidéo de scène (2019)',
    stanzas: [
      [
        'La porte n’est ni ouverte, ni fermée :',
        'elle laisse simplement passer la liberté.',
        'C’est comme ça que je me sens ici, maintenant :',
        'entre tout, au milieu de tout, à la place du choix, du non-choix.',
      ],
      [
        'Il y a de la lumière, l’intensité de l’électricité entre ces deux pièces.',
        'La partie éclairée m’aide à rester éveillée ;',
        'l’autre partie simplifie la vie, efface tout superflu.',
      ],
      [
        'Je m’exprime : les projecteurs au bout de la salle dévoilent ma complexité,',
        'la forme de tout ce qui paraît si compliqué.',
        'Laisser entrer la liberté. Je suis ici, entre deux portes.',
      ],
    ],
  },
  {
    id: 'une-danse-figee',
    title: 'Une danse figée',
    subtitle: 'Écrire, chuchoter, crier tout bas',
    date: '2019',
    theme: 'voix',
    themeLabel: 'Mots & Voix',
    excerpt:
      'Ma main qui tient mon stylo joint la feuille, comme un oiseau qui s’élance de tout cœur dans le ciel.',
    sourceNote: 'Transcrit du reel « Une danse figée » (2019)',
    stanzas: [
      [
        'Ma main qui tient mon stylo joint la feuille,',
        'comme un oiseau qui s’élance de tout cœur dans le ciel.',
        'Je regarde d’en haut mes idées qui se tracent sur le papier.',
        'Je plane. Je vole.',
      ],
      [
        'Je laisse des traces, fais des courbes, des points, des lignes :',
        'écrire, chuchoter, crier tout bas.',
        'En fait à la hauteur de la table, tout doucement, silencieusement :',
        'une danse figée.',
      ],
    ],
  },
  {
    id: 'petit-bonhomme',
    title: 'Petit Bonhomme',
    subtitle: 'La petite voix de la norme',
    date: 'Novembre 2018',
    theme: 'voix',
    themeLabel: 'Mots & Voix',
    soundCloudUrl: 'https://soundcloud.com/user-778922505/petit-bonhomme',
    excerpt:
      'Mon petit bonhomme, il pense… « Je pense qu’il faut au moins paraître normal. Au moins être dans la norme. »',
    sourceNote: 'Transcrit de l’enregistrement SoundCloud « Petit Bonhomme » (2018)',
    stanzas: [
      [
        'Savez-vous que je vous vois et vous entends, même quand vous ne parlez pas ?',
        'Je vous connais, petit bonhomme. Vous êtes là, ici, maintenant.',
      ],
      [
        'Il y a quelqu’un que je perçois à l’intérieur de moi.',
        'Ce personnage me regarde, m’entend, et me dit :',
        '« Méfie-toi. Tu devrais parler moins fort. »',
      ],
      [
        'Mon petit bonhomme, il pense… et je sais ce qu’il pense :',
        '« Je pense qu’il faut au moins paraître normal. Au moins être dans la norme. »',
        'Et quand quelqu’un m’interpelle, il me rappelle un des petits bonhommes,',
        'qui a lui-même un petit bonhomme dans la tête. Il paraît que c’est normal.',
      ],
    ],
  },
  {
    id: 'tel-un-volcan',
    title: 'Tel un volcan',
    subtitle: 'Il y a l’être et le paraître…',
    date: 'Archives poétiques',
    theme: 'resilience',
    themeLabel: 'Résilience',
    soundCloudUrl: 'https://soundcloud.com/user-778922505/la-timide',
    excerpt:
      'Tu vois, ce que tu appelles la timidité, c’est un combat entre l’expression et la pression, entre l’être et le paraître.',
    sourceNote: 'Archives poétiques — Mine de rien',
    stanzas: [
      [
        'Qu’est-ce qui la tracasse ? Qu’est-ce qu’elle cache ?',
        'Un peu de gentillesse ça passe… trop ça lasse !',
        'Petite, j’étais normale. Je suis née comme ça.',
        'J’étais pathologiquement normale.',
      ],
      [
        'Je me suis soignée, vite rattrapée…',
        'Le volcan de folie a explosé aux yeux de tous.',
        'Depuis mon corps s’entortille, mais ma tête donne raison à mon corps qui n’est pas toujours sage…',
        'Il voudrait s’exprimer, s’affirmer ! Sortir de sa cage !',
      ],
      [
        'Trop d’expression ça passe… Trop de pression ça casse…',
        'Tu vois, ce que tu appelles la timidité,',
        'c’est un combat entre l’expression et la pression, entre l’être et le paraître.',
        'Volcan, tu exploses à nouveau, je sens ta pression, tu me bouleverses…',
        'Tu vomis mon paraître sous le regard critique des gens qui m’appellent « la timide ».',
      ],
    ],
  },
  {
    id: 'trop-cest-trop',
    title: 'Trop c’est trop !',
    subtitle: 'Celui qui n’a jamais été perdu…',
    date: 'Archives poétiques',
    theme: 'brume',
    themeLabel: 'Brume & Lumière',
    excerpt:
      'Celui qui n’a jamais été perdu a-t-il un jour trouvé, s’est-il un jour retrouvé ?',
    sourceNote: 'Archives poétiques — Mine de rien',
    stanzas: [
      [
        'Y’a trop à digérer ! Trop à porter !',
        'Comme une envie d’évacuer, de pleurer… de laisser tout déborder.',
        'J’ai trop, trop de libertés… et ça m’enferme dans de multiples possibilités.',
      ],
      [
        'Je lance la bouteille dans l’océan… je me sens me noyer !',
        'Je suis ni noyée, ni sortie de l’eau…',
        'J’avance d’un air abattu, je trébuche, me sens punie comme un enfant pas sage…',
      ],
      [
        'Celui qui n’a jamais été perdu',
        'A-t-il un jour trouvé,',
        'S’est-il un jour retrouvé ?',
      ],
    ],
  },
  {
    id: 'petites-fulgurances',
    title: 'Petites fulgurances',
    subtitle: 'Rêve · Pas sage · Cliché · La pomme · De cœur à cœur',
    date: 'Archives poétiques',
    theme: 'voix',
    themeLabel: 'Mots & Voix',
    excerpt:
      'Si t’es comme moi, comme une pomme, la vie, les vers t’ont bouffée : ça prouve que t’as du goût.',
    sourceNote: 'Carnets manuscrits & expressions libres — Mine de rien',
    stanzas: [
      [
        'La pomme — Si t’es comme moi, comme une pomme,',
        'la vie, les vers t’ont bouffée : ça prouve que t’as du goût.',
      ],
      [
        'De cœur à cœur — Je crois aux aides que je n’ai pas toujours sous les yeux,',
        'mais qui sont là, de cœur à cœur.',
      ],
      [
        'Rêve — S’envoler, juste assez pour rêver de la réalité.',
      ],
      [
        'Pas sage ! — Passage accessible qui mène vers une route imprévisible.',
        'Te laisseras-tu tenter par un moment de légèreté ?',
      ],
      [
        'Cliché — S’il te plaît, ne m’enferme pas dans le noir de ton cerveau.',
      ],
      [
        'Cache-cache — Je me cache et m’étonne de ne plus me retrouver.',
      ],
      [
        'Oublis — Oublier de plus en plus… et ne retenir que ça !',
      ],
    ],
  },
];

// Catalogue complet des 19 titres SoundCloud avec transcriptions aérées (vers & strophes)
export const SOUNDCLOUD_TRACKS: SoundCloudTrack[] = [
  {
    title: 'Imagine',
    duration: '1:40',
    year: '2021',
    url: 'https://soundcloud.com/user-778922505/imagine-mireille',
    transcript:
      'Imagine une brise d’été,\nsouviens-toi du dernier baiser échangé.\nImagine la douce caresse de l’écume sur l’océan,\nces gestes déposés tendrement…\n\nImagine la bête à bon Dieu,\nun ange sans ses ailes,\nle pouvoir des vœux,\nla porte qui ouvre les cieux…\n\nImagine-nous, grains de sable dans l’univers.\nImagine la poésie sans un brin de lumière.',
  },
  {
    title: 'J’existe',
    duration: '1:44',
    year: '2020',
    url: 'https://soundcloud.com/user-778922505/jexiste-mireille',
    transcript:
      'J’existe. Je me risque.\nJ’ai dépassé sur le coloriage de la vie.\nJ’ai même fait un gros gribouillis,\njuste comme ça, parce que j’en avais envie…\n\nParfois je m’active tel un cheval :\nje saute les obstacles un par un, je cavale.\nPuis d’un coup, je freine.\nJe bride l’animal…\n\nS’il suffisait de respirer, de s’entraider, de s’écouter :\npour ça il faut s’ouvrir, comme une fleur.\nEntre audace et maîtrise, c’est un peu la crise.\nLa vie, c’est un peu se chercher.\nExister, c’est risquer de tout déchirer.',
  },
  {
    title: 'Les Mots',
    duration: '1:34',
    year: '2020',
    url: 'https://soundcloud.com/user-778922505/les-mots-mireille-bnc1',
    transcript:
      'Les mots pour ne rien dire\net ceux qui en disent long…\nIl y a ceux qui ricochent, me touchent dans les tripes, le cœur :\ndes images, des formes, des envies, des couleurs…\n\nEn déclamant ces lignes tu t’alignes, tu te courbes, tu rages,\ntu laisses tout sortir de sa cage.\n\nAvant et après chaque chose, il y a le blanc :\nun espace qui prend la place qu’il faut.\nC’est un ange qui danse entre les situations :\nles mots.',
  },
  {
    title: 'Confinement (Slam)',
    duration: '2:32',
    year: '2020',
    url: 'https://soundcloud.com/user-778922505/confinementslam-mireille',
    transcript:
      'Le train-train quotidien suit son chemin…\nTout est à l’arrêt.\nLes repères se déplacent comme de petits esquifs sur l’océan de la vie :\nfaudra trouver d’autres bateaux et les accrocher à d’autres ancres…\n\nJe cherche un équilibre dans mon chaos intérieur, extérieur…\nJ’observe un instant au-delà des événements, de mon environnement.\nJe respire. Il y a pire.',
  },
  {
    title: 'Demain',
    duration: '1:28',
    year: '2020',
    url: 'https://soundcloud.com/user-778922505/mireille-demain',
    transcript:
      'L’obscurité est entrée en ce début de soirée.\nLe vent souffle sur une feuille morte…\nLa feuille, l’homme, tout se transforme.\n\nJe veux m’enfuir de cette bataille,\nje veux respirer, pas une médaille…\n\nRespiration, expiration.\nJe suis plus forte, je suis plus qu’un prolongement du passé.\nAller vers la sagesse en gardant un air enfantin,\nqu’on puisse dresser demain, le rebâtir.',
  },
  {
    title: 'Instant Présent',
    duration: '0:44',
    year: '2020',
    url: 'https://soundcloud.com/user-778922505/instant-present',
    transcript:
      'Je t’ai oublié quelque part.\nSans faire de bruit, tu es arrivé.\n\nJ’ai oublié de te sentir, de t’entendre,\nde te cueillir entièrement.\n\nEt toi, tu es là, en cette seconde précise,\nvivant comme jamais, puissant et insignifiant.\nInstant présent : merci d’être là.',
  },
  {
    title: 'Petit Bonhomme',
    duration: '1:16',
    year: '2018',
    url: 'https://soundcloud.com/user-778922505/petit-bonhomme',
    transcript:
      'Savez-vous que je vous vois et vous entends,\nmême quand vous ne parlez pas ?\nIl y a quelqu’un que je perçois à l’intérieur de moi…\nIl me dit : « Méfie-toi, tu devrais parler moins fort. »\n\nMon petit bonhomme pense qu’il faut au moins paraître normal,\nau moins être dans la norme.\n\nEt quand quelqu’un m’interpelle, il me rappelle un des petits bonhommes,\nqui a lui-même un petit bonhomme dans la tête.\nIl paraît que c’est normal.',
  },
  {
    title: 'C’est La Vie',
    duration: '1:50',
    year: '2018',
    url: 'https://soundcloud.com/user-778922505/cest-la-vie-mireille',
    transcript:
      'Tout peut basculer : il suffit de permettre à sa vision de changer.\nLaisser les saisons s’enchaîner…\n\nMoi, multiple, changeante, unique et persévérante,\nj’appelle l’ascenseur qui monte parfois jusqu’au ciel\net reste parfois bloqué… Mes humeurs jouent au yo-yo.\n\nAu fond du fond, d’un bout à l’autre de l’accordéon,\nil y a la musique, loin d’être classique :\nmoi qui marche sur le fil des lignes de la partition.\nCette mélodie, elle s’appelle la vie.',
  },
  {
    title: 'Rugissement',
    duration: '1:03',
    year: '2018',
    url: 'https://soundcloud.com/user-778922505/rugissement-mireille',
    transcript:
      'Tu es l’enfant qui persiste alors que l’adulte existe…\nJe cherche une consolation, tel le rugissement d’un lion.\n\nToi mon démon qui me suit…\nRien ne sert de m’exorciser, ni d’ignorer la réalité.\n\nJe me serre fort dans mon cœur :\nje veux croire au bonheur.',
  },
  {
    title: 'Lavoir : La vie d’un pantalon',
    duration: '2:08',
    year: '2018',
    url: 'https://soundcloud.com/user-778922505/lavoir',
    transcript:
      'Au lavoir, il y a des machines à laver…\nMoi j’suis comme le jeans, à force j’suis délavée.\nJe suis mélangée, remuée, programmée à tourner…\n\nÀ travers la vitre, tel un pantalon ballotté,\nje peux apercevoir au loin une bulle transparente aux reflets arc-en-ciel,\nlégère comme l’air : est-ce ça la liberté ?\n\nMais je suis là…\net c’est tout un programme.',
  },
  {
    title: '22 juin (Enregistrement 5)',
    duration: '1:49',
    year: '2018',
    url: 'https://soundcloud.com/user-778922505/enregistrement-5',
    transcript:
      '22 juin 2018 — Comme une petite fille, voici un poème que j’ai écrit…\n\nUn jour deux parents, un autre deux enfants :\nd’abord Timothée, puis moi, on ne s’est pas laissés enfermer,\non a fait le pas d’oser sans même savoir marcher, on est nés…\n\nÀ nos 28 ans, santé !\nSimplement le début de l’été :\ndans cette vie, on est entrés.',
  },
  {
    title: 'Robot',
    duration: '1:02',
    year: '2018',
    url: 'https://soundcloud.com/user-778922505/mireille-robot',
    transcript:
      'Brique par brique, j’assemble, machinalement,\nce qu’il y a de ressemblant…\nMoi, le robot sans cœur, je regarde avec mépris les gens remplis de folie…\n\nSi on devait mettre tous les déments enfermés en isolement,\nqui serait là pour fermer les portes et les protéger ?\n\nUne seule case en moins et ça dérange tout le fonctionnement.\nUne brique s’effrite, puis le ciment, et tout s’écroule.',
  },
  {
    title: 'J’te parle',
    duration: '2:58',
    year: '2018',
    url: 'https://soundcloud.com/user-778922505/jte-parles',
    transcript:
      'Je te parle de la composition de ma tête :\ndes idées qui voyagent sur un nuage,\nparfois gris, parfois rose, parfois noir…\n\nMa bouillabaisse de tête mixe mes idées,\nelle bouillonne, s’évapore,\nse pose sur le papier pour ne pas être oubliée…\n\nTimide, extravertie ?\nAu fond de mon lit, sur la scène ?\nDonnez-moi le silence !',
  },
  {
    title: 'Clichés',
    duration: '1:55',
    year: '2017',
    url: 'https://soundcloud.com/user-778922505/cliches',
    transcript:
      'On m’a rangée, placée, mais je tremble et fais tomber les choses autour de moi :\nma vie est celle d’une désétiquetée…\n\nTu es diagnostiqué fragile ?\nJe n’accepte pas ce que tu t’imagines que je suis.\nJe ne suis pas limitée à cette image que tu enfermes dans le noir.\n\nN’empêche que les clichés que tu te fais restent figés,\npendant que moi, j’avance :\nje suis en continuel mouvement.',
  },
  {
    title: 'Tu Vas Où',
    duration: '2:30',
    year: '2017',
    url: 'https://soundcloud.com/user-778922505/mireille-tu-vas-ou',
    transcript:
      'Eh, tu vas où ?\nJe me casse, dans un sens opposé.\nJe perds le nord, je suis à l’ouest,\nje vais là où il y a un peu de tendresse…\n\nTrois pas en avant, trente en arrière…\nAvec mon air, mon air de rien…\n\nRomantique, moi, je voyage dans mes pensées,\nremplie d’images, d’émotions et d’impulsions.',
  },
  {
    title: 'J’aime',
    duration: '1:28',
    year: '2017',
    url: 'https://soundcloud.com/user-778922505/jaime-le-soleil-bnc-final',
    transcript:
      'Je vais, d’une saison à l’autre, je cherche le soleil…\nMême derrière les nuages, il est là quelque part au fond de moi.\n\nJ’aime la chaleur, la pluie torrentielle,\nla nuance de gris dans les cieux,\nles regards des gens souriants, bienveillants…\n\nJ’ai décidé de croire en l’amour, et même s’il n’est pas parfait, j’y crois.\nUn chemin de moi intérieur qui me prépare vers un moi extérieur.',
  },
  {
    title: 'Quoi de prévu ce soir',
    duration: '2:32',
    year: '2017',
    url: 'https://soundcloud.com/user-778922505/quoi-de-prevu-ce-soir',
    transcript:
      'Quoi de prévu ce soir ?\nSeule avec moi-même, même accompagnée, dans ma propre tête…\n\nLibérer : c’est bien trouvé, un combat d’une vie.\nExplorer, exploser ses chaînes, trouver les clés,\ndélivrer les fardeaux et dormir en paix…\n\nLaisser passer les nuages,\ntant qu’il n’y a pas de pluie ou d’orage.',
  },
  {
    title: 'La Timide',
    duration: '2:22',
    year: '2017',
    url: 'https://soundcloud.com/user-778922505/la-timide',
    transcript:
      'Qu’est-ce qui la tracasse ? Qu’est-ce qu’elle cache ?\nUn peu de gentillesse ça passe, trop ça lasse…\n\nPetite, j’étais pathologiquement normale.\nLe volcan de folie a explosé aux yeux de tous…\n\nCe que tu appelles la timidité,\nc’est un combat entre l’expression et la pression, entre l’être et le paraître.\nTrop d’expression ça passe, trop de pression ça casse.',
  },
];

export const RCF_EPISODES: RcfEpisode[] = [
  {
    id: '740038',
    title: 'L’obscurité est rentré',
    date: '17 déc. 2026',
    duration: '1:57',
    introSec: 14,
    outroSec: 12,
    url: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux?episode=740038',
    embedUrl: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux/embed?episodeId=740038',
    transcript:
      'L’obscurité est entrée en ce début de soirée.\nLe vent souffle sur une feuille morte.\nElle tombe, s’envole, le tout l’emporte.\nA-t-elle un moment résisté ou s’est-elle simplement laissé aller ?\n\nLa feuille, l’homme, tout se transforme, échange, prend différentes formes.\nJ’erre souvent entre la réalité et un monde que j’aime imaginer.\nJe veux m’enfuir de cette bataille, je veux respirer, pas une médaille.\n\nIl y a toi, temps, qui engloutis tout ce qui passe :\nparfois je te vois comme un ami, parfois comme un rapace.\nRespiration. Expiration.\n\nJe laisse couler les idées, je suis plus forte,\nje suis plus qu’une continuité du passé.\nJe veux prendre le temps par la main et ne pas se détruire.\nJe veux dresser demain, le rebâtir.',
  },
  {
    id: '740036',
    title: 'J’aime le soleil',
    date: '3 déc. 2026',
    duration: '1:38',
    introSec: 14,
    outroSec: 10,
    url: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux?episode=740036',
    embedUrl: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux/embed?episodeId=740036',
    transcript:
      'Je vais d’une saison à l’autre, je cherche le soleil.\nJe sais que ses rayons me repénétreront un jour ou l’autre.\nIl repointe son nez déjà de temps en temps,\net même derrière les nuages, il est là quelque part au fond de moi.\n\nJ’aime, j’aime la chaleur.\nJ’aime l’abondance de la pluie torrentielle qui tombe aujourd’hui\net s’enterre sous terre là où le sol en a besoin.\nJ’aime la nuance de gris dans les cieux et j’aime les couleurs des feuilles.\n\nJ’aime les regards des gens souriants, bienveillants.\nJ’aime les gestes précis d’affection dont je suis la cible,\net je vais là où les portes s’ouvrent, s’entrouvrent —\net même parfois j’entre là où les portes étaient fermées.\n\nJe m’aventure, j’avance d’un pas décidé.\nJe m’aime, j’ai décidé de croire en l’amour, et même s’il n’est pas parfait, j’y crois.\nJe crois aux aides que je n’ai pas toujours sous les yeux, mais qui sont là, de cœur à cœur.\n\nJe crois en la coquille, image de mon être,\nde mes intentions qui se réalisent au fond du fond, dans le silence :\nun chemin de moi intérieur qui me prépare vers un moi extérieur.',
  },
  {
    id: '724184',
    title: 'J’aime le soleil',
    date: '19 nov. 2026',
    duration: '1:38',
    introSec: 14,
    outroSec: 10,
    url: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux?episode=724184',
    embedUrl: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux/embed?episodeId=724184',
    transcript:
      'Je vais d’une saison à l’autre, je cherche le soleil.\nJe sais que ses rayons me repénétreront un jour ou l’autre.\nIl repointe son nez déjà de temps en temps,\net même derrière les nuages, il est là quelque part au fond de moi.\n\nJ’aime, j’aime la chaleur.\nJ’aime l’abondance de la pluie torrentielle qui tombe aujourd’hui\net s’enterre sous terre là où le sol en a besoin.\nJ’aime la nuance de gris dans les cieux et j’aime les couleurs des feuilles.\n\nJ’aime les regards des gens souriants, bienveillants.\nJ’aime les gestes précis d’affection dont je suis la cible,\net je vais là où les portes s’ouvrent, s’entrouvrent —\net même parfois j’entre là où les portes étaient fermées.\n\nJe m’aventure, j’avance d’un pas décidé.\nJe m’aime, j’ai décidé de croire en l’amour, et même s’il n’est pas parfait, j’y crois.\nJe crois aux aides que je n’ai pas toujours sous les yeux, mais qui sont là, de cœur à cœur.\n\nJe crois en la coquille, image de mon être,\nde mes intentions qui se réalisent au fond du fond, dans le silence :\nun chemin de moi intérieur qui me prépare vers un moi extérieur.',
  },
  {
    id: '724183',
    title: 'Imagine',
    date: '5 nov. 2026',
    duration: '1:28',
    introSec: 14,
    outroSec: 8,
    url: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux?episode=724183',
    embedUrl: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux/embed?episodeId=724183',
    transcript:
      'Imagine une brise d’été.\nSouviens-toi du dernier baiser échangé.\nImagine la douce caresse de l’écume sur l’océan.\nImagine ces gestes déposés tendrement.\n\nImagine la bête à bon Dieu, si petite soit-elle.\nImagine un ange sans ses ailes.\nImagine le pouvoir des vœux.\nImagine la porte qui ouvre les cieux.\n\nImagine le domino responsable de nombreuses chutes.\nImagine aussi la guerre qui débute.\nImagine la touche de la cerise sur le gâteau.\nImagine le vase qui déborde à cause de la goutte d’eau.\n\nImagine-nous, grains de sable dans l’univers.\nImagine la poésie sans un brin de lumière.\nImagine-toi.\n\nImagine une brise d’été et souviens-toi du dernier baiser échangé.\nImagine la douce caresse de l’écume sur l’océan,\nimagine ces gestes déposés tendrement.',
  },
  {
    id: '724182',
    title: 'J’aide la chance',
    date: '22 oct. 2026',
    duration: '2:17',
    introSec: 14,
    outroSec: 12,
    url: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux?episode=724182',
    embedUrl: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux/embed?episodeId=724182',
    transcript:
      'Ça commence. Ça commence avec toi. Ça commence avec moi.\nTout petit moi, identité plurielle complexe et réel bordel,\nné il y a 36 ans ma foi.\n\nJ’allume la lumière sur mes ténèbres.\nJ’allume une bougie, je souris.\nJe m’assieds, je marche sur un fil, je bats des cils.\nMa boule dans le thorax doucement se dissout et je pense à vous.\n\nJe pense à ce beau moment malgré mes humeurs qui déraillent,\nparfois se balancent, me racontent des histoires, je m’en balance.\nVoyager, ne pas partir, rester.\nQuelque chose de merveilleux peut encore arriver — et arrive.\n\nEt je pense, je pense à lui.\nJ’ai de la chance, j’aide la chance.\nJ’allume une bougie pour l’éclaircie de mes ténèbres,\nténèbres qui m’appartiennent, t’appartiennent.\n\nDoucement on parle, la vie c’est ici maintenant,\navec le cœur amour rouge passion.\nParfois je lui ouvre une fenêtre, celui-là, chiffonné, a ses raisons de saigner ;\nje le raccommode avec un joli fil doré. Je ne peux que le cajoler et le remercier.\n\nÇa commence avec moi, ça commence avec lui, ça commence avec vous,\nici, dans cette vie, maintenant, aujourd’hui.',
  },
  {
    id: '724181',
    title: 'Miracle',
    date: '8 oct. 2026',
    duration: '3:20',
    introSec: 14,
    outroSec: 14,
    url: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux?episode=724181',
    embedUrl: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux/embed?episodeId=724181',
    transcript:
      'Difficultés, obstacles à surmonter.\nJe trouve les ressources, la main d’un ange pour m’élever,\nses ailes afin de me donner du zèle. Doser, oser son effort.\n\nC’est la course, la vie secoue, déborde, agite — qui en profite ?\nDose, médicament. Je vais bien entre autres grâce à mon traitement :\nla main de l’ange, des béquilles psychologiques.\nSi je vais bien, si mon monde tourne enfin, c’est aussi grâce aux regards, paroles bienveillantes, paroles soignantes.\n\nQu’est-ce que j’ai envie de cracher ce mot idiot,\nde le remettre à sa place, c’est-à-dire nulle part :\npersonne ne mérite d’être diminué et amoindri.\nQuand je suis sévère envers moi-même, je m’en rappelle.\nÀ chacun ses forces, ses remèdes, à chacun ce qui l’aide.\n\nJe suis un miracle, tu es un miracle.\nViens, propageons l’espoir, mettons de la lumière dans les yeux ainsi que dans les cœurs.\nIl en faut si peu. J’ai le droit d’être et même plus que ça :\nje suis, tu es, je suis.\n\nC’est déjà un combat : sortir, rentrer en soi, calmer l’agitation,\nla perfection, l’impression, l’apparence, la croyance ;\nne pas être le mouvement dispersé, maladif, agité.\nRien qu’une relation sincère me remplit de plaisir, ça m’aide à bien mûrir.\n\nJe me bats souvent, je me débats parfois — chacun ses galères, s’aider, s’entraider.\nÊtre dans mes godasses ou sauter bruyamment dans une flaque comme une gosse,\nêtre responsable de mon jeu, de ma narration : j’ai le droit d’être heureuse.\n\nJe me perds souvent, je le sais maintenant, mon esprit en est conscient.\nIl panique ; retrouver son chemin c’est important.\nÉmotions dérangées, anxiété — quand je me retrouve ancrée, davantage posée.\n\nJe me rappelle mon passé qui souvent me fait des clins d’œil ;\nparfois j’aimerais m’en débarrasser, le traiter d’idiot, puis je détends mon regard :\nbienveillance envers nos lacunes, nos tracas, nos attentions fêlées.\n\nDifficultés, obstacles à surmonter : on trouve les ressources,\nla main d’un ange pour nous élever, ses ailes afin de nous donner du zèle.\nJe suis un miracle, tu es un miracle. Soyons tendres.\nL’instant présent est à construire, sans attendre.',
  },
  {
    id: '715224',
    title: 'L’instant présent',
    date: '24 sept. 2026',
    duration: '1:12',
    introSec: 18,
    outroSec: 12,
    url: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux?episode=715224',
    embedUrl: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux/embed?episodeId=715224',
    transcript:
      'Je t’ai oublié quelque part.\nSans faire de bruit, tu es arrivé.\n\nJ’ai oublié de te sentir.\nJ’ai oublié de t’entendre.\nJe n’ai pas pensé te regarder.\nJe ne t’ai pas assez bien goûté.\n\nEt toi, tu es là.\nEn cette seconde précise, vivant comme jamais,\npuissant et insignifiant.\nL’instant présent. Merci d’être là. Merci d’être là.',
  },
  {
    id: '715223',
    title: 'J’existe',
    date: '10 sept. 2026',
    duration: '2:17',
    introSec: 14,
    outroSec: 14,
    url: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux?episode=715223',
    embedUrl: 'https://www.rcf.fr/points-de-vue/des-mots-sur-des-maux/embed?episodeId=715223',
    transcript:
      'Je… J’existe. J’existe. J’existe.\nJe me risque.\nParfois j’ai envie de m’excuser.\nAllez, viens, je vais tout avouer.\nMais est-ce que ça te regarde ? Tu sais, je suis sur mes gardes.\n\nJ’ai dépassé sur le coloriage de la vie.\nJ’ai même fait un gros gribouillis, juste comme ça pour le plaisir,\nparce que j’en avais envie.\nPuis j’ai crié, tout déchiré, comme une abrutie.\n\nParfois je m’active comme un cheval :\nje saute les obstacles un par un, je cavale, je me sens pousser des ailes, c’est génial !\nPuis d’un coup, je freine.\nJe bride l’animal.\n\nIl suffirait de respirer, et parfois de s’entraider, de s’écouter.\nPour ça, il faut s’ouvrir comme une fleur,\njusqu’à ce qu’il soit l’heure de tout quitter.\n\nJe peux exister sans mériter ? Qui je suis ?\nJe suis désolée si je t’ai perturbé.\nVictime, bourreau qui a faim, on l’est tous un peu pour quelqu’un.\n\nJ’essaie de me positionner, mais ma météo orageuse ne veut pas me quitter :\nse positionner entre originalité et neutralité.\nAu fond, où est-ce que j’ai ma place ?\n\nEntre audace et maîtrise, c’est un peu le désordre, la crise.\nBizarre, trop, pas assez : la vie c’est un peu se chercher.\nExister, c’est risquer de tout déchirer\net puis… puis de recommencer.',
  },
];

export const RADIO_PANIK_SHOW: RadioPanikShow = {
  title: 'Les Zakoustik’s — Radio Panik (105.4 FM)',
  duration: '1:21:13',
  year: '2017',
  url: 'https://soundcloud.com/user-778922505/les-zakoustiks',
  intro:
    'Émission bruxelloise sur Radio Panik (105.4 FM), enregistrée à l’issue d’un stage du collectif Slameke au Pianofabriek, accompagnée en direct par Clémentine (cajón), Arthur (accordéon) et Sophie (violon). Mireille intervient sur le second plateau à partir de 47:47 — cliquez sur un repère ou un vers pour y accéder directement.',
  segments: [
    {
      label: 'Présentation — Second plateau',
      shortLabel: 'Présentation',
      timeLabel: '47:47',
      startSec: 2867,
      endSec: 2875,
      text: 'Bonjour, moi c’est Mireille.\nJ’ai 27 ans et j’habite à Louvain-la-Neuve, voilà.',
    },
    {
      label: 'Interview — Pourquoi écrire ?',
      shortLabel: 'Pourquoi écrire',
      timeLabel: '50:17',
      startSec: 3017,
      endSec: 3035,
      text:
        'J’écris depuis un petit peu de temps, mais depuis un moment, j’ai eu un bouleversement\net depuis j’écris ce que je ressens en moi, donc mes émotions.\nJ’essaie de m’entendre, de me comprendre\net de faire passer le message de l’expression et de l’émotivité.',
    },
    {
      label: 'Interview — Le moment fort du stage Slameke',
      shortLabel: 'Moment fort',
      timeLabel: '53:10',
      startSec: 3190,
      endSec: 3199,
      text:
        'Moi, c’est la fragilité qu’on a partagée\net le dévoilement de la personnalité\net de textes qui nous parlent simplement, qui sont en nous en fait.',
    },
    {
      label: 'Slam — « La Timide » (a cappella)',
      shortLabel: 'La Timide',
      timeLabel: '56:07',
      startSec: 3367,
      endSec: 3424,
      text:
        'Qu’est-ce qui la tracasse ?\nQu’est-ce qu’elle cache ?\nUn peu de gentillesse, ça passe ; trop, ça lasse.\n\nPetite, j’étais normale. Je suis née comme ça.\nEn fait, j’étais… pathologiquement normale.\nDonc je me suis soignée, vite rattrapée.\nLe volcan de folie a explosé aux yeux de tous.\nDepuis, mon corps s’entortille.\n\nMa tête donne raison à mon corps qui n’est pas toujours sage :\nil voudrait s’exprimer, s’affirmer, sortir de sa cage !\nTrop d’expression, ça passe.\nTrop de pression, ça lasse.\n\nTu vois ce que tu appelles la timidité ?\nC’est un combat entre l’expression et la pression,\nentre l’être et le paraître.\n\nVolcan, tu exploses à nouveau,\nje sens ta pression, tu me bouleverses.\nTu vomis mon paraître sous le regard critique\ndes gens qui m’appellent :\n« la timide ».',
    },
    {
      label: 'Slam — « Quoi de prévu ce soir » (en direct avec trio musical)',
      shortLabel: 'Quoi de prévu',
      timeLabel: '66:53',
      startSec: 4013,
      endSec: 4158,
      text:
        'Quoi de prévu ce soir ?\nT’es seule ?\nJe peux t’accompagner ?\n\nSeule avec moi-même,\nmême accompagnée.\nDans ma propre tête,\nperdue dans mon propre chemin.\nNe viens pas me refiler tes problèmes, assieds-toi ailleurs !\nJ’évite de te renifler, tu pues la merde !\n\nSois belle et tais-toi !\nEt si t’es pas belle, tais-toi quand même et affronte !\n\nMême si t’as l’air d’être assurée, tu vas te planter, te casser la gueule et on va se marrer,\nte regarder de haut en bas, on va rire aux éclats, avec nos dents cariées.\nOn l’avait parié que t’allais t’affaler !\n\nQuoi de prévu ce soir ?\nLa page blanche ? L’insomnie ? La rumination ?\nLa faim ? La boulimie ?\nLa dépression, la mort ?\nL’angoisse. Oui, l’angoisse dégueulasse.\n\nTout faire pour éviter jusqu’à…\njusqu’à ne plus se retrouver. Libérer !\n\nLibérer, c’est bien trouvé : un combat d’une vie.\nExplorer, exploser ses chaînes,\ntrouver les clés, délivrer les fardeaux et dormir… dormir en paix.\nLa paix !\n\nFoutez-moi la paix, avec vos belles idées utopiques !\nEn pratique, tu fais comment ?\nT’allumes la lumière ?\nTu te réveilles de ton cauchemar ?\n\nEt t’affrontes la vie, la tête haute, un poing sur la table.\nT’affrontes la réalité, belle ou encore plus moche que ce que t’avais rêvé.\nUn combat… Où est la sortie ?\nJe ne veux pas me battre.\nJe suis déjà vaincue.\n\nEt toi, du haut de tes talons, tu me déshabilles de ton regard perché.\nPas très beau la vie quand elle est un combat.\nPlus ignoble encore quand on se laisse aller, pas vrai ?\n\nY a pas de quoi s’affoler !\nOù est la lumière ?\nPour enfin voir clair,\néviter d’affronter la vie, d’assumer… même d’assumer ce texte.\n\nLaisser, laisser passer les nuages.\nRester, défiler les nuages,\ntant qu’il n’y a pas de pluie ou… d’orage.',
    },
    {
      label: 'Slam — « Clichés » (en direct avec trio musical)',
      shortLabel: 'Clichés',
      timeLabel: '76:13',
      startSec: 4573,
      endSec: 4623,
      text:
        'Cliché, cliché, cliché, cliché, cliché !\nOn m’a rangée, placée, mais je tremble\net fais tomber les choses tout autour de moi.\n\nMa vie est celle d’une désétiquetée.\nSi t’es comme moi, comme une pomme, la vie, les vers t’ont bouffée :\nça prouve que t’as du goût,\nque les gens t’ont cherchée,\nque les événements se sont passés.\n\nTu es atteint, diagnostiqué fragile,\net tu te laisses aller ou tu te bats contre ta fragilité.\n\nJe n’accepte pas ce que tu t’imagines que je suis.\nJe ne suis pas limitée à cette image que tu enfermes dans le noir.\nPas assez parfaite ?\nTout à fait mal faite !\n\nN’empêche que les clichés que tu te fais restent figés,\npendant que moi j’avance :\nje suis en continuel mouvement, mouvement…',
    },
  ],
};

export const HERO_WHISPERS: string[] = [
  '« Avec tes yeux embrumés, tu es bienvenu dans mon univers — Je suis brouillard, tu peux t’avancer prudemment au travers. »',
  '« Si t’es comme moi, comme une pomme, la vie, les vers t’ont bouffée : ça prouve que t’as du goût. »',
  '« J’ai dépassé sur le coloriage de la vie… Exister, c’est risquer de tout déchirer. »',
  '« Les clichés que tu te fais restent figés, pendant que moi, j’avance : je suis en continuel mouvement. »',
  '« La poésie fabrique avec du fragile du doux qui touche et caresse le cœur des gens. »',
  '« J’allume la flamme, ma flamme, dans mon impénétrable nuit. »',
];
