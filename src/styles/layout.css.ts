import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const BAR_HEIGHT = '60px'

// The Ask AI button. The scroll button on Home lines up with it.
export const TRIGGER_HEIGHT = 54
export const TRIGGER_OFFSET = 20
// A ring in the colour of the page keeps the button apart from whatever it floats over.
export const TRIGGER_RING = 3

const COLUMN_GAP = 'clamp(24px, 5vw, 80px)'

export const visuallyHidden = style({
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
})

export const lead = style({
  maxWidth: '25em',
  fontSize: 'clamp(25px, 3.1vw, 44px)',
  fontWeight: 800,
  lineHeight: 1.14,
  letterSpacing: '-0.03em',
  textWrap: 'pretty',
})

export const block = style({
  marginTop: 'clamp(64px, 8vw, 120px)',
})

export const blockIntro = style({
  marginTop: 12,
  maxWidth: '66ch',
})

// A narrow column for the name of a thing and a wide one for the thing itself.
export const columns = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)',
  gap: `20px ${COLUMN_GAP}`,
  '@media': {
    [NARROW_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px 28px',
  marginTop: 28,
})

export const field = style({
  display: 'block',
  width: '100%',
  marginTop: 8,
  padding: '13px 16px',
  border: 0,
  borderRadius: 0,
  background: vars.color.paper,
  color: vars.color.text,
  fontWeight: 500,
  '::placeholder': { color: 'inherit', opacity: 0.7 },
  '@media': {
    // Below 16px, iPhones zoom the page in when a field gets focus.
    [PHONE_QUERY]: { fontSize: 16 },
  },
})
