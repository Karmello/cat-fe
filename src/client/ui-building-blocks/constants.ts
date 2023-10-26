import { IconName, Size } from './types'

export const HEADER = {
  FONT_SIZE: {
    S1: '14px',
    S2: '16px',
    S3: '19px',
    S4: '23px',
    S5: '36px',
    S6: '51px',
    S7: '66px',
  },
  LINE_HEIGHT: {
    S1: 'auto',
    S2: 'auto',
    S3: '23px',
    S4: '27px',
    S5: 'auto',
    S6: 'auto',
    S7: 'auto',
  },
} as Record<string, Record<Size, string>>

export const PARAGRAPH = {
  FONT_SIZE: {
    S1: '13px',
    S2: '15px',
    S3: '18px',
    S4: '22px',
    S5: '35px',
    S6: '50px',
    S7: '65px',
  },
  LINE_HEIGHT: {
    S1: 'auto',
    S2: 'auto',
    S3: 'auto',
    S4: 'auto',
    S5: 'auto',
    S6: 'auto',
    S7: 'auto',
  },
} as Record<string, Record<Size, string>>

export const ICON_SIZE = {
  S1: '9px',
  S2: '11px',
  S3: '16px',
  S4: '19px',
  S5: '30px',
  S6: '40px',
  S7: '50px',
} as Record<Size, string>

export const ICON_MARGIN_LEFT = {
  S1: '5px',
  S2: '6px',
  S3: '8px',
  S4: '10px',
  S5: '12px',
  S6: '16px',
  S7: '20px',
} as Record<Size, string>

export const SEGMENT_SIZE = {
  S1: '350px',
  S2: '500px',
  S3: '700px',
  S4: '1100px',
  S5: '1350px',
  S6: '1600px',
} as Record<Size, string>

export const AVATAR_DISPLAY_SIZE = {
  S1: { width: '40px', height: '40px' },
  S2: { width: '65px', height: '65px' },
  S3: { width: '100px', height: '100px' },
  S4: { width: '150px', height: '150px' },
  S5: { width: '200px', height: '200px' },
  S6: { width: '300px', height: '300px' },
} as Record<Size, { width: string; height: string }>

export const APP_ICONS = {
  avatar: 'picture',
  bug: 'bug',
  checked: 'check',
  close: 'close',
  cube: 'cube',
  deactivation: 'user delete',
  displayPassword: 'eye icon',
  follow: 'eye',
  forward: 'arrow right',
  fullAccount: 'star',
  hidePassword: 'eye slash',
  idea: 'idea',
  login: 'user circle',
  next: 'right chevron',
  password: 'lock',
  payment: 'payment',
  prev: 'left chevron',
  recover: 'unlock',
  register: 'user plus',
  remove: 'remove',
  scrollTop: 'angle double up',
  search: 'search',
  security: 'protect',
  settings: 'setting',
  share: 'share square',
  terminated: 'stop circle outline',
  unfollow: 'eye slash',
  user: 'user',
  waiting: 'hourglass two',
  warning: 'warning sign',
  write: 'write',
} as Record<IconName, string>

export const DARK_COLOR = '#002e63'
export const LIGHT_COLOR = '#fffff0'
