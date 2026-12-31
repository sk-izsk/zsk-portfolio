import { pageTitle } from '@components/pageTitle/pageTitle.css'
import { usePage } from '@hooks/usePage'
import { usePageTitleCanvas } from '@hooks/usePageTitleCanvas'
import { useTranslation } from '@localization/localize'
import React, { useRef } from 'react'

interface TitleCanvasProps {
  text: string
}

const TitleCanvas: React.FC<TitleCanvasProps> = ({ text }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  usePageTitleCanvas(canvasRef, text)

  // Screen readers get the same words from the heading in Screen.
  return <canvas ref={canvasRef} className={pageTitle} aria-hidden="true" />
}

// Lives outside the pages, so one title can turn into the next instead of starting over.
export const PageTitle: React.FC = () => {
  const { t } = useTranslation()
  const { id } = usePage()

  if (id === 'home') {
    return null
  }

  return <TitleCanvas text={id ? t(`${id}.title`) : '404'} />
}
