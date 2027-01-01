import { ContactForm } from '@components/contact/ContactForm'
import { ContactIntro } from '@components/contact/ContactIntro'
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
      description={t('contact.seoDescription')}
      path="/contact"
    >
      <div className={styles.bell}>
        <ContactIntro />
        <ContactForm />
        <ContactLinks />
      </div>
    </Screen>
  )
}

export default ContactScreen
