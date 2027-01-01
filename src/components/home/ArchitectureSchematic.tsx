import * as styles from '@components/home/home.css'
import { useTranslation } from '@localization/localize'
import { ArrowUpRight } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router'

const LAYER_IDS = ['ui', 'platform', 'performance', 'ai'] as const
type LayerId = (typeof LAYER_IDS)[number]

const LAYER_LINKS: Record<LayerId, Array<{ key: string; to: string }>> = {
  ui: [
    { key: 'home.schematic.layers.ui.links.demo', to: '/about#library' },
    { key: 'home.schematic.layers.ui.links.project', to: '/projects/shared-ui-library' },
  ],
  platform: [
    { key: 'home.schematic.layers.platform.links.sdks', to: '/projects/shared-sdks' },
    { key: 'home.schematic.layers.platform.links.booking', to: '/projects/room-booking' },
  ],
  performance: [
    { key: 'home.schematic.layers.performance.links.tables', to: '/about#tables' },
    { key: 'home.schematic.layers.performance.links.uploads', to: '/about#uploads' },
  ],
  ai: [
    { key: 'home.schematic.layers.ai.links.askAi', to: '/projects/portfolio-ask-ai' },
    { key: 'home.schematic.layers.ai.links.tubewise', to: '/projects/tubewise' },
  ],
}

export const ArchitectureSchematic: React.FC = () => {
  const { t } = useTranslation()
  const [selected, setSelected] = useState<LayerId>('ui')
  const activeLinks = LAYER_LINKS[selected]

  return (
    <div className={styles.schematicFrame}>
      <div className={styles.schematicHeader}>
        <span>{t('home.schematic.header')}</span>
        <span>{t('home.schematic.status')}</span>
      </div>
      <div className={styles.schematicBody}>
        <svg className={styles.schematicBus} viewBox="0 0 360 28" fill="none" aria-hidden="true">
          <path className={styles.busTrace} d="M12 14 H160 L174 6 H260 L274 14 H348" />
          <path className={styles.busPulse} d="M12 14 H160 L174 6 H260 L274 14 H348" />
          <circle cx="12" cy="14" r="3" fill="currentColor" opacity="0.45" />
          <circle cx="348" cy="14" r="3" fill="currentColor" opacity="0.45" />
          <path className={styles.busTrace} d="M12 22 H92 L104 14" />
        </svg>
        <div
          className={styles.schematicLayers}
          role="group"
          aria-label={t('home.schematic.header')}
        >
          {LAYER_IDS.map((id) => {
            const isSelected = selected === id

            return (
              <button
                key={id}
                type="button"
                className={styles.layerButton}
                aria-pressed={isSelected}
                onClick={() => setSelected(id)}
              >
                <span className={styles.layerNum} aria-hidden="true">
                  {t(`home.schematic.layers.${id}.num`)}
                </span>
                <span className={styles.layerInfo}>
                  <span className={styles.layerTitle}>
                    {t(`home.schematic.layers.${id}.title`)}
                  </span>
                  <span className={styles.layerStack}>
                    {t(`home.schematic.layers.${id}.stack`)}
                  </span>
                </span>
                <span className={styles.layerSignal} aria-hidden="true" />
              </button>
            )
          })}
        </div>
      </div>
      <div className={styles.readoutTray} aria-live="polite">
        <div className={styles.readoutHeader}>
          <span>{t('home.schematic.readoutLabel')}</span>
          <span>
            {t(`home.schematic.layers.${selected}.num`)} /{' '}
            {t(`home.schematic.layers.${selected}.title`)}
          </span>
        </div>
        <p className={styles.readoutText}>{t(`home.schematic.layers.${selected}.detail`)}</p>
        <div className={styles.readoutLinks}>
          {activeLinks.map(({ key, to }) => (
            <Link key={to} to={to} className={styles.readoutLink}>
              <span>{t(key)}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
