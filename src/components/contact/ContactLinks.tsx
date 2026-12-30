import { Button } from '@components/common/button/Button'
import { progressButton } from '@components/common/button/progressButton.css'
import { mail } from '@components/contact/contact.css'
import { useCopyText } from '@hooks/useCopyText'
import { useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { links } from '@styles/layout.css'
import React from 'react'

const CALL_URL = 'https://calendly.com/izsk/60min'
const SOCIALS = ['linkedin', 'github', 'blog', 'twitter', 'telegram', 'instagram'] as const
const COPY_LABELS = {
  idle: 'contact.copy',
  copied: 'contact.copied',
  failed: 'contact.copyFailed',
} as const

export const ContactLinks: React.FC = () => {
  const { t } = useTranslation()
  const contact = useContactInfo()
  const { status, copy } = useCopyText()

  if (!contact) {
    return null
  }

  return (
    <>
      <a className={mail} href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      <div className={links}>
        <Button
          className={progressButton}
          type="button"
          data-state={status === 'copied' ? 'done' : undefined}
          onClick={() => void copy(contact.email)}
        >
          {t(COPY_LABELS[status])}
        </Button>
        <a href={CALL_URL} target="_blank" rel="noopener">
          {t('contact.call')}
        </a>
        {SOCIALS.map((key) => (
          <a key={key} href={contact.social[key]?.url} target="_blank" rel="noopener me">
            {t(`common.links.${key}`)}
          </a>
        ))}
      </div>
    </>
  )
}
