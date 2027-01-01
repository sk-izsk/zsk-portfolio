export const contactEn = {
  title: 'Ring the bell',
  seoTitle: 'Contact',
  seoDescription:
    'Contact Zeeshan, senior frontend engineer in Montréal: email, LinkedIn, GitHub, his blog or a message. Open to remote roles and to moving anywhere in Canada.',
  intro:
    'I’m looking for a senior frontend, full-stack or AI engineering role. I can work remotely for teams in Canada, the US or anywhere else, or move to any city in Canada.',
  copy: 'Copy email',
  copied: 'Email copied',
  copyFailed: 'Copy failed',
  resume: 'Open my resume',
  availability: 'Availability',
  availabilityValues: {
    fullTime: 'Full time',
    remote: 'Remote',
    hybrid: 'Hybrid',
    onsite: 'Onsite',
  },
  form: {
    label: 'Contact form',
    name: 'Your name',
    email: 'Your email',
    message: 'Message',
    send: 'Send message',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a full email address, like name@example.com.',
      message: 'Please write a message.',
      emailTemporary: 'This address looks temporary or misspelled. Please use your usual email.',
      emailUnknown: 'This address can’t receive email. Please check the part after the @.',
    },
    status: {
      sending: 'Sending…',
      sent: 'Your message is on its way. I’ll reply by email.',
      failed: 'The message didn’t go through. Please write to {{email}} instead.',
    },
  },
} as const
