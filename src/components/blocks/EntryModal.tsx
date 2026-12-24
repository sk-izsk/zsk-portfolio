import type { BlogPost, Project } from '@app-types/portfolio'
import { EntryDetails } from '@components/blocks/EntryDetails'
import * as styles from '@components/blocks/entryModal.css'
import { useEntryDialog } from '@hooks/useEntryDialog'
import { useTranslation } from '@localization/localize'
import type { GeniePoint } from '@utils/genie'
import { X } from 'lucide-react'
import type { PropsWithChildren } from 'react'
import React, { useId } from 'react'

export interface EntryModalProps extends PropsWithChildren {
  entry: Project | BlogPost
  isOpen: boolean
  getOrigin: () => GeniePoint
  // Asks for `isOpen` to turn false. `onClosed` follows once the window is gone.
  onClose: () => void
  onClosed: () => void
}

export const EntryModal: React.FC<EntryModalProps> = ({
  entry,
  isOpen,
  getOrigin,
  onClose,
  onClosed,
  children,
}) => {
  const { t } = useTranslation()
  const titleId = useId()
  const { dialogRef, panelRef } = useEntryDialog(isOpen, getOrigin, onClosed)

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      data-closing={!isOpen || undefined}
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
      <div ref={panelRef} className={styles.panel}>
        <div className={styles.top}>
          <h2 id={titleId} className={styles.title}>
            {entry.title}
          </h2>
          <button
            className={styles.close}
            type="button"
            aria-label={t('common.close')}
            onClick={onClose}
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <EntryDetails entry={entry}>{children}</EntryDetails>
      </div>
    </dialog>
  )
}
