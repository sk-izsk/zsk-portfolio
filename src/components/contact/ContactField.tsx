import * as styles from '@components/contact/contact.css'
import { useTranslation } from '@localization/localize'
import { field } from '@styles/layout.css'
import type { ContactError, ContactField as FieldName } from '@utils/contactForm'
import { CircleAlert } from 'lucide-react'
import React, { useId } from 'react'

interface ContactFieldProps {
  name: FieldName
  error: ContactError | undefined
  children: (props: {
    className: string
    name: FieldName
    required: true
    'aria-invalid': boolean
    'aria-describedby': string | undefined
  }) => React.ReactNode
}

export const ContactField: React.FC<ContactFieldProps> = ({ name, error, children }) => {
  const { t } = useTranslation()
  const errorId = useId()

  return (
    <div className={styles.fieldBlock}>
      <label className={styles.label}>
        {t(`contact.form.${name}`)}
        {children({
          className: field,
          name,
          required: true,
          'aria-invalid': Boolean(error),
          'aria-describedby': error ? errorId : undefined,
        })}
      </label>
      {error ? (
        <p id={errorId} className={styles.error}>
          <CircleAlert className={styles.errorIcon} size={18} aria-hidden="true" />
          <span>{t(`contact.form.errors.${error}`)}</span>
        </p>
      ) : null}
    </div>
  )
}
