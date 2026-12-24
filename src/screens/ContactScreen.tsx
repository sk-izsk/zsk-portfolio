import { ContactForm } from '@components/contact/ContactForm'
import { ContactLinks } from '@components/contact/ContactLinks'
import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import React from 'react'

const ContactScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen
      title={t('contact.title')}
      seoTitle={t('contact.seoTitle')}
      description={t('contact.seoDescription')}
      path="/contact"
    >
      <ContactLinks />
      <ContactForm />
    </Screen>
  )
}

export default ContactScreen
