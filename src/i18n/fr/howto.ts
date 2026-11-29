export const howTo = {
  title: 'Règles du Sudoku – Comment jouer, exemples | Sudoku Haven',
  description:
    'Apprenez à jouer au Sudoku en quelques minutes : les règles, des exemples illustrés et une méthode simple pour trouver vos premiers chiffres.',
  h1: 'Comment jouer au Sudoku',
  lead: 'Le Sudoku n’a qu’une seule règle et ne demande aucun calcul. Voici tout ce qu’il faut savoir pour vous lancer.',
  howToName: 'Comment résoudre une grille de Sudoku',
  steps: [
    {
      name: 'Observez la grille',
      text: 'Une grille de Sudoku compte 81 cases réparties en neuf lignes, neuf colonnes et neuf boîtes de 3×3. Certaines cases contiennent déjà un chiffre : ce sont les indices de départ, et ils ne changent jamais.',
    },
    {
      name: 'Retenez l’unique règle',
      text: 'Chaque ligne, chaque colonne et chaque boîte doit contenir une seule fois chacun des chiffres de 1 à 9.',
    },
    {
      name: 'Repérez une case qui n’a qu’une possibilité',
      text: 'Choisissez une case vide et regardez les chiffres déjà présents dans sa ligne, sa colonne et sa boîte. S’il ne manque qu’un seul chiffre parmi les trois, c’est lui qui va dans la case.',
    },
    {
      name: 'Repérez un chiffre qui n’a qu’une place',
      text: 'Choisissez un chiffre, puis une ligne, une colonne ou une boîte. Si toutes les autres cases vides sont bloquées par un exemplaire de ce chiffre, il ne peut aller que dans la dernière case libre.',
    },
    {
      name: 'Passez aux notes quand les coups faciles s’épuisent',
      text: 'Inscrivez dans chaque case vide les chiffres possibles, sous forme de notes. Les motifs qui apparaissent dans ces notes permettent de barrer des candidats jusqu’à ce qu’un seul reste.',
    },
    {
      name: 'Vérifiez et terminez',
      text: 'Continuez jusqu’à ce que toutes les cases soient remplies. Si vous avez envie de deviner, c’est sans doute qu’un candidat a été oublié plus tôt : revérifiez vos notes.',
    },
  ],
  sectionsBefore: [
    {
      heading: 'Le but du jeu',
      paragraphs: [
        'Remplissez toute la grille de façon que chaque ligne, chaque colonne et chaque boîte de 3×3 contienne une fois les chiffres de 1 à 9. Ces chiffres ne sont que des symboles : aucun calcul n’est nécessaire. C’est un pur jeu de logique, et chaque grille de ce site possède une solution unique.',
      ],
    },
  ],
  rulesHeading: 'Les trois règles en images',
  rules: [
    {
      heading: 'Les lignes',
      text: 'Chacune des neuf lignes contient une fois les chiffres de 1 à 9. La ligne en surbrillance contient déjà 5, 3 et 7 : aucun d’eux ne peut réapparaître dans ses cases vides.',
      label: 'Grille de Sudoku avec la ligne du haut en surbrillance',
    },
    {
      heading: 'Les colonnes',
      text: 'Il en va de même pour chaque colonne. La colonne en surbrillance contient 5, 6, 8, 4 et 7, ce qui exclut ces chiffres pour ses autres cases.',
      label: 'Grille de Sudoku avec la colonne de gauche en surbrillance',
    },
    {
      heading: 'Les boîtes',
      text: 'Chaque boîte de 3×3 doit aussi contenir une fois chaque chiffre. La boîte en surbrillance renferme déjà 5, 3, 6, 9 et 8.',
      label: 'Grille de Sudoku avec la boîte en haut à gauche en surbrillance',
    },
  ],
  sectionsAfter: [
    {
      heading: 'Votre premier coup',
      paragraphs: [
        'Regardez la case centrale du schéma ci-dessous. Sa ligne, sa colonne et sa boîte contiennent à elles trois les chiffres 1, 2, 3, 4, 6, 7, 8 et 9. Seul le 5 manque : c’est donc un 5 qui va là. C’est un singleton nu, la première technique que tout joueur apprend.',
      ],
    },
  ],
  firstMove: {
    label: 'Grille de Sudoku avec la case centrale en surbrillance, sa ligne, sa colonne et sa boîte grisées',
    caption: 'Seul un 5 peut aller dans la case en surbrillance.',
  },
  tipsSection: {
    heading: 'Conseils pour débuter',
    paragraphs: [
      'Commencez par le chiffre le plus présent sur la grille : c’est lui qui bloque le plus de cases. Passez les chiffres en revue un par un et remplissez ce que ces blocages révèlent.',
      'Ne devinez pas. Chaque grille se résout par la logique, et le bouton Indice nomme la technique qui mène à la case suivante dès que vous voulez en apprendre une. Quand vous serez prêt à aller plus loin, les guides de stratégie présentent dix techniques, du niveau facile au niveau expert.',
    ],
  },
  faq: [
    {
      question: 'Faut-il être bon en maths pour jouer au Sudoku ?',
      answer: 'Non. Les chiffres pourraient aussi bien être des lettres ou des couleurs. Le Sudoku repose sur la logique et l’élimination, pas sur le calcul.',
    },
    {
      question: 'Peut-on deviner un chiffre ?',
      answer: 'Ce n’est jamais nécessaire. Une grille bien construite a une solution que le raisonnement seul permet d’atteindre, et un pari mène généralement à une contradiction plus tard.',
    },
    {
      question: 'Que sont les notes au crayon ?',
      answer: 'De petits chiffres inscrits dans une case, qui listent ceux qui peuvent encore s’y placer. Activez-les avec le bouton Notes ou la touche N.',
    },
    {
      question: 'Quel niveau choisir pour commencer ?',
      answer: 'Commencez par Facile. Quand les singletons vous paraîtront naturels, passez à Moyen, où vous rencontrerez les paires et les astuces ligne-boîte.',
    },
  ],
};
