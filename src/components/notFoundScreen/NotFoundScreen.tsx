import { button } from '@components/common/button/button.css'
import { BrokenDoor } from '@components/door/BrokenDoor'
import * as styles from '@components/notFoundScreen/notFound.css'
import { Screen } from '@components/Screen'
import { screen } from '@components/screen.css'
import { useTranslation } from '@localization/localize'
import { cx } from '@utils/cn'
import React from 'react'
import { Link } from 'react-router'

const NotFoundScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen
      title={t('notFound.title')}
      description={t('notFound.description')}
      className={cx(screen, styles.wall)}
      headingClassName={styles.title}
    >
      <BrokenDoor className={styles.door} />
      <div className={styles.copy}>
        <p>{t('notFound.description')}</p>
        <div className={styles.actions}>
          <Link className={button} to="/">
            {t('notFound.goHome')}
          </Link>
          <Link className={button} to="/projects">
            {t('notFound.goProjects')}
          </Link>
        </div>
      </div>
    </Screen>
  )
}

export default NotFoundScreen
