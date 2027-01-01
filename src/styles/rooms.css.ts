import { light, room, vars } from '@styles/theme.css'
import { style, styleVariants } from '@vanilla-extract/css'

export const rooms = styleVariants({
  home: { vars: { [room]: vars.color.wall, [light]: vars.color.white } },
  projects: { vars: { [room]: vars.room.projects, [light]: vars.light.projects } },
  about: { vars: { [room]: vars.room.about, [light]: vars.light.about } },
  blog: { vars: { [room]: vars.room.blog, [light]: vars.light.blog } },
  contact: { vars: { [room]: vars.room.contact, [light]: vars.light.contact } },
  desk: { vars: { [room]: vars.room.desk, [light]: vars.light.desk } },
})

export const page = style({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  background: room,
})
