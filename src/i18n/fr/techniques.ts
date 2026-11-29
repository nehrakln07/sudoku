export const techniques = {
  'naked-single': {
    name: 'Singleton nu',
    summary: 'Une case où un seul chiffre est encore possible.',
    title: 'Singleton nu – Technique de Sudoku expliquée | Sudoku Haven',
    description: 'Découvrez le singleton nu, la première technique du Sudoku : repérez une case qui n’admet qu’un seul chiffre, avec schéma et conseils.',
    intro: [
      'Un singleton nu est une case vide qui n’a plus qu’un seul candidat. Tous les autres chiffres figurent déjà dans sa ligne, sa colonne ou sa boîte : le chiffre restant n’a donc pas d’autre choix que d’y aller.',
      'C’est la technique la plus élémentaire du Sudoku, et celle que vous utiliserez le plus souvent.',
    ],
    steps: [
      'Choisissez une case vide et listez les chiffres déjà présents dans sa ligne, sa colonne et sa boîte.',
      'Barrez ces chiffres dans la liste de 1 à 9.',
      'Si un seul chiffre survit, inscrivez-le.',
      'Si vous préférez la vue « à la manière d’un ordinateur », remplissez d’abord les notes : une case qui ne contient qu’une note est un singleton nu.',
    ],
    example: {
      label: 'Grille où la case centrale voit tous les chiffres sauf le 7',
      caption: 'La case en surbrillance voit 1, 2 et 8 sur sa ligne, 3 et 4 sur sa colonne, 5, 6 et 9 dans sa boîte. Il ne reste que le 7.',
    },
    tips: [
      'Commencez par les cases situées là où une ligne, une colonne et une boîte sont presque pleines.',
      'Après chaque chiffre posé, examinez les cases liées : chacune vient peut-être de devenir un singleton nu.',
    ],
  },
  'hidden-single': {
    name: 'Singleton caché',
    summary: 'Un chiffre qui n’a qu’une seule case possible dans une ligne, une colonne ou une boîte.',
    title: 'Singleton caché – Technique de Sudoku expliquée | Sudoku Haven',
    description: 'Découvrez le singleton caché : trouvez l’unique case où un chiffre peut aller dans une ligne, une colonne ou une boîte, avec schéma et conseils.',
    intro: [
      'Un singleton caché est un chiffre qui ne peut aller que dans une seule case d’une ligne, d’une colonne ou d’une boîte, même si cette case a encore plusieurs candidats. Le chiffre se dissimule parmi les autres notes.',
      'Les singletons cachés forment la deuxième technique de base, et ils suffisent à venir à bout de la plupart des grilles faciles.',
    ],
    steps: [
      'Choisissez un chiffre, puis une boîte, une ligne ou une colonne qui ne le contient pas encore.',
      'Barrez toutes les cases qui voient déjà ce chiffre dans leur ligne ou leur colonne.',
      'S’il ne reste qu’une seule case vide, le chiffre y va.',
      'Recommencez avec les autres chiffres et les autres zones.',
    ],
    example: {
      label: 'Grille où seule la case en bas à droite de la boîte du haut à gauche peut contenir un 5',
      caption: 'Quatre 5 bloquent toutes les cases de la boîte en haut à gauche, sauf celle en surbrillance : le 5 doit donc s’y trouver.',
    },
    tips: [
      'Examinez d’abord les boîtes. Trois ou quatre exemplaires d’un chiffre laissent souvent une seule place libre dans une boîte.',
      'Servez-vous des notes. Un chiffre qui n’apparaît que dans les notes d’une seule case d’une zone est un singleton caché.',
    ],
  },
  'naked-pair': {
    name: 'Paire nue',
    summary: 'Deux cases d’une zone qui partagent les deux mêmes candidats.',
    title: 'Paire nue – Technique de Sudoku expliquée | Sudoku Haven',
    description: 'Découvrez la paire nue : deux cases aux deux mêmes candidats permettent d’éliminer ces chiffres ailleurs dans la zone. Schéma et conseils.',
    intro: [
      'Une paire nue est formée de deux cases d’une même ligne, colonne ou boîte qui contiennent exactement les deux mêmes candidats. Ces deux chiffres doivent occuper ces deux cases, ils ne peuvent donc aller nulle part ailleurs dans la zone.',
      'Vous pouvez alors effacer ces deux chiffres des notes de toutes les autres cases de la zone.',
    ],
    steps: [
      'Remplissez les notes d’une ligne, d’une colonne ou d’une boîte.',
      'Cherchez deux cases qui contiennent les deux mêmes chiffres, et rien d’autre.',
      'Retirez ces deux chiffres de toutes les autres cases de la zone.',
      'Vérifiez si une case n’a plus qu’un seul candidat.',
    ],
    example: {
      label: 'Ligne du haut avec deux cases portant les candidats 2 et 7, et une troisième case portant 2, 5 et 7',
      caption: 'Deux cases partagent les candidats 2 et 7. La troisième perd les deux et ne garde que le 5.',
    },
    tips: [
      'Les paires se repèrent plus facilement dans les zones qui comptent peu de cases vides.',
      'Le même principe vaut pour le triplet nu, présenté dans un guide à part.',
    ],
  },
  'pointing-pair': {
    name: 'Paire pointante',
    summary: 'Un chiffre cantonné à une seule ligne ou colonne à l’intérieur d’une boîte.',
    title: 'Paire pointante – Technique de Sudoku expliquée | Sudoku Haven',
    description: 'Découvrez les paires et triplets pointants : quand un chiffre d’une boîte est limité à une ligne, éliminez-le du reste de cette ligne.',
    intro: [
      'Une paire pointante apparaît quand tous les candidats d’un chiffre à l’intérieur d’une boîte se trouvent sur une même ligne ou une même colonne. Le chiffre doit tomber sur cette ligne dans la boîte : il ne peut donc pas figurer sur la même ligne en dehors de la boîte.',
      'Le même motif avec trois cases s’appelle un triplet pointant, et il fonctionne de la même façon.',
    ],
    steps: [
      'Choisissez une boîte et un chiffre qui n’y est pas encore placé.',
      'Vérifiez si tous ses candidats dans la boîte partagent une ligne ou une colonne.',
      'Si oui, retirez ce chiffre des autres cases de cette ligne ou colonne, hors de la boîte.',
      'Cherchez les singletons que cela fait apparaître.',
    ],
    example: {
      label: 'Boîte en haut à gauche où le chiffre 6 ne peut aller que sur la ligne du haut, avec le 6 barré ailleurs sur cette ligne',
      caption: 'Dans la boîte, le 6 ne peut aller que sur la première ligne. On l’élimine donc du reste de cette ligne.',
    },
    tips: [
      'Repérez les boîtes où deux lignes sont bloquées par le même chiffre.',
      'La réduction ligne-boîte est l’image inversée de cette technique.',
    ],
  },
  'box-line-reduction': {
    name: 'Réduction ligne-boîte',
    summary: 'Un chiffre d’une ligne ou d’une colonne confiné à une seule boîte.',
    title: 'Réduction ligne-boîte – Technique de Sudoku | Sudoku Haven',
    description: 'Découvrez la réduction ligne-boîte : quand un chiffre d’une ligne ou colonne est limité à une boîte, éliminez-le du reste de cette boîte.',
    intro: [
      'La réduction ligne-boîte (box-line reduction en anglais) fonctionne dans le sens inverse de la paire pointante. Si tous les candidats d’un chiffre dans une ligne ou une colonne se trouvent dans une seule boîte, ce chiffre est forcément dans cette boîte : on peut donc l’effacer des autres cases de la boîte.',
    ],
    steps: [
      'Choisissez une ligne ou une colonne et un chiffre qui n’y est pas encore placé.',
      'Vérifiez si toutes ses cases candidates se trouvent dans une seule boîte.',
      'Si oui, supprimez ce chiffre des cases de la boîte situées hors de la ligne.',
      'Cherchez les singletons qui apparaissent ensuite.',
    ],
    example: {
      label: 'Ligne du haut où le chiffre 4 ne peut aller que dans la première boîte, avec le 4 barré dans d’autres cases de cette boîte',
      caption: 'Sur la ligne du haut, le 4 ne peut se trouver que dans la première boîte. Les autres cases de cette boîte ne peuvent donc pas être un 4.',
    },
    tips: [
      'Les lignes et colonnes presque complètes sont les meilleurs endroits où chercher.',
      'Ensemble, la paire pointante et la réduction ligne-boîte forment les techniques d’intersection.',
    ],
  },
  'hidden-pair': {
    name: 'Paire cachée',
    summary: 'Deux chiffres qui ne tiennent que dans les deux mêmes cases d’une zone.',
    title: 'Paire cachée – Technique de Sudoku expliquée | Sudoku Haven',
    description: 'Découvrez la paire cachée : deux chiffres qui n’apparaissent que dans deux cases d’une zone permettent d’en effacer tous les autres candidats.',
    intro: [
      'Une paire cachée est formée de deux chiffres qui, dans une zone, ne peuvent aller que dans les deux mêmes cases. Ces cases doivent contenir ces deux chiffres : tous leurs autres candidats peuvent donc être supprimés.',
      'C’est le pendant de la paire nue : au lieu de deux cases ne portant que deux candidats, la paire se cache parmi des candidats supplémentaires.',
    ],
    steps: [
      'Remplissez les notes et choisissez une ligne, une colonne ou une boîte.',
      'Trouvez deux chiffres qui apparaissent chacun exactement dans les deux mêmes cases.',
      'Supprimez tous les autres candidats de ces deux cases.',
      'Vérifiez si le résultat révèle des singletons ou des paires.',
    ],
    example: {
      label: 'Ligne du haut où les chiffres 3 et 8 n’apparaissent que dans deux cases, dont les autres candidats sont barrés',
      caption: 'Les chiffres 3 et 8 ne figurent que dans deux cases de la ligne : ces cases ne gardent donc que 3 et 8.',
    },
    tips: [
      'Comptez combien de fois chaque chiffre apparaît dans une zone. Un chiffre présent deux fois est un candidat à la paire.',
      'Une paire cachée est souvent plus facile à trouver qu’un triplet nu.',
    ],
  },
  'naked-triple': {
    name: 'Triplet nu',
    summary: 'Trois cases d’une zone dont les candidats ne proviennent que de trois chiffres.',
    title: 'Triplet nu – Technique de Sudoku expliquée | Sudoku Haven',
    description: 'Découvrez le triplet nu : trois cases qui se partagent trois candidats permettent d’éliminer ces chiffres du reste de la zone. Schéma inclus.',
    intro: [
      'Un triplet nu est formé de trois cases d’une même zone dont les candidats, pris ensemble, ne représentent que trois chiffres. Chaque case n’a pas besoin de contenir les trois. Par exemple, les cases peuvent contenir 1/5, 5/9 et 1/9.',
      'Comme trois cases épuisent les trois chiffres, ceux-ci peuvent être retirés de toutes les autres cases de la zone.',
    ],
    steps: [
      'Trouvez trois cases d’une zone qui ont chacune deux ou trois candidats.',
      'Vérifiez que la réunion de leurs candidats compte exactement trois chiffres.',
      'Retirez ces trois chiffres de toutes les autres cases de la zone.',
      'Cherchez les singletons qui viennent d’apparaître.',
    ],
    example: {
      label: 'Ligne du haut avec trois cases portant des combinaisons de 1, 5 et 9, et deux autres cases qui perdent ces chiffres',
      caption: 'Trois cases n’utilisent que les chiffres 1, 5 et 9. Ces chiffres sont retirés des autres cases de la ligne.',
    },
    tips: [
      'Des ensembles comme 12, 23 et 13 forment un triplet, tout comme 123, 123 et 123.',
      'Cherchez toujours une paire d’abord : les triplets sont plus rares.',
    ],
  },
  'x-wing': {
    name: 'X-Wing',
    summary: 'Un rectangle formé par un chiffre sur deux lignes et deux colonnes.',
    title: 'X-Wing – Technique de Sudoku expliquée | Sudoku Haven',
    description: 'Découvrez le X-Wing : un chiffre limité aux deux mêmes colonnes dans deux lignes peut être éliminé du reste de ces colonnes.',
    intro: [
      'Un X-Wing concerne un seul chiffre et quatre cases qui dessinent un rectangle. Si, dans deux lignes, le chiffre ne peut aller que dans les deux mêmes colonnes, il occupera deux coins opposés du rectangle. Dans les deux cas, chacune de ces colonnes reçoit le chiffre dans l’une des deux lignes.',
      'Le chiffre peut donc être retiré de toutes les autres cases de ces deux colonnes. Le même raisonnement fonctionne en échangeant les lignes et les colonnes.',
    ],
    steps: [
      'Choisissez un chiffre et cherchez deux lignes où il n’a que deux cases candidates.',
      'Vérifiez que les deux lignes utilisent les deux mêmes colonnes.',
      'Retirez le chiffre de toutes les autres cases de ces deux colonnes.',
      'Essayez la même chose en prenant les colonnes comme lignes de base.',
    ],
    example: {
      label: 'Grille avec un rectangle de quatre cases portant le candidat 6 et trois autres cases dont le 6 est barré',
      caption: 'Le 6 occupe les deux mêmes colonnes dans deux lignes : c’est un X-Wing. Tous les autres 6 de ces colonnes sont éliminés.',
    },
    tips: [
      'Notez un seul chiffre sur toute la grille avant de chercher.',
      'Un X-Wing est un espadon de taille deux. L’espadon étend l’idée à trois lignes.',
    ],
  },
  'xy-wing': {
    name: 'XY-Wing',
    summary: 'Une case pivot et deux pinces qui forcent un chiffre commun à disparaître.',
    title: 'XY-Wing – Technique de Sudoku expliquée | Sudoku Haven',
    description: 'Découvrez le XY-Wing : un motif de trois cases à deux candidats chacune qui élimine un chiffre des cases voyant les deux pinces.',
    intro: [
      'Un XY-Wing utilise trois cases qui ont chacune exactement deux candidats. Le pivot contient X et Y. Une première pince, qui voit le pivot, contient X et Z. L’autre pince, qui voit aussi le pivot, contient Y et Z.',
      'Quel que soit le chiffre que prend le pivot, l’une des pinces devient Z. Toute case qui voit les deux pinces ne peut donc pas être Z.',
    ],
    steps: [
      'Trouvez une case qui a exactement deux candidats, X et Y : c’est le pivot.',
      'Trouvez une pince qui voit le pivot et contient X et un nouveau chiffre Z.',
      'Trouvez une seconde pince qui voit le pivot et contient Y et Z.',
      'Retirez Z de toutes les cases qui voient les deux pinces.',
    ],
    example: {
      label: 'Trois cases en surbrillance à deux candidats chacune, et une quatrième case dont le 3 est barré',
      caption: 'Le pivot contient 1 et 2, et les pinces contiennent 1 et 3, puis 2 et 3. Une case qui voit les deux pinces ne peut pas être un 3.',
    },
    tips: [
      'Cherchez d’abord les cases à deux candidats : ce sont les seuls pivots et pinces possibles.',
      'Vérifiez bien que les deux pinces voient le pivot. Toute la logique du motif repose sur cette vision.',
    ],
  },
  swordfish: {
    name: 'Espadon',
    summary: 'Un X-Wing étendu à trois lignes et trois colonnes.',
    title: 'Espadon – Technique de Sudoku expliquée | Sudoku Haven',
    description: 'Découvrez l’espadon (swordfish) : un motif sur trois lignes qui élimine un chiffre du reste de trois colonnes.',
    intro: [
      'L’espadon (swordfish en anglais) étend le X-Wing à trois lignes. Pour un chiffre donné, prenez trois lignes où il a deux ou trois candidats, tous situés dans les trois mêmes colonnes. Le chiffre doit occuper une case dans chaque ligne, et il utilisera donc les trois colonnes.',
      'Tout autre candidat de ce chiffre dans ces colonnes peut être retiré. Le motif fonctionne aussi en échangeant les lignes et les colonnes.',
    ],
    steps: [
      'Choisissez un chiffre et trouvez trois lignes où il a deux ou trois cases candidates.',
      'Vérifiez que toutes ces cases se trouvent dans les trois mêmes colonnes.',
      'Retirez le chiffre de toutes les autres cases de ces trois colonnes.',
      'Recommencez en prenant les colonnes comme lignes de base.',
    ],
    example: {
      label: 'Grille avec six candidats 4 répartis sur trois lignes et trois colonnes, et trois autres 4 barrés',
      caption: 'Trois lignes ne contiennent le 4 que dans les trois mêmes colonnes. Les autres 4 de ces colonnes sont éliminés.',
    },
    tips: [
      'Il n’est pas nécessaire que chaque ligne couvre les trois colonnes : une ligne peut n’en utiliser que deux.',
      'Si vous ne trouvez pas d’espadon, cherchez d’abord un X-Wing : il est bien plus fréquent.',
    ],
  },
};
