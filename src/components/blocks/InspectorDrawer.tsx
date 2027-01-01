import type { BlogPost, Project } from '@app-types/portfolio'
import { EntryDetails } from '@components/blocks/EntryDetails'
import * as styles from '@components/blocks/inspectorDrawer.css'
import { useEntryDialog } from '@hooks/useEntryDialog'
import { useTranslation } from '@localization/localize'
import { X } from 'lucide-react'
import type { PropsWithChildren } from 'react'
import React, { useId } from 'react'

interface InspectorDrawerProps extends PropsWithChildren {
  entry: Project | BlogPost
  eyebrow?: string
  isOpen: boolean
  onClose: () => void
  onClosed: () => void
}

export const InspectorDrawer: React.FC<InspectorDrawerProps> = ({
  entry,
  eyebrow,
  isOpen,
  onClose,
  onClosed,
  children,
}) => {
  const { t } = useTranslation()
  const titleId = useId()
  const { dialogRef, requestClose } = useEntryDialog(isOpen, onClose, onClosed)

  return (
    <dialog
      ref={dialogRef}
      className={styles.drawer}
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          requestClose()
        }
      }}
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
    >
      <div className={styles.header}>
        <div>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <h2 id={titleId} className={styles.title}>
            {entry.title}
          </h2>
        </div>
        <button className={styles.closeButton} type="button" onClick={requestClose}>
          <X size={15} aria-hidden="true" />
          <span>{t('common.close')}</span>
        </button>
      </div>
      <div className={styles.body}>
        <EntryDetails entry={entry} hideActions />
      </div>
      {children ? <div className={styles.footer}>{children}</div> : null}
    </dialog>
  )
}
