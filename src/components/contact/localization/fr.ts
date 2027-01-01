export const contactFr = {
  title: 'Sonnez à la porte',
  seoTitle: 'Contact',
  seoDescription:
    'Contactez Zeeshan, ingénieur frontend senior à Montréal : courriel, LinkedIn, GitHub, son blogue ou un message. Ouvert au télétravail et à déménager partout au Canada.',
  intro:
    'Je cherche un poste senior en frontend, full-stack ou en ingénierie IA. Je peux travailler à distance pour des équipes au Canada, aux États-Unis ou ailleurs, ou déménager dans n’importe quelle ville canadienne.',
  copy: 'Copier le courriel',
  copied: 'Courriel copié',
  copyFailed: 'Échec de la copie',
  resume: 'Voir mon CV',
  availability: 'Disponibilité',
  availabilityValues: {
    fullTime: 'Temps plein',
    remote: 'À distance',
    hybrid: 'Hybride',
    onsite: 'Sur place',
  },
  form: {
    label: 'Formulaire de contact',
    name: 'Votre nom',
    email: 'Votre courriel',
    message: 'Message',
    send: 'Envoyer le message',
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
      sent: 'Votre message est en route. Je vous répondrai par courriel.',
      failed: 'Le message n’est pas parti. Écrivez plutôt à {{email}}.',
    },
  },
} as const
