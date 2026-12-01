/**
 * Contenus détaillés : la page de stratégie, les dix guides de technique, les pages des règles et du
 * solveur, le glossaire, l’explication des niveaux de difficulté et les ajouts aux autres pages.
 *
 * Les chiffres ne sont jamais écrits ici. Tout ce qui se compte (combien de grilles exigent une
 * technique, combien de chiffres de départ a un niveau, les grilles d’exemple) est calculé à partir
 * de la bibliothèque de grilles par scripts/technique-stats.ts et inséré dans les {placeholders}
 * lors de la construction du site.
 */
import { techniqueGuides } from './guides-techniques';

export const guides = {
  labels: {
    updated: 'Dernière mise à jour : {date}',
    nav: { glossary: 'Glossaire', levels: 'Niveaux de difficulté' },
    whenToUse: 'Quand l’utiliser',
    howToSpot: 'Comment la repérer',
    whyItWorks: 'Pourquoi ça marche',
    tips: 'Conseils pour la trouver plus vite',
    mistakes: 'Erreurs courantes',
    faq: 'Questions fréquentes',
    keepLearning: 'Pour aller plus loin',
    compareHeading: '{technique} et {other} : les différences',
    dataHeading: 'À quelle fréquence nos grilles l’exigent',
    exampleHeading: 'Exemple détaillé sur une vraie grille',
    practiceLink: 'S’entraîner : {technique}',
    lessonLink: 'Suivre la leçon : {technique}',
    hubLink: 'Toutes les stratégies de Sudoku',
    solverLink: 'Ouvrir le solveur pas à pas',
    glossaryLink: 'Glossaire du Sudoku',
    levelsLink: 'Comment fonctionnent les niveaux de difficulté',
    relatedHeading: 'Deux techniques voisines',
    stepName: 'Étape {n}',
    table: {
      feature: 'Caractéristique',
      cells: 'Cases concernées',
      level: 'Niveau de difficulté',
      share: 'Nos grilles qui l’utilisent',
      effect: 'Effet',
    },
    example: {
      intro:
        'Voici une vraie position de la grille {puzzle} de notre bibliothèque. {filled} des 81 cases sont remplies et {empty} sont encore vides.',
      diagramLabel: 'Grille de Sudoku {puzzle} montrant le motif de cette technique',
      caption: 'Les cases en surbrillance forment le motif. Les candidats barrés sont ceux que la technique retire.',
      cellsLead: 'Candidats des cases qui comptent :',
      cellCandidates: '{cell} : {digits}',
      resultPlace: 'Résultat : la case {cell} vaut {digit}.',
      resultEliminate: 'Résultat : ces candidats sont retirés : {list}.',
      eliminated: '{cell} (perd {digits})',
    },
    data: {
      summary: 'Sur les {total} grilles de notre bibliothèque, {used} ({percent}) font appel à cette technique, « {technique} », au moins une fois sur le chemin de la solution.',
      hardest: 'Pour {count} d’entre elles, c’est la technique la plus difficile dont la grille a besoin.',
      levelColumn: 'Niveau',
      puzzlesColumn: 'Grilles',
      useColumn: 'L’utilisent',
      shareColumn: 'Part',
      hardestColumn: 'L’exigent comme la plus difficile',
      note: 'Une technique est comptée quand notre solveur, qui prend toujours d’abord l’étape disponible la plus simple, l’applique au moins une fois. Un motif présent sur la grille mais inutile n’est pas compté. Ces chiffres sont recalculés à partir des fichiers de grilles à chaque construction du site.',
    },
    techniqueFooter: {
      practiceIntro: 'Essayez cette technique sur de vraies positions :',
      relatedIntro: 'Des techniques qui se combinent bien avec celle-ci :',
    },
  },

  technique: techniqueGuides,

  hub: {
    title: 'Stratégie Sudoku : 10 techniques et astuces expliquées',
    description:
      'Les stratégies de Sudoku, du singleton nu à l’espadon, classées par difficulté. Exemple, comparaison et chiffres réels pour chaque technique.',
    h1: 'Guide des stratégies de Sudoku',
    definition:
      'La stratégie au Sudoku, c’est l’ensemble des techniques logiques qui permettent de remplir chaque case sans jamais deviner. On commence par les singletons, qui placent un chiffre directement, puis on passe aux astuces d’élimination comme les paires et les paires pointantes, et enfin aux motifs comme le X-Wing, le XY-Wing et l’espadon. Ce guide classe les dix techniques par difficulté.',
    whenHeading: 'Quelle technique choisir',
    when: [
      'Une case ou une zone est presque pleine : cherchez des singletons nus et des singletons cachés.',
      'Vous bloquez et vous avez rempli les notes : cherchez des paires nues, des paires pointantes et une réduction ligne-boîte.',
      'Les notes sont posées et la grille regorge de cases à deux candidats : cherchez des paires cachées, des triplets nus et le XY-Wing.',
      'Un chiffre se répète dans les mêmes lignes ou colonnes : cherchez un X-Wing, puis un espadon.',
    ],
    orderHeading: 'Dans quel ordre procéder',
    order: [
      'Balayez la grille à la recherche de singletons nus et cachés jusqu’à ce qu’il n’en reste plus.',
      'Activez les notes, ou remplissez tous les candidats à la main.',
      'Cherchez des paires pointantes et de la réduction ligne-boîte, qui ne demandent de regarder qu’un chiffre à la fois.',
      'Cherchez des paires nues, puis des paires cachées et des triplets nus.',
      'Ce n’est qu’ensuite qu’il faut chercher des X-Wing, des XY-Wing et des espadons.',
      'Après chaque élimination, revenez à l’étape 1 : un singleton est peut-être apparu.',
    ],
    tableHeading: 'Les dix techniques côte à côte',
    tableName: 'Nom de la technique',
    tableLevel: 'Niveau',
    tableCells: 'Cases concernées',
    tableShare: 'Nos grilles qui l’utilisent',
    levelIntro: 'Techniques de ce niveau :',
    mistakesHeading: 'Erreurs de stratégie courantes',
    mistakes: [
      'Deviner au lieu d’éliminer. Chaque grille du site se résout par la seule logique : il ne faut donc jamais deviner.',
      'Sauter aux motifs avancés avant d’avoir terminé le balayage des bases. Un singleton oublié coûte plus de temps que n’importe quel Wing.',
      'Laisser les notes se périmer. Un candidat obsolète fait apparaître des motifs qui n’existent pas et cache ceux qui existent.',
      'Prendre le nom d’une technique pour sa règle. Vérifiez que les chiffres et les cases correspondent vraiment avant de retirer quoi que ce soit.',
    ],
    faqHeading: 'Questions fréquentes',
    faq: [
      {
        question: 'Quelle est la meilleure stratégie pour résoudre un Sudoku ?',
        answer:
          'Cherchez d’abord les singletons, ajoutez des notes quand ils s’épuisent, puis cherchez des éliminations : paires pointantes et réduction ligne-boîte, puis paires et triplets, puis Wings et poissons. Balayez de nouveau les singletons après chaque élimination.',
      },
      {
        question: 'Existe-t-il des astuces de Sudoku qui marchent à tous les coups ?',
        answer:
          'Aucune astuce ne résout toutes les grilles, mais l’ordre compte. Un balayage rapide, un chiffre à la fois, révèle les singletons cachés, et les techniques de cette page couvrent tout ce dont nos grilles ont besoin : aucune n’oblige à deviner.',
      },
      {
        question: 'Quelle technique apprendre après les singletons ?',
        answer:
          'Apprenez la paire pointante. Elle ne demande de regarder qu’un chiffre à la fois, elle débloque beaucoup de grilles moyennes et elle prépare à la réduction ligne-boîte et à la paire nue.',
      },
      {
        question: 'Faut-il connaître les dix techniques pour résoudre une grille ?',
        answer:
          'Pas pour les grilles faciles et moyennes. Les faciles n’exigent que les deux singletons, et les moyennes y ajoutent les paires et les astuces de lignes. Les grilles difficiles et expertes demandent le reste, et le tableau de données de cette page indique combien de grilles utilisent chaque technique.',
      },
    ],
    practiceLink: 'S’entraîner aux techniques',
    learnLink: 'Suivre les leçons guidées',
  },

  rules: {
    title: 'Règles du Sudoku : comment jouer, pour débutants',
    description:
      'Les règles du Sudoku en une minute : comment jouer, comment trouver votre premier chiffre, avec un exemple détaillé et des références de cases.',
    h1: 'Règles du Sudoku : comment jouer',
    definition:
      'Le Sudoku se joue sur une grille de 9×9 cases divisée en neuf boîtes de 3×3. La règle est simple : remplissez chaque case vide avec un chiffre de 1 à 9 pour que chaque ligne, chaque colonne et chaque boîte contienne chaque chiffre une seule fois. Aucun calcul n’est nécessaire, et chaque grille du site a une seule solution.',
    glanceHeading: 'Les règles en un coup d’œil',
    glance: [
      'Chaque ligne contient les chiffres de 1 à 9 exactement une fois.',
      'Chaque colonne contient les chiffres de 1 à 9 exactement une fois.',
      'Chaque boîte de 3×3 contient les chiffres de 1 à 9 exactement une fois.',
    ],
    stepsHeading: 'Comment trouver votre premier chiffre',
    exampleHeading: 'Votre premier chiffre, sur une vraie grille',
    levelsHeading: 'Ce que demande chaque niveau de difficulté',
    levelsIntro: 'Les règles ne changent jamais d’un niveau à l’autre. Ce qui change, c’est la technique qu’il faut maîtriser et le nombre de chiffres que la grille vous donne au départ.',
    levelsTable: { level: 'Niveau', techniques: 'Technique la plus difficile requise', givens: 'Chiffres donnés au départ' },
    givensRange: '{min} à {max}',
    mistakesHeading: 'Erreurs courantes des débutants',
    mistakes: [
      'Deviner. Si vous hésitez, cherchez une case ou une zone où une seule chose est possible, ou utilisez le bouton Indice.',
      'Répéter un chiffre dans une boîte. On vérifie les lignes et les colonnes, et l’on oublie la boîte.',
      'Traiter le Sudoku comme un exercice de calcul. Les chiffres ne sont que des symboles et les sommes n’ont aucune importance.',
      'Saisir des chiffres sans notes sur une grille plus difficile. Ce sont les notes qui rendent visibles les techniques suivantes.',
    ],
    faqExtra: [
      {
        question: 'Une grille de Sudoku a-t-elle toujours une seule solution ?',
        answer:
          'Une grille bien formée, oui. Chaque grille du site a exactement une solution, que nous démontrons lors de la génération de la grille et que nous revérifions à chaque construction du site.',
      },
      {
        question: 'Faut-il parfois deviner au Sudoku ?',
        answer:
          'Pas ici. Chaque grille du site peut être terminée avec les dix techniques de nos guides de stratégie : les essais et erreurs ne sont jamais nécessaires.',
      },
    ],
    practiceLink: 'Jouer une grille facile',
    strategyLink: 'Découvrir les techniques derrière les indices',
  },

  solver: {
    title: 'Solveur de Sudoku avec explications pas à pas',
    description:
      'Saisissez n’importe quel Sudoku et voyez-le résolu technique après technique, avec chaque étape expliquée. Gratuit, instantané, sans rien envoyer en ligne.',
    h1: 'Solveur de Sudoku avec explications pas à pas',
    definition:
      'Un solveur de sudoku trouve la réponse de la grille que vous saisissez. Celui-ci explique aussi chaque étape : il résout comme le ferait une personne, en nommant la technique de chaque coup, comme un singleton nu ou un X-Wing, et en montrant exactement quelles cases sont concernées. Il s’exécute dans votre navigateur : votre grille reste privée.',
    whenHeading: 'Quand utiliser le solveur',
    when: [
      'Vous bloquez sur une grille de livre ou de journal et vous voulez comprendre le coup suivant, pas seulement la réponse.',
      'Vous voulez vérifier qu’une grille que vous avez saisie a bien une seule solution.',
      'Vous apprenez les techniques et vous voulez les voir appliquées à une vraie grille.',
      'Vous voulez savoir quelle est la vraie difficulté d’une grille.',
    ],
    spotHeading: 'Comment l’utiliser',
    spot: [
      'Saisissez dans la grille les chiffres que vous connaissez, ou collez les 81 caractères avec 0 ou un point pour les cases vides.',
      'Appuyez sur Résoudre. Le solveur commence par vérifier que la grille a exactement une solution.',
      'Lisez les étapes dans l’ordre. Chacune nomme la technique et les cases qu’elle utilise.',
      'Si vous n’avez besoin que d’un coup, arrêtez-vous après la première étape et jouez-la vous-même.',
      'Si le solveur indique que la grille demande plus que nos dix techniques, les cases restantes sont complétées par une recherche et signalées comme telles.',
    ],
    exampleHeading: 'À quoi ressemble une étape',
    compareHeading: 'Solveur pas à pas ou solveur qui ne donne que la réponse',
    compareTable: {
      feature: 'Critère',
      ours: 'Ce solveur',
      plain: 'Solveur qui ne donne que la réponse',
      rows: [
        { label: 'Affiche la réponse', ours: 'Oui', plain: 'Oui' },
        { label: 'Explique chaque étape', ours: 'Oui, en langage clair', plain: 'Non' },
        { label: 'Nomme la technique employée', ours: 'Oui', plain: 'Non' },
        { label: 'Vérifie que la grille a une seule solution', ours: 'Oui, avant de résoudre', plain: 'Parfois' },
        { label: 'Prévient quand la logique ne suffit plus', ours: 'Oui, les étapes de recherche sont signalées', plain: 'Non' },
      ],
    },
    dataHeading: 'Les techniques que le solveur sait nommer',
    dataIntro:
      'Les {total} grilles de notre bibliothèque sont toutes résolues par le solveur pas à pas avec les seules techniques ci-dessous, sans jamais deviner. Le tableau indique combien d’entre elles utilisent chaque technique au moins une fois.',
    dataTable: { technique: 'Technique employée', puzzles: 'Grilles qui l’utilisent', share: 'Part de la bibliothèque' },
    mistakesHeading: 'Erreurs courantes en saisissant une grille',
    mistakes: [
      'Se tromper sur un chiffre donné. Un seul chiffre faux rend généralement la grille insoluble, et le solveur vous le dit.',
      'Oublier un chiffre en recopiant une grille de journal. Une grille avec trop peu de chiffres de départ peut avoir de nombreuses solutions.',
      'Attendre une réponse unique d’une grille qui a plusieurs solutions. Le solveur le signale au lieu d’en choisir une.',
      'Saisir des candidats comme des chiffres donnés. Seuls les chiffres fixes vont dans la grille, pas les notes.',
    ],
    faqHeading: 'Questions fréquentes',
    faq: [
      {
        question: 'Comment fonctionne un solveur de Sudoku pas à pas ?',
        answer:
          'Il cherche le coup logique le plus simple disponible, l’applique, puis recommence. Chaque coup est nommé et expliqué : vous voyez le même raisonnement qu’une personne et non une recherche par force brute.',
      },
      {
        question: 'Ma grille est-elle envoyée à un serveur ?',
        answer:
          'Non. Le solveur s’exécute dans votre navigateur et rien de ce que vous saisissez n’est transmis. Le site n’a aucun serveur applicatif.',
      },
      {
        question: 'Que se passe-t-il si la grille n’a aucune solution, ou plusieurs ?',
        answer:
          'Le solveur vérifie cela en premier. S’il n’y a aucune solution, ou s’il y en a plusieurs, il vous le dit au lieu de deviner, car une grille à plusieurs solutions n’est pas un Sudoku bien formé.',
      },
      {
        question: 'Puis-je utiliser le solveur pour une grille prise en photo ?',
        answer:
          'Oui. La page Jouer n’importe quelle grille sait lire dans votre navigateur la photo d’une grille imprimée, vous laisse corriger tout chiffre dont elle n’est pas sûre, puis vous permet de jouer la grille ou de demander des indices.',
      },
    ],
    importLink: 'Jouer n’importe quelle grille, depuis une photo ou un lien',
    strategyLink: 'Découvrir les techniques qu’il nomme',
  },

  glossary: {
    title: 'Glossaire du Sudoku : les termes à connaître',
    description:
      'Des définitions claires des termes du Sudoku : candidat, zone, singleton nu, X-Wing, case bivalente et bien d’autres, chacune avec un lien à partager.',
    h1: 'Glossaire du Sudoku',
    definition:
      'Ce glossaire définit les mots employés dans les guides de Sudoku, depuis la grille elle-même (case, ligne, boîte) jusqu’aux techniques de résolution (singleton nu, X-Wing, espadon). Chaque entrée est un court paragraphe doté de son propre lien : vous pouvez ainsi partager la définition exacte dont vous avez besoin. Les termes qui ont un guide complet y renvoient.',
    jumpLabel: 'Aller à un terme',
    readGuide: 'Lire le guide',
    termSetName: 'Glossaire du Sudoku',
    terms: [
      { id: 'cell', term: 'Case', definition: 'L’un des 81 carrés d’une grille de Sudoku. Une case contient soit un chiffre de 1 à 9, soit rien. Les cases se désignent par leur ligne et leur colonne : L4C7 est la case de la ligne 4, colonne 7.' },
      { id: 'row', term: 'Ligne', definition: 'Une rangée horizontale de neuf cases. Chaque ligne doit contenir chaque chiffre de 1 à 9 exactement une fois. Les lignes sont numérotées de 1 à 9, de haut en bas.' },
      { id: 'column', term: 'Colonne', definition: 'Une rangée verticale de neuf cases. Chaque colonne doit contenir chaque chiffre de 1 à 9 exactement une fois. Les colonnes sont numérotées de 1 à 9, de gauche à droite.' },
      { id: 'box', term: 'Boîte', definition: 'L’un des neuf carrés de 3×3 qui composent la grille, aussi appelé bloc ou région. Chaque boîte doit contenir chaque chiffre de 1 à 9 exactement une fois. Les boîtes sont numérotées de 1 à 9, de gauche à droite et de haut en bas.' },
      { id: 'unit', term: 'Zone', definition: 'Une ligne, une colonne ou une boîte. Chaque zone compte neuf cases et doit contenir chaque chiffre une fois, ce qui explique que la plupart des techniques se décrivent à l’intérieur d’une zone. Une grille compte 27 zones.' },
      { id: 'peers', term: 'Cases liées', definition: 'Les cases qui partagent une ligne, une colonne ou une boîte avec une case donnée. Chaque case a 20 cases liées. Un chiffre posé dans une case est exclu pour toutes ses cases liées.' },
      { id: 'given', term: 'Chiffre donné', definition: 'Un chiffre imprimé sur la grille au début de la partie, aussi appelé indice de départ. Les chiffres donnés ne peuvent pas être modifiés. Les grilles faciles ont tendance à en avoir davantage, mais la difficulté vient des techniques nécessaires.' },
      { id: 'candidate', term: 'Candidat', definition: 'Un chiffre qui peut encore légalement aller dans une case vide, compte tenu des chiffres déjà posés dans sa ligne, sa colonne et sa boîte. Les techniques consistent à retirer des candidats jusqu’à ce qu’il n’en reste qu’un.' },
      { id: 'notes', term: 'Notes (annotations)', definition: 'De petits chiffres écrits dans une case pour garder la trace de ses candidats restants, aussi appelés annotations au crayon. Les notes rendent visibles les techniques d’élimination comme les paires et les poissons. Les notes automatiques les remplissent pour vous.' },
      { id: 'placement', term: 'Placement d’un chiffre', definition: 'L’action d’écrire un chiffre définitif dans une case. Les singletons mènent à des placements, tandis que la plupart des autres techniques mènent à des éliminations qui préparent un placement ultérieur.' },
      { id: 'elimination', term: 'Élimination', definition: 'L’action de retirer un candidat d’une case parce que le chiffre ne peut pas y aller. La plupart des techniques avancées ne placent pas de chiffre directement : elles éliminent des candidats jusqu’à l’apparition d’un singleton.' },
      { id: 'naked-single', term: 'Singleton nu', definition: 'Une case vide qui n’a plus qu’un seul candidat. Le chiffre doit y aller. C’est la technique la plus élémentaire, et on la trouve en regardant une seule case et ses cases liées.', link: '/strategy/naked-single/' },
      { id: 'hidden-single', term: 'Singleton caché', definition: 'Un chiffre qui n’a qu’une seule case possible dans une ligne, une colonne ou une boîte. La case peut encore afficher d’autres candidats, mais le chiffre n’a nulle part ailleurs où aller dans cette zone.', link: '/strategy/hidden-single/' },
      { id: 'naked-pair', term: 'Paire nue', definition: 'Deux cases d’une même zone qui contiennent exactement les deux mêmes candidats. Ces chiffres appartiennent à ces deux cases : on les retire donc des autres cases de la zone.', link: '/strategy/naked-pair/' },
      { id: 'naked-triple', term: 'Triplet nu', definition: 'Trois cases d’une même zone dont les candidats réunis ne sont que trois chiffres. Ces trois chiffres appartiennent à ces cases : on les retire donc du reste de la zone.', link: '/strategy/naked-triple/' },
      { id: 'hidden-pair', term: 'Paire cachée', definition: 'Deux chiffres qui ne peuvent aller que dans les deux mêmes cases d’une zone. Ces cases ne peuvent rien contenir d’autre : on retire donc leurs autres candidats.', link: '/strategy/hidden-pair/' },
      { id: 'pointing-pair', term: 'Paire pointante', definition: 'Un chiffre dont tous les candidats dans une boîte se trouvent sur une même ligne ou colonne. On le retire du reste de cette ligne, en dehors de la boîte. Avec trois cases, on parle de triplet pointant.', link: '/strategy/pointing-pair/' },
      { id: 'box-line-reduction', term: 'Réduction ligne-boîte', definition: 'Un chiffre dont tous les candidats dans une ligne ou une colonne se trouvent dans une même boîte. On le retire du reste de cette boîte. C’est l’image inversée de la paire pointante.', link: '/strategy/box-line-reduction/' },
      { id: 'locked-candidates', term: 'Candidats bloqués', definition: 'Le nom courant qui regroupe les paires pointantes et la réduction ligne-boîte. Un candidat est bloqué quand une boîte et une ligne se recoupent de telle façon que le chiffre doit se trouver dans l’intersection.' },
      { id: 'x-wing', term: 'X-Wing', definition: 'Un rectangle d’un même chiffre sur deux lignes et deux colonnes. Si le chiffre n’a que deux cases dans chacune de deux lignes, et qu’elles partagent deux colonnes, on le retire du reste de ces colonnes.', link: '/strategy/x-wing/' },
      { id: 'swordfish', term: 'Espadon', definition: 'Un motif en poisson sur un chiffre, réparti sur trois lignes et trois colonnes. Si trois lignes ne contiennent le chiffre que dans les trois mêmes colonnes, on le retire du reste de ces colonnes.', link: '/strategy/swordfish/' },
      { id: 'fish', term: 'Poisson', definition: 'La famille de motifs qui comprend le X-Wing (taille deux), l’espadon (taille trois) et la méduse (taille quatre). Un poisson utilise un seul chiffre, un ensemble de lignes de base et le même nombre de lignes de couverture.' },
      { id: 'xy-wing', term: 'XY-Wing', definition: 'Trois cases à deux candidats : un pivot qui porte X et Y, et deux pinces qui portent X avec Z et Y avec Z. On retire Z de toute case qui voit les deux pinces.', link: '/strategy/xy-wing/' },
      { id: 'xyz-wing', term: 'XYZ-Wing', definition: 'Une variante du XY-Wing où le pivot porte trois candidats, X, Y et Z. On retire Z des cases qui voient le pivot et les deux pinces. Le solveur de ce site n’en a pas besoin.' },
      { id: 'bivalue-cell', term: 'Case bivalente', definition: 'Une case vide qui a exactement deux candidats. Les cases bivalentes sont les briques du XY-Wing et de bons points de départ pour chercher des Wings.' },
      { id: 'pivot', term: 'Case pivot', definition: 'La case centrale d’un XY-Wing, qui porte les deux chiffres X et Y. Chacune des deux pinces partage un de ces chiffres avec le pivot.' },
      { id: 'pincer', term: 'Pince', definition: 'L’une des deux cases extérieures d’un XY-Wing. Chaque pince voit le pivot et porte l’un des chiffres du pivot, plus le chiffre commun Z.' },
      { id: 'base-line', term: 'Ligne de base', definition: 'Dans un motif en poisson, l’une des lignes (ou colonnes) qui contiennent le chiffre dans un nombre limité de positions. Les lignes de base déterminent les lignes de couverture auxquelles le chiffre est cantonné.' },
      { id: 'cover-line', term: 'Ligne de couverture', definition: 'Dans un motif en poisson, l’une des colonnes (ou lignes) où tombent les candidats des lignes de base. On retire le chiffre des lignes de couverture en dehors des lignes de base.' },
      { id: 'house', term: 'Unité', definition: 'Un autre mot pour une zone : une ligne, une colonne ou une boîte. Certains auteurs de Sudoku disent unité, d’autres disent groupe ou région.' },
      { id: 'unique-solution', term: 'Solution unique', definition: 'Un Sudoku bien formé a exactement une seule façon d’être complété. Chaque grille du site a été démontrée comme n’en ayant qu’une, et la solution est revérifiée à chaque construction du site.' },
      { id: 'guessing', term: 'Deviner', definition: 'Essayer un chiffre sans raison logique pour voir ce qui se passe, aussi appelé essai-erreur ou bifurcation. Nos grilles sont conçues pour qu’il ne faille jamais deviner.' },
      { id: 'backtracking', term: 'Retour sur trace', definition: 'Une méthode informatique qui essaie les chiffres dans l’ordre et les annule quand ils échouent. Elle trouve toujours la réponse, mais ne l’explique pas en termes humains. Nous ne l’utilisons que pour démontrer qu’une grille a une seule solution.' },
      { id: 'human-solver', term: 'Solveur à la manière humaine', definition: 'Un solveur qui applique les techniques qu’utiliserait une personne, en prenant toujours d’abord l’étape disponible la plus simple. Nous nous en servons pour noter les grilles et pour faire fonctionner les indices et le solveur pas à pas.' },
      { id: 'difficulty-rating', term: 'Niveau de difficulté', definition: 'La technique la plus difficile qu’exige une grille. Sur ce site, le niveau facile n’exige que des singletons, le moyen y ajoute les paires et les astuces de lignes, le difficile y ajoute les paires cachées, les triplets et le X-Wing, et l’expert y ajoute le XY-Wing et l’espadon.', link: '/difficulty-levels/' },
      { id: 'clue-count', term: 'Nombre de chiffres de départ', definition: 'Le nombre de chiffres donnés au début d’une grille. C’est un piètre indicateur de difficulté, car une grille qui en a peu peut malgré tout se résoudre avec des techniques simples.' },
      { id: 'daily-puzzle', term: 'Grille du jour', definition: 'Une grille par jour, la même pour tous les joueurs. La difficulté suit le jour de la semaine, et gagner le jour même prolonge votre série.', link: '/daily/' },
      { id: 'streak', term: 'Série', definition: 'Le nombre de jours consécutifs où vous avez terminé la grille du jour. Elle n’est enregistrée que sur votre appareil.' },
      { id: 'auto-notes', term: 'Notes automatiques', definition: 'Une option du jeu qui remplit tous les candidats et les tient à jour au fil de la partie. Elle vous épargne la comptabilité pour que vous puissiez vous concentrer sur la recherche des motifs.' },
    ],
  },

  levels: {
    title: 'Niveaux de difficulté du Sudoku expliqués',
    description:
      'Comment Sudoku Toki note les grilles : facile, moyen, difficile et expert se définissent par les techniques exigées, non par le nombre de chiffres donnés.',
    h1: 'Les niveaux de difficulté du Sudoku expliqués',
    definition:
      'Le niveau de difficulté d’une grille de Sudoku mesure l’effort de logique nécessaire. Ici, c’est la technique la plus difficile qu’exige la grille : singletons pour le facile, paires et astuces de lignes pour le moyen, paires cachées, triplets et X-Wing pour le difficile, XY-Wing et espadon pour l’expert. Le nombre de chiffres de départ n’y entre pas.',
    howHeading: 'Comment une grille obtient son niveau',
    how: [
      'Un programme construit une grille complète et retire les chiffres un à un, en ne gardant un retrait que si la grille a toujours exactement une solution.',
      'Un second programme résout ensuite la grille comme le ferait une personne, en prenant toujours la technique disponible la plus simple. Il note toutes les techniques qu’il utilise.',
      'La technique la plus difficile de cette liste détermine le niveau. Une grille qui n’exige que des singletons est facile. Celle qui exige un X-Wing est difficile. Celle qui exige un espadon ou un XY-Wing est experte.',
      'Les grilles que le solveur ne peut pas terminer avec nos dix techniques sont écartées : aucune grille n’exige donc jamais de deviner.',
    ],
    tableHeading: 'Les quatre niveaux en un coup d’œil',
    table: {
      level: 'Niveau',
      techniques: 'Techniques exigées',
      givens: 'Chiffres donnés au départ',
      puzzles: 'Grilles dans la bibliothèque',
    },
    perLevel: {
      easy: 'Singletons nus et singletons cachés',
      medium: 'Ajoute les paires nues, les paires pointantes et la réduction ligne-boîte',
      hard: 'Ajoute les paires cachées, les triplets nus et le X-Wing',
      expert: 'Ajoute le XY-Wing et l’espadon',
    },
    givensRange: '{min} à {max}',
    whoHeading: 'Quel niveau vous convient',
    who: [
      'Facile : vous débutez au Sudoku, ou vous voulez une grille détendue qui ne demande aucune note.',
      'Moyen : vous connaissez les règles et les deux singletons, et vous voulez commencer à utiliser les notes et les éliminations.',
      'Difficile : vous êtes à l’aise avec les paires et vous voulez découvrir les paires cachées, les triplets et les X-Wing.',
      'Expert : vous aimez les longues chaînes de logique et vous cherchez volontiers des Wings et des poissons.',
    ],
    notHeading: 'Ce qui ne fixe pas le niveau',
    not: [
      'Le seul nombre de chiffres donnés. Nos grilles faciles commencent certes avec plus de chiffres en moyenne, mais un niveau vient des techniques qu’exige une grille, pas de l’aspect plus ou moins rempli de la grille.',
      'Le temps de résolution. Le temps dépend de vous autant que de la grille.',
      'La symétrie ou l’apparence. Une grille d’aspect soigné n’est pas plus facile.',
    ],
    faqHeading: 'Questions fréquentes',
    faq: [
      {
        question: 'Comment Sudoku Toki décide-t-il si une grille est facile ou difficile ?',
        answer:
          'Un solveur qui se comporte comme une personne résout chaque grille et note la technique la plus difficile dont il a besoin. Cette technique détermine le niveau : la note d’une grille vous dit ce qu’il faudra savoir faire, et non combien de chiffres sont imprimés.',
      },
      {
        question: 'Une grille difficile oblige-t-elle parfois à deviner ?',
        answer:
          'Non. Les grilles que le solveur ne peut pas terminer avec nos dix techniques nommées sont écartées lors de la génération, et la vérification est répétée à chaque construction du site.',
      },
      {
        question: 'Pourquoi ne pas noter selon le nombre de chiffres de départ ?',
        answer:
          'Le nombre de chiffres de départ est en général un piètre indicateur : des grilles qui ont le même nombre de chiffres donnés peuvent exiger des techniques très différentes. Noter d’après la technique reflète plus honnêtement ce que l’on ressent en résolvant.',
      },
      {
        question: 'Puis-je voir quelles techniques une grille exige ?',
        answer:
          'Oui. Chaque page de jeu a une liste repliée « Techniques que cette grille exige ». Elle est repliée par défaut, car elle dévoile des indices.',
      },
    ],
    strategyLink: 'Découvrir les techniques derrière chaque niveau',
  },

  about: {
    whoHeading: 'Qui fait ce site',
    who: [
      'Sudoku Toki est un projet indépendant. Il n’est géré ni par un éditeur ni par un réseau publicitaire, et les guides, le générateur de grilles et le site lui-même sont conçus ensemble dans un seul projet.',
      'Le site n’a pas de comptes, et vos parties restent dans votre navigateur. Il est gratuit et financé par les publicités Google AdSense, qui n’apparaissent jamais dans la grille de jeu ni dans l’espace Enfants.',
    ],
    guaranteeHeading: 'La garantie sans devinette',
    guarantee: [
      'Chaque grille peut être terminée avec les seules dix techniques nommées de nos guides de stratégie : aucune n’exige d’essais et d’erreurs. Un solveur qui applique ces techniques est lancé sur toute la bibliothèque à chaque construction du site, et la construction s’arrête si une seule grille échoue.',
      'Lors de la dernière vérification, ce contrôle portait sur {total} grilles, et les {solved} ont toutes été terminées par la seule logique.',
    ],
    contactHeading: 'Nous contacter',
    contact: 'Questions, corrections et idées sont les bienvenues. Pour nous joindre, utilisez notre page {link}.',
    contactLinkText: 'Contact',
    contactLabel: 'Contact',
  },

  extras: {
    kids: [
      {
        heading: 'Pourquoi le Sudoku convient aux enfants',
        paragraphs: [
          'Le sudoku pour enfants est une douce initiation à la pensée logique. La grille de 4×4 n’a que quatre chiffres et quatre petites boîtes : l’enfant voit toute la grille d’un seul coup d’œil. La grille de 6×6 demande de garder un peu plus de choses en tête et constitue une bonne étape suivante.',
          'Aucune lecture ni aucun calcul ne sont nécessaires. Les enfants placent simplement chaque chiffre pour qu’il ne se répète jamais dans une ligne, une colonne ou une boîte. Quand un chiffre ne convient pas, le jeu explique pourquoi avec des mots simples, au lieu de le marquer comme faux.',
        ],
      },
      {
        heading: 'Conseils pour les parents et les enseignants',
        paragraphs: [
          'Laissez votre enfant commencer par la grille de 4×4 et chercher une case où un seul chiffre convient. Demandez-lui d’expliquer comment il le sait : c’est en disant la raison à voix haute que l’on apprend. Il n’y a pas de chronomètre, donc aucune pression pour aller vite.',
          'Quand les grilles de 4×4 semblent faciles, passez au 6×6. Si votre enfant y prend goût, le jeu complet en 9×9 commence par le niveau facile et le guide des règles.',
        ],
      },
    ],
    printable: [
      {
        heading: 'Comment fonctionnent les grilles à imprimer',
        paragraphs: [
          'Les feuilles de sudoku à imprimer sont conçues pour être lisibles sur papier : grands chiffres, traits épais pour les boîtes et beaucoup de place pour les notes au crayon. Vous choisissez combien de grilles figurent sur chaque page, d’une grande grille à six petites, et vous imprimez les solutions à part.',
          'Chaque niveau a un lot hebdomadaire de douze grilles qui change chaque semaine, et la page de création personnalisée fabrique, quand vous le voulez, une feuille de grilles au hasard. Chaque grille a exactement une solution et ne demande jamais de deviner, comme celles que vous jouez à l’écran.',
        ],
      },
      {
        heading: 'Conseils d’impression',
        paragraphs: [
          'Utilisez la boîte de dialogue d’impression du navigateur et choisissez « Ajuster à la page » ou l’échelle 100 %. Désactivez les en-têtes et pieds de page pour une feuille nette. L’impression en noir et blanc convient très bien, car la mise en page ne repose pas sur la couleur.',
        ],
      },
    ],
  },

  home: {
    faqExtra: {
      question: 'Sudoko ou sudoku : est-ce le même jeu ?',
      answer:
        'Oui. Beaucoup de joueurs écrivent « sudoko » en cherchant un sudoku, et ils tombent sur le même jeu. C’est le casse-tête numérique de 9×9 cases où chaque ligne, chaque colonne et chaque boîte contient une fois les chiffres de 1 à 9.',
    },
  },
};
