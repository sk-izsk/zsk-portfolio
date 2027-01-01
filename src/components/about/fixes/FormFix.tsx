import * as styles from '@components/about/fixes/fixes.css'
import * as formStyles from '@components/about/fixes/forms.css'
import { useIsVisible } from '@hooks/useIsVisible'
import { useTranslation } from '@localization/localize'
import { cx } from '@utils/cn'
import { canAnimate } from '@utils/media'
import React, { useEffect, useRef, useState } from 'react'

const FIELDS = [
  { id: 'firstName', value: 'Ada' },
  { id: 'lastName', value: 'Lovelace' },
  { id: 'company', value: 'Analytical' },
  { id: 'floor', value: '4' },
  { id: 'badge', value: '' },
  { id: 'role', value: '' },
  { id: 'startDate', value: '' },
  { id: 'email', value: '' },
] as const

const BADGE_FIELD = 4
const BADGE_NUMBER = '4471-QC'
const TYPING_MS = 230

// Both forms share their values. The first repaints every field, the second only the one that
// changed.
export const FormFix: React.FC = () => {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const isVisible = useIsVisible(ref, 0.4)
  const [values, setValues] = useState<string[]>(FIELDS.map((field) => field.value))
  const [keystrokes, setKeystrokes] = useState(0)
  const [changedField, setChangedField] = useState<number | null>(null)
  const [isTouched, setIsTouched] = useState(false)
  const typedLength = values[BADGE_FIELD].length

  const change = (index: number, value: string) => {
    setValues((current) => current.map((old, position) => (position === index ? value : old)))
    setKeystrokes((count) => count + 1)
    setChangedField(index)
  }

  // Types a badge number by itself, until the visitor types something.
  useEffect(() => {
    if (!isVisible || isTouched || typedLength === BADGE_NUMBER.length || !canAnimate()) {
      return
    }

    const timer = window.setTimeout(
      () => change(BADGE_FIELD, BADGE_NUMBER.slice(0, typedLength + 1)),
      TYPING_MS,
    )

    return () => window.clearTimeout(timer)
  }, [isVisible, isTouched, typedLength])

  const forms = [
    { id: 'before', redrawn: keystrokes * FIELDS.length, flash: formStyles.flash },
    { id: 'after', redrawn: keystrokes, flash: formStyles.softFlash },
  ] as const

  return (
    <div ref={ref} className={cx(styles.rig, styles.pair)}>
      {forms.map((form) => (
        <div key={form.id}>
          <p className={styles.reading}>
            <span>{t(`about.fixes.forms.${form.id}`)}</span>
            <b className={styles.readingValue}>{form.redrawn}</b>
          </p>
          <div className={formStyles.fields}>
            {FIELDS.map((field, index) => (
              <label key={field.id} className={formStyles.field}>
                <span className={formStyles.fieldLabel}>
                  {t(`about.fixes.forms.fields.${field.id}`)}
                </span>
                <input
                  className={formStyles.fieldInput}
                  value={values[index]}
                  autoComplete="off"
                  onChange={(event) => {
                    setIsTouched(true)
                    change(index, event.target.value)
                  }}
                />
                {keystrokes && (form.id === 'before' || index === changedField) ? (
                  // A new key starts the flash again.
                  <span key={keystrokes} className={form.flash} />
                ) : null}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
