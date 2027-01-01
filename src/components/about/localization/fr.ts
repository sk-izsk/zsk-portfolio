export const aboutFr = {
  title: 'À propos',
  seoDescription:
    'Le travail de Zeeshan, ingénieur frontend senior : sept problèmes réglés chez SwiftConnect à essayer vous-même, son parcours depuis 2017, ses compétences et sa formation.',
  invite: 'Prenez l’ascenseur jusqu’à mes débuts.',
  services: 'Ce que je fais',
  skills: 'Compétences',
  education: 'Formation',
  improvements: {
    title: 'Ce qui a changé après mes corrections',
    problem: 'Problème',
    before: 'Avant',
    now: 'Maintenant',
  },
  work: {
    period: '{{from}} à {{to}}',
    since: 'depuis {{from}}',
    periodWithLength: '{{period}}, {{length}}',
  },
  fixes: {
    title: 'Quelques problèmes que j’ai réglés',
    intro:
      'Ils viennent de mes années chez SwiftConnect. Chacun est une petite copie qui fonctionne, alors ouvrez-la et essayez-la.',
    forms: {
      title: 'Des formulaires qui se redessinaient',
      result: 'Une touche, un champ',
      problem:
        'Les grands formulaires redessinaient tous les champs à chaque touche. J’ai donné à chaque champ son propre abonnement, alors seul celui que vous touchez change.',
      more: 'L’équipe a repris cette méthode pour les formulaires complexes, sur le web et le mobile. Tapez dans un des formulaires pour comparer.',
      before: 'Champs redessinés avant',
      after: 'Champs redessinés après',
      fields: {
        firstName: 'Prénom',
        lastName: 'Nom',
        company: 'Entreprise',
        floor: 'Étage',
        badge: 'Numéro de badge',
        role: 'Rôle',
        startDate: 'Date de début',
        email: 'Courriel',
      },
    },
    library: {
      title: '3 copies de chaque bouton',
      result: 'Une bibliothèque, environ deux tiers de code en double en moins',
      problem:
        '3 applications web gardaient chacune leur copie de la même interface, donc chaque changement était fait 3 fois. J’ai créé une bibliothèque partagée à partir de zéro.',
      more: 'Une quatrième application l’a utilisée dès le premier jour. Les deux tiers sont mon estimation.',
      copies: '3 copies',
      one: 'Une bibliothèque',
      pick: 'Choisissez une couleur de bouton',
      colours: { green: 'Vert', purple: 'Violet', orange: 'Orange' },
      apps: { app1: 'Application 1', app2: 'Application 2', app3: 'Application 3' },
      save: 'Enregistrer',
      updated: {
        0: 'Rien n’a encore changé.',
        1: '1 application sur 3 est à jour. Il en reste deux à faire à la main.',
        3: 'Les 3 applications sont à jour en même temps.',
      },
    },
    uploads: {
      title: 'De gros fichiers qui pouvaient bloquer la page',
      result: 'Des fichiers lus en arrière-plan',
      problem:
        'Les clients envoient des listes de contacts allant jusqu’à 5 Mo. Les lire dans la page peut tout arrêter, alors j’ai confié ce travail à un processus en arrière-plan dès le départ.',
      more: 'Cette démo lit 20 gros fichiers de suite et mesure le blocage sur votre appareil.',
      freeze: 'Plus long blocage',
      onPage: 'Lire dans la page',
      inBackground: 'Lire en arrière-plan',
      status: {
        idle: 'Appuyez et regardez la balle.',
        reading: 'Lecture…',
        done: '{{rows}} lignes lues.',
        blocked: 'Ce navigateur a bloqué l’arrière-plan.',
      },
    },
    tables: {
      title: 'Des tableaux trop longs à charger',
      result: 'Des milliers de lignes, une douzaine dans la page',
      problem: 'La liste semble complète, mais seules les lignes visibles existent.',
      more: 'J’ai utilisé cette technique sur les plus gros tableaux de SwiftConnect.',
      rows: 'Lignes qui existent en ce moment',
      label: 'Une liste de 10 000 visites',
      visit: 'Visite {{number}}',
      places: {
        reception: 'Accueil',
        dock: 'Quai',
        floor: 'Étage 3',
        server: 'Salle des serveurs',
        garage: 'Garage',
        roof: 'Terrasse',
      },
    },
    sessions: {
      title: 'Déconnectés tous les jours',
      result: 'Des sessions qui durent pendant le travail',
      problem:
        'Les clients étaient déconnectés une fois par jour. Maintenant, la session se renouvelle tant qu’ils sont actifs et se termine quand ils s’en vont.',
      more: 'Ne bougez plus pour la voir expirer. Ici, quinze minutes durent quinze secondes.',
      signedIn: 'Connecté',
      signedOut: 'Déconnecté en sécurité',
      renewals: 'Renouvellements : {{count}}',
      signIn: 'Se reconnecter',
    },
    emails: {
      title: 'Une faute obligeait à recommencer',
      result: 'Un design que j’ai remis en question, puis refait',
      problem:
        'Le premier design permettait d’ajouter plusieurs courriels, mais pas de les modifier. Je l’ai signalé, j’ai créé une démo, puis j’ai livré la version modifiable quand des clients ont rapporté le même problème.',
      more: 'Les deux courriels ont une faute. Essayez de la corriger de chaque côté.',
      before: 'Le premier design',
      after: 'Ce qui a été livré',
      email: 'Courriel',
      delete: 'Supprimer',
    },
    errors: {
      title: 'Des journaux que seuls les ingénieurs lisaient',
      result: 'Le soutien n’attend plus une traduction',
      problem:
        'Le soutien devait demander à un ingénieur ce que chaque journal voulait dire. En équipe, j’ai créé l’écran qui montre clairement ce qui a échoué, et des alertes Slack.',
      more: 'Ce sont des données d’exemple.',
      raw: 'Journal brut',
      plain: 'Ce que voit le soutien',
      message: 'Le badge 4471 n’a pas été attribué',
      advice:
        'Une autre personne utilise déjà ce numéro. Nous avons essayé 3 fois. Donnez un nouveau numéro à cette personne.',
    },
  },
} as const
