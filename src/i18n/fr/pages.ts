export const pages = {
  home: {
    title: 'Sudoku en ligne gratuit – Jouer au Sudoku | Sudoku Toki',
    description:
      'Jouez au sudoku gratuit en ligne avec une nouvelle grille à chaque partie. Notes, indices, grille du jour et quatre niveaux. Sans inscription, hors ligne.',
    h1: 'Jouer au Sudoku gratuit en ligne',
    lead: 'Jouez au sudoku en ligne gratuitement : une grille de niveau moyen vous attend. Choisissez une case, saisissez un chiffre et voyez jusqu’où la logique vous mène.',
    sections: [
      {
        heading: 'Un coin tranquille pour jouer au Sudoku',
        paragraphs: [
          'Sudoku Toki vous offre une grille claire, un démarrage immédiat et rien qui vous gêne. La grille ci-dessus est de niveau moyen, un bon compromis si vous connaissez les règles mais aimez encore réfléchir. Une fois terminée, cliquez sur Nouvelle grille pour en lancer une autre : des milliers vous attendent à chaque niveau.',
          'Chaque grille a une solution unique et se résout par la seule logique, sans jamais deviner. Si vous bloquez, le bouton Indice remplit une case correcte et nomme la technique qui la révèle. Vous recevez ainsi une petite leçon plutôt qu’une solution toute faite.',
        ],
      },
      {
        heading: 'Pensé pour les mobiles et les claviers',
        paragraphs: [
          'Touchez une case et utilisez le pavé numérique, qui indique combien d’exemplaires de chaque chiffre manquent encore. Sur ordinateur, les flèches déplacent la sélection, les touches numériques saisissent les chiffres et N active les notes. Votre partie s’enregistre automatiquement : vous pouvez fermer l’onglet et reprendre plus tard, même hors ligne.',
        ],
      },
      {
        heading: 'Trouvez votre niveau',
        paragraphs: [
          'Vous découvrez le jeu ? Commencez par Facile et lisez le guide des règles. Envie de défi ? Les grilles Difficile et Expert demandent des motifs comme le X-Wing et le XY-Wing, tous expliqués dans les guides de stratégie. Et si vous aimez les défis partagés, la grille du jour est la même pour tout le monde.',
        ],
      },
    ],
    faq: [
      {
        question: 'Sudoku Toki est-il vraiment gratuit ?',
        answer: 'Oui. Il n’y a ni compte, ni abonnement, ni limite au nombre de grilles que vous pouvez jouer.',
      },
      {
        question: 'Peut-on jouer sans connexion internet ?',
        answer:
          'Oui. Une fois le site chargé, vous pouvez l’installer comme une application et continuer à jouer les grilles déjà téléchargées.',
      },
      {
        question: 'Les grilles se résolvent-elles toujours par la logique ?',
        answer:
          'Oui. Chaque grille a une seule solution et son niveau dépend des techniques nécessaires, pas du nombre d’indices affichés.',
      },
      {
        question: 'Où ma progression est-elle enregistrée ?',
        answer: 'Uniquement dans votre navigateur, sur votre appareil. Rien n’est envoyé à un serveur.',
      },
    ],
  },
  levels: {
    easy: {
      title: 'Sudoku facile – Grilles pour débutants | Sudoku Toki',
      description:
        'Jouez gratuitement au Sudoku facile en ligne. Des grilles pour débutants, résolues avec de simples singletons, avec notes, indices et sauvegarde.',
      h1: 'Sudoku facile',
      lead: 'Sudoku facile pour débutants : des grilles qui ne demandent que les deux techniques de base, les singletons nus et cachés. Idéal pour commencer.',
      sections: [
        {
          heading: 'Qu’est-ce qui rend une grille facile ?',
          paragraphs: [
            'Une grille facile se termine avec les seuls singletons nus et singletons cachés. Un singleton nu est une case où un seul chiffre est encore possible. Un singleton caché est un chiffre qui n’a qu’une seule place possible dans une ligne, une colonne ou une boîte. Si vous repérez ces deux motifs, vous pouvez résoudre toutes les grilles de cette page.',
            'Nous classons les grilles selon les techniques qu’elles exigent, et non selon le nombre de chiffres imprimés. Les grilles faciles démarrent en outre avec de nombreux indices : il y a toujours un coup suivant à jouer.',
          ],
        },
        {
          heading: 'Conseils pour débuter',
          paragraphs: [
            'Examinez un chiffre à la fois. Regardez où se trouve déjà un 5 et barrez le reste de sa ligne, de sa colonne et de sa boîte. Les places qui restent désignent souvent une case unique. Pour voir la logique expliquée, appuyez sur Indice et lisez le nom de la technique affichée.',
          ],
        },
      ],
      faq: [
        {
          question: 'Une grille facile oblige-t-elle parfois à deviner ?',
          answer: 'Jamais. Toutes les grilles faciles se terminent avec des singletons nus et cachés.',
        },
        {
          question: 'Faut-il utiliser les notes sur une grille facile ?',
          answer: 'Ce n’est pas obligatoire, mais les notes aident à repérer les singletons cachés. Activez-les avec le bouton Notes ou la touche N.',
        },
        {
          question: 'Combien de temps dure une grille facile ?',
          answer: 'La plupart des joueurs la terminent en cinq à quinze minutes. Le chrono et votre record sont enregistrés sur votre appareil.',
        },
      ],
    },
    medium: {
      title: 'Sudoku moyen – Grilles gratuites en ligne | Sudoku Toki',
      description:
        'Jouez gratuitement au Sudoku moyen en ligne. Des grilles qui demandent paires nues, paires pointantes et réduction ligne-boîte, avec notes et indices.',
      h1: 'Sudoku moyen',
      lead: 'Sudoku moyen : un cran au-dessus des bases. Les singletons ne suffisent plus et les notes commencent à porter leurs fruits.',
      sections: [
        {
          heading: 'À quoi s’attendre',
          paragraphs: [
            'Les grilles de niveau moyen arrivent à un point où les singletons s’épuisent. Pour continuer, il faut l’une de ces trois techniques : paire nue, paire pointante ou réduction ligne-boîte. Chacune retire des candidats de vos notes jusqu’à ce qu’un singleton réapparaisse.',
            'C’est le niveau où les notes cessent d’être facultatives. Remplissez les candidats d’une zone, cherchez deux cases qui partagent les deux mêmes chiffres, et la grille commence à s’ouvrir.',
          ],
        },
        {
          heading: 'Une bonne façon de progresser',
          paragraphs: [
            'Si une grille moyenne vous résiste, examinez chaque boîte à la recherche d’un chiffre cantonné à une seule ligne ou colonne. C’est une paire pointante : elle élimine ce chiffre du reste de la ligne. Les guides de stratégie illustrent chaque motif par un schéma.',
            'Ne vous précipitez pas pour poser un chiffre simplement parce qu’il semble probable. À ce niveau, un coup au hasard est généralement le début d’une erreur, alors qu’une élimination lente et soigneuse est presque toujours la bonne.',
          ],
        },
      ],
      faq: [
        {
          question: 'Quelles techniques les grilles moyennes utilisent-elles ?',
          answer: 'Les paires nues, les paires pointantes et la réduction ligne-boîte, en plus des singletons de base.',
        },
        {
          question: 'Pourquoi cette grille m’a-t-elle semblé plus dure que la précédente ?',
          answer: 'La difficulté dépend de la technique requise et de la profondeur du raisonnement : il y a donc une variation naturelle.',
        },
        {
          question: 'Puis-je obtenir un indice sans gâcher la grille ?',
          answer: 'Le bouton Indice remplit une case et nomme la technique : vous apprenez le motif pour la prochaine fois.',
        },
      ],
    },
    hard: {
      title: 'Sudoku difficile – Grilles exigeantes | Sudoku Toki',
      description:
        'Jouez gratuitement au Sudoku difficile en ligne. Des grilles qui exigent paires cachées, triplets nus et X-Wing. Notes, annulation, indices et sauvegarde.',
      h1: 'Sudoku difficile',
      lead: 'Sudoku difficile pour les joueurs qui maîtrisent déjà les bases. Attendez-vous à des paires cachées, des triplets nus et des X-Wing.',
      sections: [
        {
          heading: 'Les techniques qu’il vous faudra',
          paragraphs: [
            'Les grilles difficiles exigent au moins l’un de ces trois motifs avancés : paire cachée, triplet nu ou X-Wing. Il ne s’agit pas de deviner, mais de lire les candidats avec plus d’attention que la grille ne vous y invite au premier regard.',
            'Le X-Wing est celui qui surprend le plus. Quand un chiffre ne peut aller que dans deux colonnes dans chacune de deux lignes, il occupe forcément les coins d’un rectangle, et toutes les autres cases de ces colonnes peuvent l’abandonner.',
          ],
        },
        {
          heading: 'Rester organisé',
          paragraphs: [
            'Travaillez avec des notes complètes et mettez-les à jour après chaque chiffre posé. Le bouton Annuler est là si un motif se révèle être une erreur de lecture. Quand vous êtes vraiment bloqué, un indice ne vous coûte que votre amour-propre et vous montre quelle technique s’applique.',
            'Les grilles difficiles récompensent souvent la patience plus que la vitesse. Laissez la grille de côté une minute, revenez, puis regardez un autre chiffre que celui sur lequel vous vous étiez fixé. Un œil frais repère un X-Wing bien plus vite qu’un œil fatigué.',
          ],
        },
      ],
      faq: [
        {
          question: 'Une grille difficile est-elle équitable ?',
          answer: 'Oui. Chacune a une solution unique que la logique permet d’atteindre. Vous n’avez jamais à deviner.',
        },
        {
          question: 'Quelle différence entre difficile et expert ?',
          answer: 'Le niveau difficile s’arrête au X-Wing. Le niveau expert demande un espadon, un XY-Wing ou un raisonnement encore plus profond.',
        },
        {
          question: 'Où apprendre le X-Wing ?',
          answer: 'La rubrique stratégie propose, pour chaque technique utilisée sur ce site, un guide avec schéma, y compris pour le X-Wing.',
        },
      ],
    },
    expert: {
      title: 'Sudoku expert – Les grilles les plus dures | Sudoku Toki',
      description:
        'Jouez gratuitement au Sudoku expert en ligne. Les grilles les plus coriaces, bâties autour de l’espadon, du XY-Wing et d’une logique plus profonde.',
      h1: 'Sudoku expert',
      lead: 'Sudoku expert : les grilles les plus coriaces du site, avec espadon, XY-Wing et une logique qui va encore plus loin.',
      sections: [
        {
          heading: 'Conçu pour les solveurs patients',
          paragraphs: [
            'Les grilles expertes peuvent exiger un espadon, un XY-Wing ou des chaînes de raisonnement qui dépassent les techniques de nos guides. Beaucoup n’offrent guère plus que le minimum d’indices, et une seule note erronée peut vous égarer longtemps.',
            'Prévoyez une demi-heure ou plus. C’est normal, et le chrono s’arrête dès que vous faites une pause.',
          ],
        },
        {
          heading: 'Quand vous butez sur un mur',
          paragraphs: [
            'Revérifiez vos notes par rapport à la grille avant de chercher quoi que ce soit d’exotique : la plupart des blocages viennent d’une élimination oubliée. Si vous êtes toujours coincé, appuyez sur Indice. Pour les positions les plus ardues, il peut afficher Logique avancée : cela signifie qu’aucune technique nommée de notre liste ne mène à la case suivante.',
            'Terminer une grille experte sans aucun indice est un vrai exploit : ne vous découragez pas si vous en utilisez un ou deux. Chaque indice vous montre un motif à rechercher la prochaine fois.',
          ],
        },
      ],
      faq: [
        {
          question: 'Les grilles expertes ont-elles bien une solution unique ?',
          answer: 'Oui. Chaque grille est vérifiée comme ayant exactement une solution avant d’être publiée.',
        },
        {
          question: 'Que signifie Logique avancée dans un indice ?',
          answer: 'Aucune des dix techniques de nos guides ne mène au coup suivant : l’indice se contente alors de révéler une case correcte.',
        },
        {
          question: 'Puis-je mettre une partie experte en pause ?',
          answer: 'Oui. La pause arrête le chrono et masque la grille, et votre partie est enregistrée si vous quittez la page.',
        },
      ],
    },
  },
  daily: {
    title: 'Sudoku du jour – La grille d’aujourd’hui | Sudoku Toki',
    description:
      'Le Sudoku gratuit du jour, la même grille pour tous les joueurs. Gardez votre série en cours et parcourez les archives des grilles passées.',
    h1: 'Sudoku du jour',
    lead: 'Le sudoku du jour : une seule grille par jour, la même pour tout le monde. Gagnez le jour même pour prolonger votre série.',
    sections: [
      {
        heading: 'Comment fonctionne la grille du jour',
        paragraphs: [
          'Une nouvelle grille apparaît chaque jour à 00:00 UTC. Le monde entier reçoit la même, et la difficulté suit le jour de la semaine : douce le lundi et le mardi, plus relevée vers le week-end, avec une grille experte réservée au samedi.',
          'Gagnez avant la fin de la journée UTC et votre série quotidienne augmente d’un jour. Si vous manquez un jour, la série repart de zéro, mais votre plus longue série reste toujours conservée dans vos statistiques.',
        ],
      },
      {
        heading: 'Rattraper les jours manqués',
        paragraphs: [
          'Toutes les grilles des quatre-vingt-dix derniers jours sont conservées dans les archives, sous la grille. Elles ne changent jamais : vous pouvez donc comparer vos temps avec vos amis et savoir qui a résolu la même grille le plus vite. Elles ne comptent pas pour la série.',
          'Une fois la partie gagnée, le bouton Partager copie votre résultat afin d’envoyer votre temps à vos amis, sans aucun compte. Rien de votre partie n’est transmis où que ce soit.',
        ],
      },
    ],
    faq: [
      {
        question: 'Quand la grille du jour change-t-elle ?',
        answer: 'À 00:00 UTC chaque jour, au même instant pour tous les joueurs.',
      },
      {
        question: 'Les archives influencent-elles ma série ?',
        answer: 'Non. Seule la grille du jour UTC en cours prolonge votre série.',
      },
      {
        question: 'Pourquoi ma série a-t-elle disparu ?',
        answer: 'La série est remise à zéro quand une journée entière passe sans victoire. Votre plus longue série reste enregistrée sur votre appareil.',
      },
    ],
  },
  archive: {
    title: 'Sudoku du jour – {date} | Sudoku Toki',
    description: 'Sudoku du jour de niveau {difficulty}, {date} : grille gratuite, identique pour tous, avec notes, indices et sauvegarde.',
    h1: 'Sudoku du jour, {date}',
    lead: 'La grille du {weekday}, de niveau {difficulty}. Les grilles des archives ne changent jamais.',
    previous: '← Jour précédent',
    next: 'Jour suivant →',
    backToToday: 'Retour à la grille du jour',
    nearbyHeading: 'Jours voisins',
    levelTechniques: {
      easy: 'elle se résout avec les seuls singletons nus et cachés',
      medium: 'elle demande des paires nues, des paires pointantes ou une réduction ligne-boîte',
      hard: 'elle demande des paires cachées, des triplets nus ou un X-Wing',
      expert: 'elle demande un espadon, un XY-Wing ou une logique encore plus poussée',
    },
    levelTips: {
      easy: 'Examinez un chiffre à la fois et barrez sa ligne, sa colonne et sa boîte. Les cases qui restent sont vos prochains coups.',
      medium: 'Remplissez les notes d’une boîte entière, puis cherchez deux cases qui portent les deux mêmes candidats.',
      hard: 'Gardez des notes complètes et mettez-les à jour après chaque chiffre posé. Les motifs comme le X-Wing n’apparaissent que dans des candidats bien propres.',
      expert: 'Revérifiez vos notes par rapport à la grille avant de chercher du côté de l’exotique : la plupart des blocages viennent d’une élimination oubliée.',
    },
    sections: [
      {
        heading: 'À propos de cette grille',
        paragraphs: [
          'Voici la grille du jour de niveau {difficulty} pour le {weekday} {date}. Tous les joueurs ont vu la même grille ce jour-là, et elle ne change jamais : les archives sont donc un terrain équitable pour comparer votre temps avec vos amis.',
          'Elle démarre avec {clues} chiffres donnés et n’a qu’une seule solution. La difficulté vient des techniques qu’une grille exige, pas du nombre d’indices : {technique}.',
        ],
      },
      {
        heading: 'Comment fonctionnent les archives quotidiennes',
        paragraphs: [
          'Les {days} dernières grilles du jour sont conservées ici. Terminer l’une d’elles est enregistré dans vos statistiques pour son niveau, mais ne prolonge pas votre série quotidienne : seule la grille du jour UTC en cours le fait.',
          'Servez-vous des liens précédent et suivant pour parcourir les jours, ou retournez à la grille du jour pour entretenir votre série.',
        ],
      },
      {
        heading: 'Un conseil pour ce niveau',
        paragraphs: ['{tip} Si vous êtes coincé, le bouton Indice remplit une case correcte et nomme la technique qui la justifie.'],
      },
    ],
    faq: [
      {
        question: 'Est-ce la même grille que celle de tout le monde le {date} ?',
        answer: 'Oui. Les grilles du jour sont choisies à partir de la seule date : tous les joueurs ont reçu exactement cette grille.',
      },
      {
        question: 'La terminer compte-t-il pour ma série ?',
        answer: 'Non. Seule la grille du jour UTC en cours prolonge votre série, mais votre temps compte bien dans vos statistiques.',
      },
      {
        question: 'Quelle est la difficulté de celle-ci ?',
        answer: 'Niveau {difficulty} : {technique}.',
      },
    ],
  },
  solver: {
    title: 'Solveur de Sudoku – Solution pas à pas | Sudoku Toki',
    description:
      'Saisissez n’importe quelle grille de sudoku et obtenez la solution, avec l’explication pas à pas de chaque technique. Gratuit, instantané et privé.',
    h1: 'Solveur de Sudoku',
    lead: 'Pour résoudre un sudoku pas à pas, saisissez une grille quelconque et voyez comment elle se résout, technique après technique.',
    intro: [
      'Renseignez les chiffres que vous connaissez, puis appuyez sur Résoudre. Le solveur commence par vérifier que votre grille a une solution unique, puis la déroule comme le ferait une personne, en nommant chaque technique utilisée.',
      'Si la grille demande une logique qui dépasse nos dix techniques, les cases restantes sont complétées par une recherche et clairement signalées comme telles.',
    ],
    labels: {
      gridLabel: 'Grille de saisie',
      cellLabel: 'Ligne {row}, colonne {col}',
      solve: 'Résoudre',
      clear: 'Effacer',
      example: 'Charger un exemple',
      importLabel: 'Collez une grille en 81 caractères',
      importButton: 'Importer',
      importError: 'Collez exactement 81 caractères, avec 1–9 pour les chiffres et 0 ou un point pour les cases vides.',
      invalid: 'Certains chiffres enfreignent les règles : un même chiffre apparaît deux fois dans une ligne, une colonne ou une boîte.',
      noSolution: 'Cette grille n’a pas de solution. Vérifiez les chiffres saisis.',
      multiple: 'Cette grille a plusieurs solutions. L’une d’elles est affichée ci-dessous.',
      solved: 'Résolue. Voici la solution et les étapes.',
      solutionHeading: 'Solution',
      stepsHeading: 'Étapes',
      searchStep: '{count, plural, one {La case restante a été remplie} other {Les # cases restantes ont été remplies}} par recherche, faute de technique de la liste applicable.',
      stepPlace: '{technique} : ligne {row}, colonne {col}, placez {digit}.',
      stepEliminate: '{technique} : retirez {digits} de {cells}.',
      stepCount: '{count, plural, one {# étape} other {# étapes}}',
      showAll: 'Afficher toutes les étapes',
      showFewer: 'Afficher moins d’étapes',
      given: 'Donné',
      found: 'Trouvé',
      cellsList: 'L{row}C{col}',
    },
  },
  printable: {
    title: 'Sudoku à imprimer – Grilles gratuites | Sudoku Toki',
    description:
      'Imprimez des grilles de sudoku gratuites, de tous niveaux. Choisissez la difficulté et le nombre de grilles par page, avec les solutions à part.',
    h1: 'Sudoku à imprimer',
    lead: 'Sudoku à imprimer en quatre niveaux : choisissez un niveau, le nombre de grilles voulu et imprimez une feuille bien nette.',
    intro: [
      'Chaque feuille est mise en page pour le papier A4 comme pour le format US Letter, avec de grandes grilles très contrastées. Cochez l’option des solutions pour imprimer une page de corrigés après les grilles.',
    ],
    labels: {
      difficulty: 'Difficulté',
      count: 'Nombre de grilles',
      solutions: 'Ajouter la page des solutions',
      generate: 'Créer la feuille',
      print: 'Imprimer',
      loading: 'Chargement des grilles…',
      error: 'Impossible de charger les grilles. Vérifiez votre connexion et réessayez.',
      puzzleTitle: 'Grille {number}',
      solutionsTitle: 'Solutions',
      sheetHeading: '{site} · {difficulty}',
      gridLabel: 'Grille de Sudoku {number}',
    },
  },
  about: {
    title: 'À propos de Sudoku Toki | Sudoku Toki',
    description: 'Pourquoi Sudoku Toki existe, comment ses grilles sont créées et notées, et ce que le site fait (et ne fait pas) de vos données.',
    h1: 'À propos de Sudoku Toki',
    sections: [
      {
        heading: 'Ce qu’est ce site',
        paragraphs: [
          'Sudoku Toki est un site de Sudoku rapide et gratuit. Il n’a ni compte, ni fenêtre intempestive, ni attente pour charger une grille. Tout s’exécute dans votre navigateur, et les pages sont de simples fichiers statiques.',
        ],
      },
      {
        heading: 'Comment les grilles sont créées',
        paragraphs: [
          'Chaque grille a été générée à l’avance par un programme qui retire les chiffres d’une grille complète un à un, et ne conserve un retrait que si la grille garde exactement une solution. Un second programme la note ensuite en la résolvant comme le ferait une personne, et retient la technique la plus difficile dont il a eu besoin.',
          'C’est pourquoi le niveau d’une grille vous indique ce qu’il faudra savoir faire, et pas seulement combien de chiffres figurent au départ. La bibliothèque compte deux mille grilles pour chacun des quatre niveaux.',
        ],
      },
      {
        heading: 'Langues et accessibilité',
        paragraphs: [
          'Le site est proposé dans un nombre croissant de langues, chaque version étant rédigée pour ses lecteurs plutôt que traduite mot à mot. La grille se joue entièrement au clavier, et chaque case annonce sa ligne, sa colonne et sa valeur aux lecteurs d’écran.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Politique de confidentialité | Sudoku Toki',
    description: 'Comment Sudoku Toki traite les données : ce qui reste sur votre appareil, le fonctionnement des publicités Google AdSense et des cookies, et vos choix.',
    h1: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : 1er décembre 2026',
    sections: [
      {
        heading: 'En bref',
        paragraphs: [
          'Sudoku Toki n’a pas de comptes et ne demande jamais d’informations personnelles, et vos parties restent dans votre navigateur. Pour que le site reste gratuit, nous affichons des publicités Google AdSense et utilisons Google Tag Manager pour mesurer l’utilisation de façon anonyme. Ces services de Google peuvent utiliser des cookies et des technologies similaires, comme expliqué ci-dessous.',
        ],
      },
      {
        heading: 'Ce qui est stocké sur votre appareil',
        paragraphs: [
          'Pour enregistrer votre partie et vos statistiques, le site utilise le stockage local de votre navigateur. Il s’agit de votre grille en cours, de vos notes, du chrono, de vos records, du nombre de victoires, de votre série quotidienne et de votre choix de thème. Ces données ne quittent jamais votre appareil, et vous pouvez les effacer à tout moment en supprimant les données du site dans votre navigateur.',
          'Si votre navigateur bloque le stockage local, le jeu fonctionne quand même, mais la progression est perdue à la fermeture de la page.',
        ],
      },
      {
        heading: 'Utilisation hors ligne',
        paragraphs: [
          'Le site peut être installé comme une application. Pour cela, votre navigateur conserve dans son cache une copie des pages et des fichiers de grilles que vous avez ouverts, afin qu’ils fonctionnent sans connexion.',
        ],
      },
      {
        heading: 'Hébergement',
        paragraphs: [
          'Le site est hébergé sur Vercel. Comme tout hébergeur, Vercel traite des données techniques de requête, comme les adresses IP, pour acheminer et protéger le site. Cela relève de la politique de confidentialité propre à Vercel, et nous n’utilisons pas ces informations.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Page introuvable | Sudoku Toki',
    description: 'La page que vous cherchiez n’existe pas.',
    h1: 'Page introuvable',
    text: 'Nous n’avons pas trouvé cette page. Elle a peut-être été déplacée, ou l’adresse contient une faute de frappe.',
    link: 'Jouer au Sudoku à la place',
  },
  strategyIndex: {
    title: 'Stratégies de Sudoku – Techniques expliquées | Sudoku Toki',
    description:
      'Apprenez toutes les techniques de Sudoku, du singleton nu à l’espadon. Des guides pas à pas avec schémas, classés du niveau facile au niveau expert.',
    h1: 'Stratégies de Sudoku',
    lead: 'Dix techniques, de la première que tout joueur apprend aux motifs sur lesquels s’appuient les experts. Chaque guide comprend un schéma et un exemple détaillé.',
    levelHeadings: {
      easy: 'Techniques faciles',
      medium: 'Techniques de niveau moyen',
      hard: 'Techniques difficiles',
      expert: 'Techniques expertes',
    },
  },
};
