import { vars } from '@styles/theme.css'

// Not in a .css.ts file, because those can only export finished styles.
export const heading = {
  fontFamily: vars.font.display,
  fontWeight: vars.font.weight,
  letterSpacing: vars.font.tracking,
  lineHeight: vars.font.leading,
  textWrap: 'balance',
} as const

export const scaled = (size: string) => `calc(${size} * ${vars.font.scale})`
