export const contactFr = {
  title: 'Écrivez-moi',
  eyebrow: '05 / CONTACT',
  seoTitle: 'Contact',
  seoDescription:
    'Contactez Zeeshan, ingénieur frontend senior à Montréal\u00A0: courriel, appel, LinkedIn, GitHub ou message. Ouvert au télétravail et à déménager partout au Canada.',
  directTitle: 'Canaux directs',
  availability: 'Disponible à temps plein',
  profiles: 'Profils',
  resume: 'CV',
  copy: 'Copier le courriel',
  copied: 'Courriel copié',
  copyFailed: 'Échec de la copie',
  call: 'Réserver un appel',
  form: {
    title: 'Ou écrivez ici',
    intro:
      'Je cherche un poste senior en frontend, full-stack ou ingénierie IA. Je peux travailler à distance pour des équipes au Canada, aux États-Unis ou ailleurs, ou déménager dans n’importe quelle ville canadienne.',
    name: 'Votre nom',
    email: 'Votre courriel',
    message: 'Message',
    send: 'Envoyer',
    sent: 'Message envoyé',
    errors: {
      name: 'Veuillez entrer votre nom.',
      email: 'Veuillez entrer une adresse courriel complète, comme nom@exemple.com.',
      message: 'Veuillez écrire un message.',
      emailTemporary:
        'Cette adresse semble temporaire ou mal écrite. Veuillez utiliser votre courriel habituel.',
      emailUnknown:
        'Cette adresse ne peut pas recevoir de courriel. Veuillez vérifier la partie après le @.',
    },
    status: {
      sending: 'Envoi…',
      sent: 'Votre message est parti. Je vous répondrai par courriel.',
      failed: 'Le message n’est pas parti. Écrivez plutôt à {{email}}.',
    },
  },
} as const
