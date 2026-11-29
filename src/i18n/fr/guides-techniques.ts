/**
 * Guides détaillés, un par technique. Chaque fait décrit le fonctionnement de la technique ;
 * tous les chiffres de la page (fréquence dans nos grilles, exemple détaillé) sont calculés
 * à la construction du site à partir de la bibliothèque de grilles et ne sont jamais écrits à la main.
 */
export const techniqueGuides = {
  'naked-single': {
    title: 'Singleton nu au Sudoku : comment le repérer',
    description: 'Qu’est-ce qu’un singleton nu au Sudoku, comment en trouver un en quelques secondes, avec un exemple détaillé et les erreurs à éviter.',
    h1: 'Le singleton nu au Sudoku',
    definition:
      'Un singleton nu est une case vide du Sudoku qui n’a plus qu’un seul candidat, parce que tous les autres chiffres figurent déjà dans sa ligne, sa colonne ou sa boîte. Ce dernier chiffre doit forcément aller dans la case. C’est la technique la plus élémentaire du Sudoku, et celle qu’on emploie le plus souvent pour remplir une grille.',
    whenToUse: [
      'La grille est presque pleine autour d’une case, dont la ligne, la colonne et la boîte contiennent déjà plusieurs chiffres.',
      'Vous venez de poser un chiffre et vous voulez vérifier quelles cases voisines il a modifiées.',
      'Vous utilisez les notes et une case n’a plus qu’une seule note.',
      'Vous butez sur un motif plus difficile et vous n’avez pas refait de balayage des bases depuis un moment.',
    ],
    spot: [
      'Choisissez une case vide, de préférence une case dont la ligne, la colonne et la boîte sont déjà bien remplies.',
      'Listez les chiffres déjà présents dans sa ligne, puis ajoutez ceux de sa colonne et de sa boîte.',
      'Barrez ces chiffres dans la liste de 1 à 9.',
      'S’il ne reste qu’un seul chiffre, inscrivez-le. S’il en reste deux ou plus, passez à une autre case.',
      'Après avoir posé le chiffre, regardez les 20 cases qui partagent une ligne, une colonne ou une boîte avec lui. Chacune a peut-être perdu un candidat et est devenue un singleton nu.',
    ],
    why: [
      'Le Sudoku exige chaque chiffre une seule fois dans chaque ligne, colonne et boîte. Une case voit 20 autres cases : huit dans sa ligne, huit dans sa colonne et quatre de plus dans sa boîte qui ne sont ni dans la ligne ni dans la colonne. Tout chiffre présent parmi ces 20 cases est exclu pour la case.',
      'Quand huit chiffres différents sont exclus, le neuvième est la seule valeur permise. Il n’y a rien à comparer ni à deviner : la case est imposée par ce qui figure déjà sur la grille.',
      'Les singletons nus ne demandent aucune préparation : il suffit d’avoir la grille sous les yeux. Dans notre échelle de difficulté, ils sont tout en bas, car une grille facile n’exige jamais rien de plus difficile qu’un singleton nu ou caché.',
      'Quand vous repérez vite les singletons nus, la compétence suivante consiste à remarquer quand il n’en reste plus. C’est le moment d’activer les notes et de chercher des singletons cachés, puis des éliminations comme les paires.',
    ],
    facts: { cells: '1 case', effect: 'Place un chiffre' },
    compare:
      'Le singleton nu part d’une case et se demande quels chiffres elle peut encore accueillir. Le singleton caché part d’une zone et se demande quelle case peut encore accueillir un chiffre. Les deux regards trouvent le même type de coup forcé, mais dans des sens opposés : c’est pourquoi les bons joueurs alternent entre eux.',
    mistakes: [
      'Oublier un chiffre de la boîte. On balaie soigneusement la ligne et la colonne, et l’on néglige que la boîte exclut elle aussi des chiffres.',
      'Compter un chiffre qui n’est qu’une note. Seuls les chiffres posés excluent d’autres chiffres, jamais les notes.',
      'Poser un chiffre sans revérifier après un long balayage. Si la grille contient une erreur plus ancienne, un « singleton nu » peut être faux.',
      'S’arrêter après un seul chiffre posé. Chaque nouveau chiffre peut créer le prochain singleton nu dans une case voisine.',
    ],
    tips: [
      'Commencez par les cases de la boîte la plus remplie. Plus une boîte contient de chiffres, moins ses cases vides ont de candidats.',
      'Regardez chiffre par chiffre autant que case par case. Se demander où un 7 peut encore aller dans une boîte, c’est la vue du singleton caché, qui trouve des coups que la vue par case manque.',
      'Après avoir posé un chiffre, revérifiez tout de suite ses 20 cases liées au lieu de reprendre le balayage depuis le début. Les singletons nus arrivent souvent en chaîne.',
    ],
    faq: [
      {
        question: 'Quelle différence entre un singleton nu et un singleton caché ?',
        answer:
          'Un singleton nu est une case qui n’a plus qu’un seul candidat. Un singleton caché est un chiffre qui n’a qu’une seule case possible dans une ligne, une colonne ou une boîte, même si cette case a encore d’autres candidats. Les deux placent un chiffre, mais on les trouve en regardant des choses différentes : une case pour le singleton nu, une zone pour le singleton caché.',
      },
      {
        question: 'Faut-il des notes pour trouver des singletons nus ?',
        answer:
          'Non. On peut les trouver en parcourant dans sa tête la ligne, la colonne et la boîte d’une case. Les notes facilitent la tâche : une case qui n’a plus qu’une note est un singleton nu au premier coup d’œil, et l’option de notes automatiques du jeu les remplit pour vous.',
      },
      {
        question: 'Peut-on résoudre toute une grille avec les seuls singletons nus ?',
        answer:
          'Certaines grilles très faciles, oui. La plupart demandent aussi des singletons cachés, et les plus difficiles exigent des techniques d’élimination comme les paires. Nos grilles faciles sont conçues pour que les singletons suffisent toujours.',
      },
      {
        question: 'Pourquoi le solveur essaie-t-il d’abord les singletons nus ?',
        answer:
          'C’est le coup le plus simple et il ne demande jamais de notes. Un solveur qui prend toujours l’étape la plus simple disponible note une grille d’après la technique la plus difficile dont elle a vraiment besoin, et c’est ainsi que nous attribuons les niveaux de difficulté.',
      },
    ],
  },
  'hidden-single': {
    title: 'Singleton caché au Sudoku : technique expliquée',
    description: 'Comment trouver un singleton caché au Sudoku : l’unique case où un chiffre peut encore aller dans une ligne, une colonne ou une boîte, avec exemple.',
    h1: 'Le singleton caché au Sudoku',
    definition:
      'Un singleton caché est un chiffre qui ne peut aller que dans une seule case d’une ligne, d’une colonne ou d’une boîte, même si cette case a encore plusieurs candidats. Comme le chiffre doit figurer quelque part dans la zone, il va forcément dans cette case. Les singletons cachés débloquent la plupart des grilles faciles et beaucoup de grilles moyennes.',
    whenToUse: [
      'Une boîte, une ligne ou une colonne attend un chiffre dont plusieurs exemplaires se trouvent déjà ailleurs sur la grille.',
      'Le balayage des singletons nus ne trouve plus rien.',
      'Vous avez activé les notes et un chiffre n’apparaît que dans les notes d’une seule case d’une zone.',
      'Vous voulez un balayage rapide : choisissez un chiffre et cherchez-le dans les neuf boîtes.',
    ],
    spot: [
      'Choisissez un chiffre, par exemple le 5, et une boîte qui ne le contient pas encore.',
      'Repérez chaque 5 de la grille qui partage une ligne ou une colonne avec la boîte. Barrez ces lignes et ces colonnes à l’intérieur de la boîte.',
      'Barrez aussi toutes les cases de la boîte qui sont déjà remplies.',
      'S’il ne reste qu’une seule case vide, le 5 y va. S’il en reste deux ou plus, essayez une autre boîte ou un autre chiffre.',
      'Refaites le même balayage pour les lignes et les colonnes : il révèle des singletons cachés que les boîtes laissent passer.',
    ],
    why: [
      'Chaque zone doit contenir chaque chiffre exactement une fois. Si un chiffre est bloqué dans toutes les cases d’une zone sauf une, il ne reste qu’une seule façon de lui donner sa place dans la zone.',
      'La case peut sembler encombrée d’autres candidats, et c’est pourquoi le singleton est « caché ». Ces autres candidats n’ont aucune importance : dès que le chiffre est imposé à cet endroit, la case vaut ce chiffre.',
      'Les singletons cachés sont la principale raison pour laquelle les grilles faciles semblent simples. Certaines grilles faciles de cette bibliothèque ne peuvent pas être terminées avec les seuls singletons nus, mais les singletons nus et cachés ensemble les terminent toutes.',
      'La technique s’adapte aussi aux notes. Quand on résout avec des notes, un singleton caché apparaît comme un chiffre qui figure dans les notes d’une seule case d’une zone, et on peut le chercher méthodiquement, sans rien deviner.',
    ],
    facts: { cells: '1 case d’une ligne, d’une colonne ou d’une boîte', effect: 'Place un chiffre' },
    compare:
      'Le singleton nu part d’une case et constate qu’un seul chiffre y tient. Le singleton caché part d’une zone et constate qu’une seule case convient à un chiffre. Une case peut être un singleton caché tout en affichant cinq candidats, ce qu’un balayage de singletons nus ne signalerait jamais.',
    mistakes: [
      'Ne balayer que les boîtes. Les lignes et les colonnes cachent des singletons que la vue par boîte ne voit pas.',
      'Oublier qu’un chiffre posé bloque toute sa ligne et toute sa colonne dans la boîte, et pas seulement sa propre case.',
      'Considérer le balayage comme terminé après un seul chiffre. Des chiffres différents se cachent dans des zones différentes : examinez-les tous les neuf.',
      'Mal lire les notes. Un singleton caché exige que le chiffre soit absent des candidats de toutes les autres cases de la zone, pas seulement de vos notes.',
    ],
    tips: [
      'Balayez d’abord les boîtes. Une boîte entourée de trois ou quatre exemplaires d’un chiffre n’a généralement plus qu’une place libre pour lui.',
      'Prenez un chiffre à la fois et parcourez les neuf boîtes avant de passer au chiffre suivant. Les chiffres déjà très présents sur la grille sont les plus productifs.',
      'Si une ligne ou une colonne n’a plus qu’une case vide pour un chiffre, c’est aussi un singleton caché. Examinez les lignes quand le balayage des boîtes ne donne plus rien.',
    ],
    faq: [
      {
        question: 'Pourquoi parle-t-on de singleton caché ?',
        answer:
          'La case gagnante a encore plusieurs candidats : le bon chiffre est donc caché parmi eux. On ne le voit qu’en examinant la zone dans son ensemble et en constatant qu’aucune autre case ne peut accueillir ce chiffre.',
      },
      {
        question: 'Qu’est-ce qui est le plus facile à trouver, un singleton nu ou un singleton caché ?',
        answer:
          'La plupart des joueurs trouvent d’abord les singletons nus, car ils ne concernent qu’une case. Les singletons cachés demandent un peu plus de balayage, mais ils sont tout aussi fiables. Les joueurs expérimentés les cherchent d’abord dans les boîtes, car une boîte où trois ou quatre lignes et colonnes sont bloquées n’a souvent plus qu’une place libre.',
      },
      {
        question: 'Les singletons cachés apparaissent-ils dans les grilles difficiles ?',
        answer:
          'Oui. Tous les niveaux de difficulté en utilisent, car c’est le moyen le moins coûteux d’avancer une fois que la grille commence à se remplir. Dans notre bibliothèque, la part des grilles qui en ont besoin figure, niveau par niveau, dans le tableau de cette page.',
      },
      {
        question: 'Un singleton caché peut-il être faux ?',
        answer:
          'Pas si la grille est correcte. La technique ne fait que reformuler une règle du Sudoku. Si un singleton caché contredit autre chose, un chiffre posé plus tôt est erroné, et cette contradiction vous invite à revenir en arrière.',
      },
    ],
  },
  'naked-pair': {
    title: 'Paire nue au Sudoku : guide pas à pas',
    description: 'Découvrez la paire nue au Sudoku : deux cases qui partagent les deux mêmes candidats. Comment la repérer, avec un exemple détaillé et les erreurs à éviter.',
    h1: 'La paire nue au Sudoku',
    definition:
      'Une paire nue est formée de deux cases d’une même ligne, colonne ou boîte qui contiennent exactement les deux mêmes candidats, et rien d’autre. Ces deux chiffres doivent occuper ces deux cases : on peut donc les retirer de toutes les autres cases de la zone. Les paires nues sont la première technique d’élimination que la plupart des joueurs apprennent.',
    whenToUse: [
      'Les singletons ne donnent plus rien et vous avez rempli les notes de toute la grille.',
      'Une ligne, une colonne ou une boîte compte plusieurs cases vides, dont la plupart n’ont que deux ou trois candidats.',
      'Deux cases d’une zone affichent les deux mêmes chiffres, et rien d’autre.',
      'Une zone n’a plus que quelques cases vides : c’est là que les paires se voient le plus facilement.',
    ],
    spot: [
      'Remplissez tous les candidats des cases vides, ou activez les notes automatiques.',
      'Choisissez une ligne, une colonne ou une boîte et cherchez les cases qui n’ont que deux candidats.',
      'Trouvez deux de ces cases dans la même zone qui portent les deux mêmes chiffres, par exemple 3 et 8.',
      'Retirez ces deux chiffres des notes de toutes les autres cases de la zone.',
      'Vérifiez si une case est réduite à un seul candidat, et cherchez une nouvelle paire dans les zones voisines.',
    ],
    why: [
      'Deux cases qui ne peuvent contenir que les chiffres 3 et 8 vont épuiser ces deux chiffres à elles deux. L’une sera un 3 et l’autre un 8, même si l’on ne sait pas encore dans quel sens.',
      'La zone n’a besoin que d’un 3 et d’un 8, et la paire les a déjà réservés. Aucune autre case de la zone ne peut être un 3 ou un 8 : ces candidats peuvent donc être effacés sans risque.',
      'La paire nue est la première technique qui retire des candidats au lieu de placer un chiffre. Ce changement d’état d’esprit compte : à partir de là, progresser consiste généralement à réduire les notes jusqu’à ce qu’un singleton apparaisse.',
      'Elle introduit aussi l’idée qui sous-tend toutes les techniques de sous-ensembles. Si n cases d’une zone ne peuvent contenir à elles seules que n chiffres, ces chiffres appartiennent à ces cases. Le triplet nu et les sous-ensembles cachés reposent sur la même idée, à une autre taille.',
    ],
    facts: { cells: '2 cases d’une même ligne, colonne ou boîte', effect: 'Retire 2 chiffres du reste de la zone' },
    compare:
      'La paire nue se lit dans les notes : deux cases affichent les deux mêmes chiffres, et rien d’autre. La paire cachée en est l’image inversée : deux chiffres n’apparaissent que dans deux cases, mais ces cases portent aussi d’autres candidats. La paire nue retire des chiffres des autres cases ; la paire cachée retire des chiffres des cases de la paire elle-même.',
    mistakes: [
      'Appeler paire deux cases qui ne partagent qu’un seul chiffre. Les deux cases doivent contenir exactement les deux mêmes candidats.',
      'Inclure une case à trois candidats. Une case de paire en compte deux, pas un de plus, sinon il s’agit d’un autre motif.',
      'Retirer les chiffres des cases de la paire elle-même. L’élimination ne concerne que les autres cases de la zone.',
      'Appliquer la paire à deux zones qui semblent seulement alignées. Les cases doivent partager une ligne, une colonne ou une boîte.',
    ],
    tips: [
      'Cherchez d’abord dans les zones qui comptent le moins de cases vides. Les paires se voient le plus facilement quand il ne reste que quatre ou cinq cases.',
      'Repérez d’abord les cases à deux candidats et comparez chacune aux autres cases à deux candidats de sa ligne, de sa colonne et de sa boîte.',
      'Après chaque paire, examinez les cases que vous avez modifiées. Une paire nue laisse souvent un singleton derrière elle dans la même zone.',
    ],
    faq: [
      {
        question: 'Qu’est-ce qu’une paire nue au Sudoku ?',
        answer:
          'Ce sont deux cases d’une même ligne, colonne ou boîte dont les seuls candidats sont les deux mêmes chiffres. À elles deux, elles doivent épuiser ces deux chiffres : on peut donc les supprimer des autres cases de la zone.',
      },
      {
        question: 'Une paire nue peut-elle se trouver à la fois dans une boîte et dans une ligne ?',
        answer:
          'Oui. Si les deux cases sont dans la même boîte et sur la même ligne, la paire agit dans les deux zones, et vous pouvez retirer les deux chiffres du reste de la ligne comme du reste de la boîte.',
      },
      {
        question: 'Quelle différence entre une paire nue et une paire pointante ?',
        answer:
          'Une paire nue est formée de deux cases aux candidats identiques dans une même zone. Une paire pointante est un chiffre unique cantonné à une ligne à l’intérieur d’une boîte. Les noms se ressemblent, mais la logique diffère : l’une porte sur deux chiffres dans deux cases, l’autre sur un chiffre le long d’une ligne.',
      },
      {
        question: 'Faut-il des notes pour utiliser les paires nues ?',
        answer:
          'En pratique, oui. Les paires sont difficiles à voir sans les candidats écrits. Activez les notes ou les notes automatiques avant de les chercher.',
      },
    ],
  },
  'pointing-pair': {
    title: 'Paire pointante au Sudoku : technique expliquée',
    description: 'Paires et triplets pointants au Sudoku : quand un chiffre d’une boîte est limité à une ligne, retirez-le du reste de cette ligne. Exemple détaillé.',
    h1: 'La paire pointante au Sudoku',
    definition:
      'Une paire pointante est un chiffre dont les seuls candidats à l’intérieur d’une boîte se trouvent sur une même ligne ou une même colonne. Comme la boîte doit placer ce chiffre sur cette ligne, on peut le retirer du reste de la ligne en dehors de la boîte. Avec trois cases alignées, le même motif s’appelle un triplet pointant.',
    whenToUse: [
      'Les singletons sont épuisés et vous avez activé les notes sur la grille.',
      'Une boîte a un chiffre dont tous les candidats se trouvent sur une même ligne ou une même colonne de cette boîte.',
      'Une ligne ou une colonne qui traverse une boîte porte le même chiffre comme candidat dans beaucoup de cases, et vous soupçonnez que la boîte en est responsable.',
      'Vous voulez une élimination qui n’exige aucune paire de cases identiques.',
    ],
    spot: [
      'Choisissez une boîte et un chiffre qui n’y est pas encore placé.',
      'Marquez toutes les cases de la boîte où ce chiffre reste candidat.',
      'Vérifiez si toutes ces cases sont sur la même ligne ou la même colonne.',
      'Si oui, parcourez cette ligne en dehors de la boîte et retirez le chiffre de toutes les autres cases.',
      'Cherchez de nouveaux singletons dans les cases modifiées, puis recommencez avec les autres chiffres de la boîte.',
    ],
    why: [
      'La boîte doit contenir le chiffre quelque part, et toutes les places possibles sont sur une même ligne. Quelle que soit la case qui reçoit le chiffre, elle est donc sur cette ligne.',
      'La ligne n’a besoin que d’un seul exemplaire du chiffre, et c’est la boîte qui va le fournir. Toute autre case de la ligne en dehors de la boîte donnerait un second exemplaire : le chiffre y est donc impossible.',
      'Les paires pointantes et la réduction ligne-boîte s’appellent des techniques d’intersection parce qu’elles agissent là où une boîte et une ligne se croisent. Elles n’exigent aucune paire de cases identiques, seulement un chiffre coincé dans une zone de recoupement.',
      'Beaucoup de grilles moyennes s’arrêtent exactement là : les notes sont pleines, les singletons ont disparu et il n’existe aucune paire, mais un chiffre se trouve sur une seule ligne à l’intérieur d’une boîte. Le repérer est souvent le coup qui débloque le reste de la grille.',
    ],
    facts: { cells: '2 à 3 cases d’une boîte, alignées', effect: 'Retire 1 chiffre du reste de cette ligne' },
    compare:
      'La paire pointante et la réduction ligne-boîte sont les deux sens d’une même idée. Avec une paire pointante, la boîte cantonne un chiffre à une ligne et l’élimination se fait le long de la ligne, en dehors de la boîte. Avec la réduction ligne-boîte, la ligne cantonne un chiffre à une boîte et l’élimination se fait dans la boîte, en dehors de la ligne.',
    mistakes: [
      'Retirer le chiffre à l’intérieur de la boîte. L’élimination se fait sur la ligne, en dehors de la boîte, car le chiffre doit toujours figurer quelque part dans la boîte.',
      'Voir un motif quand les candidats sont sur deux lignes différentes. Toutes les cases de la boîte doivent partager la même ligne.',
      'Passer à côté d’une troisième case. Si une troisième case de la boîte contient aussi le chiffre, elle doit se trouver sur la même ligne, sinon le motif n’existe pas.',
      'L’utiliser avec un chiffre déjà placé dans la boîte. Un chiffre posé ne laisse aucun candidat sur lequel raisonner.',
    ],
    tips: [
      'Travaillez boîte par boîte, un chiffre à la fois. Pour chaque chiffre, marquez ses cases restantes dans la boîte et voyez si elles sont alignées.',
      'Une boîte qui n’a plus que deux ou trois cases pour un chiffre est le meilleur endroit où chercher.',
      'Quand une ligne ou une colonne est encombrée par les notes d’un même chiffre, regardez quelle boîte elle traverse. La cause est souvent une paire pointante dans cette boîte.',
    ],
    faq: [
      {
        question: 'Pourquoi parle-t-on de paire pointante ?',
        answer:
          'Les deux cases candidates de la boîte « pointent » le long de leur ligne ou de leur colonne commune. La ligne vers laquelle elles pointent est l’endroit où se fait l’élimination, en dehors de la boîte.',
      },
      {
        question: 'Un triplet pointant est-il différent d’une paire pointante ?',
        answer:
          'Seulement par le nombre de cases. Si trois cases de la boîte partagent une ligne, la logique est exactement la même. Nous traitons les deux comme une seule technique et l’appelons paire pointante.',
      },
      {
        question: 'Quel lien entre les paires pointantes et la réduction ligne-boîte ?',
        answer:
          'Ce sont des images inversées l’une de l’autre. Une paire pointante part d’une boîte et élimine le long d’une ligne. La réduction ligne-boîte part d’une ligne et élimine dans une boîte. On les regroupe souvent sous les noms de candidats bloqués ou d’élimination par intersection.',
      },
      {
        question: 'Faut-il des notes pour trouver une paire pointante ?',
        answer:
          'Les notes aident beaucoup. Sans elles, il faudrait garder en tête tous les candidats d’un chiffre dans toute la boîte. Avec les notes, vous voyez le chiffre aligné sur une seule ligne.',
      },
    ],
  },
  'box-line-reduction': {
    title: 'Réduction ligne-boîte au Sudoku : technique expliquée',
    description: 'La réduction ligne-boîte au Sudoku : quand un chiffre d’une ligne ou d’une colonne est cantonné à une boîte, retirez-le du reste de la boîte.',
    h1: 'La réduction ligne-boîte au Sudoku',
    definition:
      'La réduction ligne-boîte s’applique quand tous les candidats d’un chiffre dans une ligne ou une colonne se trouvent à l’intérieur d’une même boîte. La ligne doit placer son exemplaire du chiffre dans cette boîte : on peut donc le retirer des autres cases de la boîte. C’est l’image inversée de la paire pointante.',
    whenToUse: [
      'Vous avez activé les notes et les singletons comme les paires pointantes ne donnent plus de coup.',
      'Une boîte a de nombreux candidats pour un chiffre et vous soupçonnez qu’une ligne ou une colonne se réserve ce chiffre.',
      'Une ligne ou une colonne n’a plus que deux ou trois cases pour un chiffre, toutes dans une même boîte.',
      'Vous voulez désencombrer une boîte chargée sans chercher de paire de cases identiques.',
    ],
    spot: [
      'Choisissez une ligne ou une colonne et un chiffre qui n’y est pas encore placé.',
      'Marquez les cases de cette ligne où le chiffre reste candidat.',
      'Vérifiez si toutes ces cases se trouvent dans la même boîte.',
      'Si oui, retirez le chiffre de toutes les cases de cette boîte qui ne sont pas sur la ligne.',
      'Cherchez de nouveaux singletons dans les cases modifiées, puis recommencez avec les autres chiffres et les autres lignes.',
    ],
    why: [
      'La ligne a besoin d’un exemplaire du chiffre, et toutes les cases où il peut aller sont dans une seule boîte. L’exemplaire de la ligne sera donc dans cette boîte.',
      'Une boîte contient chaque chiffre exactement une fois. Si l’exemplaire de la ligne est déjà dans la boîte, aucune autre case de la boîte ne peut contenir ce chiffre. Ces candidats, dans le reste de la boîte, peuvent être barrés.',
      'La réduction ligne-boîte est la technique que la plupart des joueurs apprennent en second des deux, car elle regarde la grille du point de vue de la ligne. Elle est aussi fréquente que la paire pointante, et les deux ensemble débloquent de nombreuses grilles moyennes.',
      'Une bonne habitude consiste à les traiter comme une seule recherche. Pour chaque chiffre, vérifiez s’il est cantonné à une ligne à l’intérieur d’une boîte ou à une boîte à l’intérieur d’une ligne, et appliquez celle que vous trouvez.',
    ],
    facts: { cells: '2 à 3 cases d’une ligne ou d’une colonne, dans une même boîte', effect: 'Retire 1 chiffre du reste de la boîte' },
    compare:
      'Les deux techniques portent sur un chiffre cantonné à l’intersection d’une boîte et d’une ligne. La réduction ligne-boîte part de la ligne et nettoie la boîte. La paire pointante part de la boîte et nettoie la ligne. Si vous connaissez l’une, vous repérez l’autre en changeant la zone que vous examinez en premier.',
    mistakes: [
      'Nettoyer la ligne au lieu de la boîte. L’élimination se fait dans la boîte, dans les cases qui ne sont pas sur la ligne.',
      'Oublier que tous les candidats de la ligne doivent être dans une seule boîte. S’ils se répartissent sur deux boîtes, rien n’en découle.',
      'Lire le motif sur le mauvais chiffre. Chaque chiffre s’examine séparément, un à la fois.',
      'Ignorer le motif parce que les cases ne sont pas voisines. La réduction ligne-boîte fonctionne que les cases se touchent ou non.',
    ],
    tips: [
      'Choisissez une ligne ou une colonne et un chiffre, et demandez-vous combien de cases de la ligne peuvent encore le contenir. Deux ou trois cases, c’est l’idéal.',
      'Si ces cases sont toutes dans une même boîte, le motif est là. Notez quelles cases de la boîte ne sont pas sur la ligne.',
      'Examinez les lignes qui traversent une boîte aux notes nombreuses. Une boîte chargée a souvent une ligne qui la réduit.',
    ],
    faq: [
      {
        question: 'Qu’est-ce que la réduction ligne-boîte au Sudoku ?',
        answer:
          'C’est une technique où tous les candidats d’un chiffre dans une ligne ou une colonne sont dans une même boîte. La boîte est alors le seul endroit où la ligne peut placer le chiffre : on le retire donc du reste de la boîte.',
      },
      {
        question: 'La réduction ligne-boîte est-elle la même chose qu’une paire pointante ?',
        answer:
          'Non, mais elles sont très liées. Une paire pointante retire un chiffre d’une ligne en dehors d’une boîte. La réduction ligne-boîte retire un chiffre d’une boîte en dehors d’une ligne. Certains guides appellent les deux « candidats bloqués ».',
      },
      {
        question: 'Comment retenir dans quel sens ça fonctionne ?',
        answer:
          'Demandez-vous quelle zone cantonne le chiffre. Si une boîte le cantonne à une ligne, nettoyez le reste de la ligne. Si une ligne le cantonne à une boîte, nettoyez le reste de la boîte.',
      },
      {
        question: 'Pourquoi cette technique apparaît-elle dans les grilles moyennes ?',
        answer:
          'Elle demande des notes et un certain balayage, mais un seul chiffre à la fois et aucune paire assortie. Elle se situe donc un cran au-dessus des singletons et un cran en dessous des paires de cases aux candidats identiques, et c’est ainsi que nous la plaçons dans notre échelle de difficulté.',
      },
    ],
  },
  'hidden-pair': {
    title: 'Paire cachée au Sudoku : comment ça marche',
    description: 'Comment trouver une paire cachée au Sudoku : deux chiffres qui ne tiennent que dans deux cases d’une zone. Exemple détaillé et erreurs courantes.',
    h1: 'La paire cachée au Sudoku',
    definition:
      'Une paire cachée est formée de deux chiffres qui ne peuvent aller que dans les deux mêmes cases d’une ligne, d’une colonne ou d’une boîte. Ces deux cases doivent contenir ces deux chiffres : on peut donc retirer tous leurs autres candidats. On parle de paire cachée parce qu’elle est noyée parmi d’autres candidats dans les deux cases.',
    whenToUse: [
      'Vous avez activé les notes et il ne reste ni singleton, ni paire pointante, ni paire nue.',
      'Deux chiffres n’apparaissent que dans les notes de deux cases d’une zone, alors que ces cases affichent aussi d’autres chiffres.',
      'Une zone compte quelques cases vides et deux chiffres semblent revenir toujours aux mêmes endroits.',
      'Vous soupçonnez une paire nue, mais vous ne trouvez pas de cases identiques.',
    ],
    spot: [
      'Choisissez une ligne, une colonne ou une boîte qui compte plusieurs cases vides et remplissez tous les candidats.',
      'Pour chaque chiffre manquant dans la zone, comptez les cases de la zone qui l’affichent encore comme candidat.',
      'Cherchez deux chiffres qui n’apparaissent chacun que dans deux cases, et qui sont les deux mêmes cases.',
      'Dans ces deux cases, supprimez tous les candidats sauf les deux chiffres de la paire.',
      'Cherchez de nouveaux singletons ou de nouvelles paires dans les cases qui ont maintenant moins de candidats.',
    ],
    why: [
      'La zone a besoin d’un exemplaire de chacun des deux chiffres, et chaque chiffre n’a que les deux mêmes cases où aller. Une case prendra l’un des chiffres et l’autre case prendra l’autre.',
      'Les deux cases sont donc déjà réservées. Tout ce qu’elles listent d’autre ne pourra jamais y être placé : ces candidats en trop peuvent être retirés.',
      'Les paires cachées reflètent les paires nues, et dans une zone qui compte peu de cases vides les deux vues se complètent. Si la zone a six cases vides, une paire cachée parmi elles correspond à un quadruplet nu parmi les quatre autres, ce qui explique que la forme cachée soit souvent plus facile à voir dans une zone chargée.',
      'Nos grilles difficiles sont les premières à exiger cette technique, car elle demande des notes complètes et un comptage délibéré. S’exercer sur les positions d’entraînement est le moyen le plus rapide d’apprendre à quoi ressemble une paire cachée dans de vraies notes.',
    ],
    facts: { cells: '2 cases d’une même ligne, colonne ou boîte', effect: 'Retire les autres candidats de ces 2 cases' },
    compare:
      'La paire nue retire ses deux chiffres des autres cases de la zone. La paire cachée fait l’inverse : elle retire tout sauf la paire de ses deux propres cases. Une paire nue se voit facilement dès que les notes sont posées ; une paire cachée vous oblige à compter dans combien de cases apparaît chaque chiffre.',
    mistakes: [
      'Confondre une paire cachée et une paire nue. Regardez quelles cases portent des candidats en trop avant de décider où retirer des chiffres.',
      'Accepter deux chiffres qui ne partagent qu’une seule case. Les deux chiffres doivent être cantonnés aux deux mêmes cases.',
      'Retirer les chiffres de la paire du reste de la zone. L’élimination a lieu à l’intérieur des deux cases de la paire.',
      'Compter les cases à partir de notes périmées. Un seul candidat obsolète peut casser le motif ou en inventer un faux.',
    ],
    tips: [
      'Comptez, ne balayez pas. Pour chaque chiffre manquant dans une zone, comptez les cases qui l’affichent encore, et cherchez les chiffres qui n’apparaissent que dans deux cases.',
      'Deux chiffres de ce type qui partagent les deux mêmes cases forment la paire. Notez-les avant de commencer à supprimer.',
      'Retournez le problème si vous bloquez : une paire nue dans les autres cases de la zone signifie souvent une paire cachée dans les cases de la paire elle-même.',
    ],
    faq: [
      {
        question: 'En quoi une paire cachée diffère-t-elle d’une paire nue ?',
        answer:
          'Dans une paire nue, les deux cases n’affichent que deux candidats, et vous retirez ces chiffres ailleurs. Dans une paire cachée, les deux cases affichent aussi d’autres candidats, et vous retirez ces candidats en trop. Les paires cachées sont l’envers de la même logique.',
      },
      {
        question: 'Existe-t-il un singleton, une paire et un triplet cachés ?',
        answer:
          'Oui. Les sous-ensembles cachés existent pour des tailles de un à quatre. Le singleton caché est le cas de taille un, et une paire cachée demande deux chiffres cantonnés à deux cases. Nos guides couvrent le singleton caché et la paire cachée, ainsi que le singleton, la paire et le triplet nus.',
      },
      {
        question: 'Pourquoi une paire cachée est-elle plus difficile qu’une paire nue ?',
        answer:
          'Les cases d’une paire nue paraissent identiques au premier regard. Celles d’une paire cachée portent d’autres chiffres, et il faut compter où chaque chiffre peut aller. Ce comptage supplémentaire explique que nous la classions un cran plus haut.',
      },
      {
        question: 'Une paire cachée peut-elle apparaître dans une boîte, une ligne et une colonne ?',
        answer:
          'Elle vit dans la zone qui contient les deux cases. Si les deux cases partagent une ligne et une boîte, le motif vaut dans les deux zones, et l’une ou l’autre vue le trouvera.',
      },
    ],
  },
  'naked-triple': {
    title: 'Triplet nu au Sudoku : technique expliquée',
    description: 'Qu’est-ce qu’un triplet nu au Sudoku : trois cases qui partagent trois candidats. Comment en repérer un, avec un exemple détaillé.',
    h1: 'Le triplet nu au Sudoku',
    definition:
      'Un triplet nu est formé de trois cases d’une même ligne, colonne ou boîte dont les candidats réunis ne représentent que trois chiffres. Ces trois chiffres doivent occuper ces trois cases : on peut donc les retirer de toutes les autres cases de la zone. Il n’est pas nécessaire que chaque case contienne les trois chiffres.',
    whenToUse: [
      'Vous avez des notes complètes sur la grille et les paires ne donnent plus rien.',
      'Une zone contient plusieurs cases de deux ou trois candidats, tirés d’un petit ensemble de chiffres.',
      'Trois cases d’une zone ne mentionnent à elles trois que trois chiffres différents dans toutes leurs notes.',
      'Vous cherchez une élimination dans une zone chargée où il reste peu de cases vides.',
    ],
    spot: [
      'Choisissez une zone qui compte au moins cinq cases vides et remplissez tous les candidats.',
      'Listez les cases qui ont deux ou trois candidats.',
      'Cherchez trois de ces cases dont les candidats réunis ne forment que trois chiffres différents, par exemple 1/4, 4/7 et 1/4/7.',
      'Retirez ces trois chiffres de toutes les autres cases de la zone.',
      'Cherchez des singletons ou d’autres motifs dans les cases modifiées.',
    ],
    why: [
      'Trois cases qui ne peuvent contenir à elles trois que trois chiffres vont les employer tous. Il n’y a aucun chiffre de rechange : chaque chiffre atterrit donc dans l’une des trois cases.',
      'La zone a besoin d’un exemplaire de chacun de ces chiffres, et le triplet les a tous réservés. Les autres cases de la zone ne peuvent en contenir aucun.',
      'Le triplet nu est le point où les motifs de notes cessent d’être évidents. On ne peut plus chercher deux cases identiques ; il faut comparer plusieurs cases et voir que leurs notes viennent d’une petite réserve commune.',
      'C’est aussi la moins fréquente des techniques de sous-ensembles dans notre bibliothèque. La plupart des grilles qui exigent de l’élimination utilisent des paires et des intersections, et le triplet n’apparaît que lorsqu’une grille est conçue pour l’exiger.',
    ],
    facts: { cells: '3 cases d’une même ligne, colonne ou boîte', effect: 'Retire 3 chiffres du reste de la zone' },
    compare:
      'Le triplet nu est la version à trois cases de la paire nue. Il est plus difficile parce que les cases n’ont pas à être identiques : 1/4, 4/7 et 1/4/7 forment un triplet même si deux cases ne sont jamais pareilles. Cette forme plus souple est ce qui rend les triplets faciles à manquer.',
    mistakes: [
      'Exiger que chaque case contienne les trois chiffres. Un triplet valide demande seulement que les candidats réunis soient trois chiffres.',
      'Accepter quatre chiffres sur les trois cases. La réunion doit faire exactement trois chiffres.',
      'Oublier les cases de la zone qui sont hors du triplet. L’élimination s’applique à toutes.',
      'Chercher dans une zone presque vide. Les triplets sont utiles quand plusieurs cases n’ont déjà plus que peu de candidats.',
    ],
    tips: [
      'Cherchez les cases à deux ou trois candidats et regroupez celles qui puisent dans les trois mêmes chiffres.',
      'Écrivez les trois chiffres sur une feuille si nécessaire. Un triplet est facile à perdre de vue de tête.',
      'Examinez les zones de cinq cases vides ou plus. Une zone de quatre cases vides cacherait plutôt une paire ou un singleton.',
    ],
    faq: [
      {
        question: 'Chaque case d’un triplet nu doit-elle avoir trois candidats ?',
        answer:
          'Non. Une case peut avoir deux ou trois candidats, tant que les trois cases ensemble n’emploient que trois chiffres différents. Par exemple, des cases contenant 2/5, 5/9 et 2/9 forment un triplet valide.',
      },
      {
        question: 'Les triplets nus sont-ils fréquents ?',
        answer:
          'Dans notre bibliothèque, ils sont rares comparés aux paires et aux singletons. La part exacte des grilles qui en utilisent un figure dans le tableau de cette page.',
      },
      {
        question: 'Quelle différence entre un triplet nu et un triplet caché ?',
        answer:
          'Un triplet nu se lit dans les candidats de trois cases. Un triplet caché est formé de trois chiffres cantonnés à trois cases qui portent aussi d’autres candidats. Nous traitons la version nue ; la paire cachée en est la version cachée à deux cases.',
      },
      {
        question: 'Peut-on trouver un triplet nu sans notes ?',
        answer:
          'Concrètement, non. Le motif demande de connaître en même temps les candidats de plusieurs cases : écrivez-les ou utilisez les notes automatiques.',
      },
    ],
  },
  'x-wing': {
    title: 'X-Wing au Sudoku : règle et exemple détaillé',
    description: 'Comment fonctionne le X-Wing au Sudoku : un rectangle d’un chiffre sur deux lignes et deux colonnes. Exemple, comparaison avec l’espadon et FAQ.',
    h1: 'Le X-Wing au Sudoku',
    definition:
      'Un X-Wing est un motif sur un seul chiffre, réparti sur quatre cases qui forment un rectangle. Si le chiffre n’a que deux cases possibles dans chacune de deux lignes, et qu’elles partagent les deux mêmes colonnes, il occupe forcément des coins opposés. On peut alors le retirer du reste des deux colonnes.',
    whenToUse: [
      'Vous avez activé les notes et les techniques plus simples ne donnent plus de coup.',
      'Un chiffre n’apparaît que dans deux cases dans chacune de deux lignes, ou de deux colonnes.',
      'Les deux cases d’une ligne sont alignées sur les mêmes colonnes que les deux cases d’une autre ligne.',
      'Vous bloquez sur une grille difficile et cherchez une élimination qui ne repose pas sur des paires de cases.',
    ],
    spot: [
      'Choisissez un chiffre et examinez ses candidats ligne par ligne.',
      'Trouvez une ligne où le chiffre n’a que deux cases candidates. Notez leurs colonnes.',
      'Trouvez une seconde ligne où le chiffre n’a que deux candidats, dans ces deux mêmes colonnes.',
      'Les quatre cases forment un rectangle. Retirez le chiffre de toutes les autres cases de ces deux colonnes.',
      'Recommencez en prenant les colonnes comme lignes de base : cela retire le chiffre du reste des deux lignes.',
    ],
    why: [
      'Chacune des deux lignes de base a besoin d’un exemplaire du chiffre, placé dans l’une de ses deux cases. Il n’y a que deux façons de le faire sans mettre deux exemplaires dans la même colonne : le chiffre occupe l’une des diagonales du rectangle ou l’autre.',
      'Dans les deux cas, les deux colonnes reçoivent leur exemplaire du chiffre grâce au rectangle. Aucune autre case de ces colonnes ne peut le contenir : ces candidats sont retirés.',
      'Le X-Wing est la première technique qui agit sur toute la grille au lieu de rester à l’intérieur d’une zone. Les deux lignes peuvent être éloignées et les cases n’ont pas besoin de se toucher, ce qui le rend difficile à repérer à l’œil sur la grille et facile à trouver en listant les candidats.',
      'C’est aussi la porte d’entrée de la famille des poissons. Une fois le X-Wing compris, l’espadon est la même idée avec trois lignes, et la méduse avec quatre.',
    ],
    facts: { cells: '4 cases sur 2 lignes et 2 colonnes', effect: 'Retire 1 chiffre du reste de 2 lignes' },
    compare:
      'Le X-Wing est un espadon de taille deux. Un espadon utilise trois lignes et trois colonnes au lieu de deux, et ses lignes peuvent contenir chacune deux ou trois candidats. Il retire davantage de candidats quand il s’applique, mais il est bien plus difficile à voir et bien plus rare.',
    mistakes: [
      'Utiliser des lignes qui ont trois candidats. Chaque ligne de base doit avoir exactement deux candidats pour le chiffre.',
      'Utiliser des colonnes qui ne correspondent pas. Les deux lignes doivent avoir leurs deux candidats dans les deux mêmes colonnes.',
      'Retirer le chiffre des cases du rectangle lui-même. L’élimination se fait dans les autres cases des deux colonnes.',
      'Oublier la version transposée. Le même motif fonctionne avec les colonnes comme lignes de base et les lignes comme lignes de couverture.',
    ],
    tips: [
      'Prenez le chiffre qui a le moins de candidats restants sur la grille. Les motifs en poisson se voient plus facilement pour les chiffres presque tous placés.',
      'Listez, pour ce chiffre, les lignes où il n’a que deux candidats. Si deux de ces lignes utilisent les deux mêmes colonnes, vous avez un X-Wing.',
      'Faites de même avec les colonnes. Le motif est symétrique : il vaut la peine de vérifier les deux sens.',
    ],
    faq: [
      {
        question: 'Qu’est-ce qu’un X-Wing au Sudoku ?',
        answer:
          'Un X-Wing est un rectangle de quatre cases où un chiffre ne peut aller que dans deux cases de chacune de deux lignes, et ces cases partagent les deux mêmes colonnes. Le chiffre occupe des coins opposés : on le retire donc du reste des deux colonnes.',
      },
      {
        question: 'Pourquoi l’appelle-t-on X-Wing ?',
        answer:
          'Si l’on relie les deux diagonales possibles du rectangle, elles dessinent un X. Le chiffre occupe exactement l’une des deux diagonales.',
      },
      {
        question: 'Le X-Wing fonctionne-t-il avec des colonnes à la place des lignes ?',
        answer:
          'Oui. Si le chiffre a deux candidats dans chacune de deux colonnes et qu’ils partagent deux lignes, on retire le chiffre du reste de ces deux lignes.',
      },
      {
        question: 'Quelle différence entre un X-Wing et un espadon ?',
        answer:
          'Le X-Wing utilise deux lignes et deux colonnes. L’espadon utilise trois lignes et trois colonnes. La logique est la même, mais l’espadon est plus rare et plus difficile à repérer.',
      },
    ],
  },
  'xy-wing': {
    title: 'XY-Wing au Sudoku : comment le trouver',
    description: 'Comment fonctionne le XY-Wing au Sudoku : une case pivot et deux pinces qui chassent un chiffre commun. Exemple détaillé avec références de cases.',
    h1: 'Le XY-Wing au Sudoku',
    definition:
      'Un XY-Wing utilise trois cases qui n’ont chacune que deux candidats : un pivot portant les chiffres X et Y, et deux pinces qui voient le pivot et portent X avec Z et Y avec Z. L’une des pinces vaut forcément Z : on peut donc retirer Z de toute case qui voit les deux pinces.',
    whenToUse: [
      'Vous avez des notes complètes et de nombreuses cases à deux candidats exactement.',
      'Les singletons, les paires et les motifs en poisson ne donnent plus rien.',
      'Une case à deux candidats voit deux autres cases à deux candidats qui partagent chacune un chiffre avec elle.',
      'Vous voulez une élimination qui agit entre des zones différentes plutôt qu’à l’intérieur d’une seule ligne, colonne ou boîte.',
    ],
    spot: [
      'Listez les cases qui n’ont que deux candidats : ce sont les cases bivalentes.',
      'Choisissez-en une comme pivot, avec les candidats X et Y.',
      'Trouvez une case qui voit le pivot et porte X et Z, puis une autre qui voit le pivot et porte Y et Z, avec le même Z.',
      'Cherchez les cases qui voient les deux pinces et ont Z comme candidat.',
      'Retirez Z de ces cases. S’il n’y en a aucune, essayez un autre pivot.',
    ],
    why: [
      'Le pivot vaut X ou Y. S’il vaut X, la pince qui porte X et Z ne peut pas valoir X : elle vaut Z. S’il vaut Y, l’autre pince ne peut pas valoir Y : elle vaut Z.',
      'Dans les deux cas, l’une des pinces vaut Z. Une case qui voit les deux pinces verrait ce Z quelle que soit la valeur du pivot : elle ne peut donc pas valoir Z.',
      'Le XY-Wing est un raisonnement en trois maillons : le pivot vaut l’un ou l’autre chiffre, et chaque choix impose le même chiffre dans l’une des pinces. C’est le motif le plus simple où il faut raisonner sur ce qui doit être vrai dans chaque branche.',
      'Dans notre bibliothèque, le XY-Wing est la technique qui sépare le plus les grilles expertes des grilles difficiles. Apprendre à repérer vite les cases bivalentes est utile bien au-delà de ce seul motif.',
    ],
    facts: { cells: '3 cases : un pivot et 2 pinces', effect: 'Retire 1 chiffre des cases qui voient les deux pinces' },
    compare:
      'Le X-Wing repose sur un seul chiffre répété sur un rectangle. Le XY-Wing repose sur trois chiffres différents répartis sur trois cases, qui ne forment pas forcément un rectangle et ne partagent pas forcément une zone. Il n’exige que des cases bivalentes, ce qui le rend plus facile à trouver avec des notes complètes qu’un motif en poisson.',
    mistakes: [
      'Choisir des pinces qui ne voient pas le pivot. Chaque pince doit partager une ligne, une colonne ou une boîte avec le pivot.',
      'Utiliser des pinces dont le Z diffère. Les deux pinces doivent partager le même troisième chiffre.',
      'Retirer Z de cases qui ne voient qu’une seule pince. Une case doit voir les deux pinces pour perdre Z.',
      'Prendre une case à trois candidats comme pivot ou comme pince. Les trois cases doivent être bivalentes.',
    ],
    tips: [
      'Marquez chaque case qui n’a que deux candidats. Si vous utilisez les notes automatiques, ce sont les cases qui affichent deux petits chiffres.',
      'Pour chacune d’elles, regardez les cases à deux candidats qu’elle voit. Un bon pivot voit deux partenaires qui partagent chacun un chiffre avec lui et portent le même troisième chiffre.',
      'Examinez les cases qui voient les deux pinces. Seules celles-là perdent le chiffre commun.',
    ],
    faq: [
      {
        question: 'Qu’est-ce qu’un XY-Wing au Sudoku ?',
        answer:
          'C’est un motif de trois cases, avec un pivot bivalent et deux pinces bivalentes. Le pivot porte X et Y, une pince porte X et Z, l’autre porte Y et Z. L’une des pinces vaut forcément Z : on retire donc Z des cases qui voient les deux.',
      },
      {
        question: 'Qu’est-ce qu’un XYZ-Wing ?',
        answer:
          'Un XYZ-Wing est une variante où le pivot porte trois candidats, X, Y et Z, et où les pinces portent X avec Z et Y avec Z. On retire Z des cases qui voient le pivot et les deux pinces. Nos indices et nos niveaux de difficulté n’utilisent que le XY-Wing, et toutes les grilles du site se résolvent sans XYZ-Wing.',
      },
      {
        question: 'Un XY-Wing doit-il former un rectangle ?',
        answer:
          'Non. Il suffit que les trois cases se voient selon le schéma pivot-pinces. Elles peuvent se trouver dans des lignes, des colonnes et des boîtes différentes.',
      },
      {
        question: 'Pourquoi le XY-Wing est-il une technique d’expert ?',
        answer:
          'Il oblige à suivre trois chiffres différents sur trois cases de zones différentes. Il ne suit pas une seule ligne ou colonne, ce qui le rend plus difficile à remarquer. Nos grilles expertes sont celles qui en ont besoin.',
      },
    ],
  },
  swordfish: {
    title: 'Espadon au Sudoku : règle et exemple détaillé',
    description: 'L’espadon au Sudoku expliqué : un chiffre réparti sur trois lignes et trois colonnes. Exemple détaillé, comparaison avec le X-Wing et FAQ.',
    h1: 'L’espadon au Sudoku',
    definition:
      'Un espadon est un motif sur un seul chiffre, réparti sur trois lignes et trois colonnes. Si le chiffre n’a que deux ou trois cases possibles dans chacune de trois lignes, et que toutes ces cases tombent dans les trois mêmes colonnes, on peut le retirer du reste de ces colonnes. C’est le X-Wing étendu de deux lignes à trois.',
    whenToUse: [
      'Vous avez activé les notes et une recherche de X-Wing n’a rien donné.',
      'Un chiffre a deux ou trois cases candidates dans chacune de trois lignes.',
      'Les cases candidates de ces trois lignes tombent, à elles toutes, dans seulement trois colonnes.',
      'Vous travaillez sur une grille experte et toutes les techniques plus simples sont épuisées.',
    ],
    spot: [
      'Choisissez un chiffre et listez les colonnes de ses candidats dans chaque ligne.',
      'Sélectionnez les lignes où le chiffre a deux ou trois candidats.',
      'Trouvez trois de ces lignes dont les candidats, pris ensemble, ne tombent que dans trois colonnes.',
      'Retirez le chiffre de toutes les autres cases de ces trois colonnes.',
      'Recommencez en prenant les colonnes comme lignes de base : cela retire le chiffre du reste des trois lignes.',
    ],
    why: [
      'Chacune des trois lignes a besoin d’un exemplaire du chiffre, et les seules places restantes sont dans trois colonnes. Les trois lignes doivent employer les trois colonnes une fois chacune, sans en partager aucune, car une colonne ne peut contenir qu’un exemplaire du chiffre.',
      'Les trois colonnes reçoivent donc leur exemplaire du chiffre grâce à ces trois lignes. Aucune autre case de ces colonnes ne peut le contenir.',
      'L’espadon est rare en pratique : dans notre bibliothèque, c’est la moins fréquente des dix techniques, et seules les grilles expertes l’utilisent.',
      'Le raisonnement est le même que pour le X-Wing : les lignes de base épuisent les lignes de couverture, donc rien d’autre dans les lignes de couverture ne peut contenir le chiffre. Si cela devient clair, la taille supérieure n’est plus qu’une question de comptabilité.',
    ],
    facts: { cells: '6 à 9 cases sur 3 lignes et 3 colonnes', effect: 'Retire 1 chiffre du reste de 3 lignes' },
    compare:
      'L’espadon est la version à trois lignes du X-Wing. La logique est identique, mais les lignes peuvent contenir chacune deux ou trois candidats et n’ont pas à former un rectangle bien net : le motif est donc beaucoup plus difficile à voir. Il apparaît bien plus rarement et, quand il s’applique, il peut retirer plusieurs candidats d’un coup.',
    mistakes: [
      'Exiger trois candidats dans chaque ligne. Les lignes à deux ou à trois candidats conviennent, tant que la réunion des colonnes fait trois.',
      'Compter quatre colonnes. Si les candidats se répartissent sur quatre colonnes, il n’y a pas d’espadon.',
      'Retirer le chiffre des cases du motif lui-même. L’élimination se fait dans les autres cases des trois colonnes.',
      'Le chercher avant d’avoir vérifié les X-Wing, qui sont plus faciles et plus fréquents.',
    ],
    tips: [
      'Cherchez d’abord un X-Wing. Beaucoup de positions qui ressemblent à un espadon contiennent un poisson plus petit, plus facile à appliquer.',
      'Pour un chiffre, listez les colonnes candidates de chaque ligne et cherchez trois lignes dont les colonnes réunies ne couvrent que trois colonnes.',
      'N’oubliez pas que les lignes peuvent contenir chacune deux ou trois candidats. Un espadon n’a pas à utiliser les neuf cases.',
    ],
    faq: [
      {
        question: 'Qu’est-ce qu’un espadon au Sudoku ?',
        answer:
          'Un espadon est un motif en poisson sur un seul chiffre. Quand trois lignes ne contiennent le chiffre que dans les trois mêmes colonnes, on peut le retirer du reste de ces colonnes. Le même motif fonctionne avec les colonnes comme base et les lignes comme couverture.',
      },
      {
        question: 'En quoi un espadon diffère-t-il d’un X-Wing ?',
        answer:
          'Le X-Wing utilise deux lignes et deux colonnes. L’espadon en utilise trois de chaque. La logique est la même, mais l’espadon est plus grand, plus rare et plus difficile à voir.',
      },
      {
        question: 'Pourquoi l’appelle-t-on espadon ?',
        answer:
          'Le nom vient de la famille des motifs en poisson de la théorie du Sudoku. Le motif de taille deux est le X-Wing, celui de taille trois est l’espadon et celui de taille quatre est la méduse.',
      },
      {
        question: 'Quelle est la rareté de l’espadon dans nos grilles ?',
        answer:
          'C’est la plus rare de nos dix techniques. Le tableau de cette page indique exactement combien de grilles de chaque niveau l’utilisent, d’après la bibliothèque de grilles.',
      },
    ],
  },
};
