/**
 * Pages juridiques et de contact, ainsi que les sections publicité et consentement de la politique de confidentialité.
 * `{email}` et `{site}` sont renseignés par les vues à partir de src/config.ts.
 */
export const legal = {
  /** Sections ajoutées à la politique de confidentialité après celles sur le stockage local. */
  privacy: {
    sections: [
      {
        heading: 'Publicité (Google AdSense)',
        paragraphs: [
          'Pour que le site reste gratuit, nous affichons des publicités diffusées par Google AdSense. Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction de vos visites précédentes sur ce site et sur d’autres sites.',
          'L’utilisation de cookies publicitaires par Google, notamment le cookie DoubleClick DART, lui permet, ainsi qu’à ses partenaires, de vous proposer des annonces en fonction de votre visite sur ce site et sur d’autres sites d’Internet. D’autres régies publicitaires et fournisseurs tiers qui diffusent des annonces via AdSense peuvent aussi déposer des cookies ou lire des identifiants depuis votre navigateur. Nous ne les contrôlons pas, et leurs propres politiques de confidentialité s’appliquent.',
          'Vous pouvez refuser la publicité personnalisée dans les paramètres des annonces de Google (adssettings.google.com) ou sur www.aboutads.info. Vous pouvez consulter la façon dont Google utilise les données des sites qui recourent à ses services sur policies.google.com/technologies/partner-sites.',
        ],
      },
      {
        heading: 'Publicité (Adsterra)',
        paragraphs: [
          'Sur certaines pages, nous affichons aussi des publicités d’Adsterra, un réseau publicitaire. Adsterra et ses partenaires peuvent déposer des cookies ou lire des identifiants dans votre navigateur pour diffuser et mesurer les publicités. Nous ne les contrôlons pas, et leurs propres politiques de confidentialité s’appliquent (voir adsterra.com/privacy-policy).',
          'Les publicités d’Adsterra ne sont chargées que pour les visiteurs situés hors d’Europe ; en Europe, seulement si les paramètres de consentement de votre navigateur l’autorisent. L’espace Enfants ne les charge jamais. Certaines pages contiennent aussi un lien signalé « Lien sponsorisé » ; il n’ouvre la page d’un annonceur dans un nouvel onglet que si vous cliquez dessus.',
        ],
      },
      {
        heading: 'Mesure d’audience (Google Tag Manager)',
        paragraphs: [
          'Nous utilisons Google Tag Manager pour charger des balises de mesure. Elles enregistrent l’utilisation de façon agrégée, par exemple les pages consultées, le type d’appareil et la région approximative. Ces données sont traitées par Google selon sa propre politique de confidentialité, et nous les utilisons uniquement pour améliorer le site.',
        ],
      },
      {
        heading: 'Vos choix en matière de consentement',
        paragraphs: [
          'Si vous vous trouvez dans l’Espace économique européen, au Royaume-Uni ou en Suisse, un message de consentement vous demande votre accord avant l’utilisation de publicités personnalisées ou de cookies non essentiels. Vous pouvez modifier votre choix à tout moment grâce à l’option de paramètres de confidentialité qui accompagne ce message, ou en supprimant les cookies de ce site.',
        ],
      },
      {
        heading: 'Enfants',
        paragraphs: [
          'L’espace Enfants du site n’affiche aucune publicité et ne charge aucune balise de suivi. Nous ne collectons pas sciemment de données personnelles auprès d’enfants de moins de 13 ans.',
        ],
      },
      {
        heading: 'Vos droits et nous contacter',
        paragraphs: [
          'Selon votre lieu de résidence, vous pouvez avoir le droit de demander quelles données sont détenues à votre sujet, de les faire rectifier ou supprimer, et de vous opposer à leur utilisation. Comme nous ne détenons nous-mêmes aucune donnée personnelle, il vaut mieux adresser les demandes concernant les données publicitaires à Google, via les liens ci-dessus. Pour tout le reste, écrivez à {email}.',
          'Si cette politique change, la nouvelle version est publiée sur cette page avec une nouvelle date de « Dernière mise à jour ».',
        ],
      },
    ],
  },

  terms: {
    title: 'Conditions d’utilisation | Sudoku Toki',
    description: 'Les règles d’utilisation de Sudoku Toki : usage personnel, propriété intellectuelle, publicité, absence de garantie et contact.',
    h1: 'Conditions d’utilisation',
    updated: 'Dernière mise à jour : 1er décembre 2026',
    sections: [
      {
        heading: 'Acceptation des conditions',
        paragraphs: ['En utilisant {site}, vous acceptez ces conditions. Si vous n’êtes pas d’accord, merci de ne pas utiliser le site.'],
      },
      {
        heading: 'Utilisation du site',
        paragraphs: [
          'Le site est gratuit pour un usage personnel et non commercial. Merci de ne pas copier la bibliothèque de grilles en masse, de la revendre, de surcharger les serveurs ni de chercher à perturber le fonctionnement du site. Le widget intégrable peut être utilisé sur d’autres sites, comme décrit sur la page du widget.',
        ],
      },
      {
        heading: 'Propriété intellectuelle',
        paragraphs: [
          'Les textes, guides, schémas, le code et la collection de grilles de ce site appartiennent à {site}. Vous pouvez librement faire un lien vers n’importe quelle page et citer de courts passages avec un lien en retour. Tout autre usage requiert notre autorisation écrite.',
        ],
      },
      {
        heading: 'Publicité et tiers',
        paragraphs: [
          'Le site affiche de la publicité de Google AdSense et d’Adsterra, et peut renvoyer vers d’autres sites. Nous ne contrôlons pas le contenu des tiers, et un lien ou une publicité ne vaut pas recommandation. Consultez la politique de confidentialité pour savoir comment fonctionnent les publicités et les cookies.',
        ],
      },
      {
        heading: 'Absence de garantie',
        paragraphs: [
          'Le site est fourni « tel quel ». Nous nous efforçons de le garder exact et disponible, mais nous ne promettons pas qu’il fonctionnera sans interruption ni sans erreur. Vos parties et statistiques enregistrées se trouvent dans votre propre navigateur et peuvent être perdues si vous effacez ses données.',
        ],
      },
      {
        heading: 'Limitation de responsabilité',
        paragraphs: [
          'Dans la mesure permise par la loi, {site} n’est pas responsable des pertes ou dommages résultant de l’utilisation du site ou de l’impossibilité de l’utiliser.',
        ],
      },
      {
        heading: 'Modifications et contact',
        paragraphs: [
          'Nous pouvons mettre à jour ces conditions de temps à autre. La date ci-dessus indique la dernière version, et continuer à utiliser le site vaut acceptation. Vous pouvez envoyer vos questions sur ces conditions à {email}.',
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Avertissement | Sudoku Toki',
    description: 'Notes importantes sur Sudoku Toki : niveaux de difficulté, fiabilité du solveur et des indices, liens externes et publicité.',
    h1: 'Avertissement',
    updated: 'Dernière mise à jour : 1er décembre 2026',
    sections: [
      {
        heading: 'Pour se divertir et apprendre',
        paragraphs: ['{site} est conçu pour s’amuser et apprendre le Sudoku. Il ne constitue en aucun cas un conseil professionnel.'],
      },
      {
        heading: 'Niveaux de difficulté, indices et solveur',
        paragraphs: [
          'Le niveau d’une grille reflète les techniques de résolution qu’elle exige, pas la difficulté que vous ressentirez. Les indices, les explications et les résultats du solveur sont générés automatiquement. Nous les vérifions avec soin, mais nous ne pouvons pas promettre qu’ils sont exempts d’erreurs.',
        ],
      },
      {
        heading: 'Liens externes',
        paragraphs: [
          'Certaines pages renvoient vers d’autres sites. Nous ne sommes pas responsables de leur contenu ni de la manière dont ils traitent vos données, et un lien ne signifie pas que nous les recommandons.',
        ],
      },
      {
        heading: 'Publicité',
        paragraphs: [
          'Les publicités de ce site sont diffusées par Google, Adsterra et leurs partenaires. Leur présence ne vaut pas recommandation d’un produit ou d’un service, et nous ne choisissons pas les annonces que vous voyez.',
        ],
      },
      {
        heading: 'Questions',
        paragraphs: ['Si quelque chose n’est pas clair ici, écrivez à {email}.'],
      },
    ],
  },

  contact: {
    title: 'Contacter Sudoku Toki | Questions et avis',
    description: 'Contactez Sudoku Toki : envoyez par e-mail vos questions, corrections, retours sur les grilles ou demandes liées à la confidentialité.',
    h1: 'Nous contacter',
    lead: 'Questions, corrections, idées et demandes liées à la confidentialité sont toutes les bienvenues. {site} est géré par une petite équipe indépendante, et chaque message est lu.',
    emailLabel: 'E-mail',
    sections: [
      {
        heading: 'De quoi nous parler',
        paragraphs: [
          'Dites-nous si une grille vous semble erronée, si un indice n’a pas de sens, si une traduction pourrait être meilleure ou si vous souhaitez une fonctionnalité. En cas de problème avec le site, le nom de votre navigateur et de votre appareil nous aide à trouver la cause.',
        ],
      },
      {
        heading: 'Délai de réponse',
        paragraphs: ['Nous nous efforçons de répondre sous trois jours ouvrés.'],
      },
      {
        heading: 'Demandes sur la confidentialité et la publicité',
        paragraphs: [
          'Nous ne tenons ni compte ni profil personnel. Pour toute question sur vos données ou sur les publicités que vous voyez, lisez d’abord la politique de confidentialité, puis écrivez-nous si vous avez encore besoin d’aide.',
        ],
      },
    ],
    issues: 'Vous préférez signaler un problème publiquement ? Vous pouvez {link} sur la page de notre projet.',
    issuesLink: 'ouvrir un ticket',
  },
};
