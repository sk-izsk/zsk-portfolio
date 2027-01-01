import type { BlogPost, Project } from '@app-types/portfolio'
import { EntryDetails } from '@components/blocks/EntryDetails'
import * as styles from '@components/blocks/entryModal.css'
import { useTranslation } from '@localization/localize'
import { X } from 'lucide-react'
import type { PropsWithChildren } from 'react'
import React, { useEffect, useId, useLayoutEffect, useRef } from 'react'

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
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const wasOpen = useRef(false)

  useLayoutEffect(() => {
    if (!isOpen) {
      return
    }

    const dialog = dialogRef.current

    if (!dialog || dialog.open) {
      return
    }

    const opener = document.activeElement

    openerRef.current = opener instanceof HTMLElement ? opener : null
    dialog.showModal()

    return () => {
      dialog.close()
      const savedOpener = openerRef.current

      if (savedOpener?.isConnected) {
        savedOpener.focus({ preventScroll: true })
      }
      openerRef.current = null
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true
      return
    }

    if (wasOpen.current) {
      wasOpen.current = false
      onClosed()
    }
  }, [isOpen, onClosed])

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
      <div className={styles.panel}>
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
