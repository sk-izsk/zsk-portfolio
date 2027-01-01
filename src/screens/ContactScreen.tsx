import { ContactForm } from '@components/contact/ContactForm'
import { ContactLinks } from '@components/contact/ContactLinks'
import * as styles from '@components/contact/contact.css'
import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import React from 'react'

const ContactScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen
      title={t('contact.title')}
      seoTitle={t('contact.seoTitle')}
      eyebrow={t('contact.eyebrow')}
      description={t('contact.seoDescription')}
      path="/contact"
    >
      <div className={styles.layoutGrid}>
        <ContactLinks />
        <ContactForm />
      </div>
    </Screen>
  )
}

export default ContactScreen
