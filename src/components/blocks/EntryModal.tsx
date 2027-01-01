import type { BlogPost, Project } from '@app-types/portfolio'
import { EntryDetails } from '@components/blocks/EntryDetails'
import * as styles from '@components/blocks/entryModal.css'
import { useGrowFrom } from '@hooks/useGrowFrom'
import { useTranslation } from '@localization/localize'
import type { PropsWithChildren } from 'react'
import React, { useEffect, useId } from 'react'

export interface EntryModalProps extends PropsWithChildren {
  entry: Project | BlogPost
  isOpen: boolean
  // Asks for `isOpen` to turn false. `onClosed` follows once the window is gone.
  onClose: () => void
  onClosed: () => void
}

export const EntryModal: React.FC<EntryModalProps> = ({
  entry,
  isOpen,
  onClose,
  onClosed,
  children,
}) => {
  const { t } = useTranslation()
  const titleId = useId()
  const { dialogRef, lidRef } = useGrowFrom(isOpen, onClosed)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', closeOnEscape)

    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen, onClose])

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        // Only a click beside the panel lands on the dialog itself.
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <button className={styles.close} type="button" onClick={onClose}>
        {t('common.close')}
      </button>
      <div className={styles.body}>
        <h2 id={titleId} className={styles.title}>
          {entry.title}
        </h2>
        <EntryDetails entry={entry}>{children}</EntryDetails>
      </div>
      <div ref={lidRef} className={styles.lid} aria-hidden="true" />
    </dialog>
  )
}
