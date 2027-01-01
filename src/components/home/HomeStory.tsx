import * as styles from '@components/home/home.css'
import {
  useContactInfo,
  useExperience,
  useProjectKinds,
  useProjects,
} from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { formatMonth } from '@utils/dates'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import React, { useRef } from 'react'
import { Link } from 'react-router'

export const HomeStory: React.FC = () => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const contact = useContactInfo()
  const projects = useProjects()?.slice(0, 3) ?? []
  const projectKinds = useProjectKinds() ?? []
  const experience = useExperience() ?? []
  const artRef = useRef<HTMLDivElement>(null)

  const moveArt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || !artRef.current) {
      return
    }
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    artRef.current.style.setProperty('--pointer-x', `${x * 8}px`)
    artRef.current.style.setProperty('--pointer-y', `${y * 8}px`)
  }

  return (
    <div className={styles.home}>
      <section className={styles.cover} aria-label={t('home.coverLabel')}>
        <div className={styles.intro}>
          <p className={styles.location}>
            <span className={styles.locationMark} aria-hidden="true" /> {t('home.city')}
          </p>
          <p className={styles.role}>{t('home.role')}</p>
          <p className={styles.summary}>{t('home.intro')}</p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} to="/projects">
              {t('home.workLink')} <span aria-hidden="true">↗</span>
            </Link>
            {contact ? (
              <a className={styles.textAction} href={`mailto:${contact.email}`}>
                {t('home.contactLink')} <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>
        <div
          className={styles.print}
          ref={artRef}
          onPointerMove={moveArt}
          onPointerLeave={() => {
            artRef.current?.style.setProperty('--pointer-x', '0px')
            artRef.current?.style.setProperty('--pointer-y', '0px')
          }}
        >
          <svg
            className={styles.doorPrint}
            viewBox="0 0 680 690"
            role="img"
            aria-labelledby="door-title door-desc"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id="door-title">{t('home.artTitle')}</title>
            <desc id="door-desc">{t('home.artDescription')}</desc>
            <rect width="680" height="690" fill="#203bdc" />
            <path d="M0 524 354 347l326 154v189H0Z" fill="#171714" />
            <g className={styles.frameBack} fill="none" stroke="#f8f7f2" strokeWidth="9">
              <path d="M255 282V125l83-42v157" />
              <path d="M218 297V105l120-61v180" />
            </g>
            <g className={styles.frameMid} fill="none" stroke="#f8f7f2" strokeWidth="13">
              <path d="M180 400V157l157-82v253" />
              <path d="M143 421V132L337 31v313" />
            </g>
            <path d="M78 485V152L337 18v369" fill="none" stroke="#f8f7f2" strokeWidth="18" />
            <path d="M337 18 583 144v252L337 387Z" fill="#e1ff55" />
            <path d="M337 387 563 504 680 448 337 275Z" fill="#171714" opacity=".8" />
            <rect x="352" y="52" width="12" height="26" fill="#171714" />
            <text
              x="36"
              y="644"
              fill="#f8f7f2"
              fontFamily="monospace"
              fontSize="15"
              letterSpacing="2"
            >
              {t('home.plate')}
            </text>
          </svg>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="selected-work">
        <div className={styles.sectionHeading}>
          <span>01 /</span>
          <h2 id="selected-work">{t('home.selectedWork')}</h2>
          <Link to="/projects">
            {t('home.allWork')} <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <ol className={styles.projectList}>
          {projects.map((project, index) => (
            <li key={project.id}>
              <Link to={getProjectPath(project)}>
                <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.projectTitle}>{project.title}</span>
                <span className={styles.projectKind}>
                  {projectKinds.find(({ id }) => id === project.kind)?.name ?? project.category}
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="career-title">
        <div className={styles.sectionHeading}>
          <span>02 /</span>
          <h2 id="career-title">{t('home.experience')}</h2>
          <Link to="/about">
            {t('home.aboutLink')} <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <ol className={styles.jobs}>
          {experience.map((job) => (
            <li key={job.id}>
              <span className={styles.jobDates}>
                {formatMonth(job.from, currentLanguage)} –{' '}
                {job.to
                  ? formatMonth(job.to, currentLanguage)
                  : t('about.work.since', { from: formatMonth(job.from, currentLanguage) })}
              </span>
              <span className={styles.jobRole}>{job.position}</span>
              <span className={styles.jobCompany}>{job.company}</span>
            </li>
          ))}
        </ol>
      </section>

      <Link className={styles.demoInvite} to="/about#library">
        <span>03 /</span>
        <strong>{t('home.demoInvite')}</strong>
        <span aria-hidden="true">↗</span>
      </Link>
    </div>
  )
}
