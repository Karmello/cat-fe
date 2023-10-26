import { IconName, Size } from './types'

export const HEADER = {
  FONT_SIZE: {
    extra_small: '14px',
    small: '16px',
    medium: '19px',
    large: '25px',
    extra_large: '36px',
    double_extra_large: '51px',
    triple_extra_large: '66px',
  },
  LINE_HEIGHT: {
    extra_small: 'auto',
    small: 'auto',
    medium: '23px',
    large: '27px',
    extra_large: 'auto',
    double_extra_large: 'auto',
    triple_extra_large: 'auto',
  },
} as Record<string, Record<Size, string>>

export const PARAGRAPH = {
  FONT_SIZE: {
    extra_small: '13px',
    small: '15px',
    medium: '18px',
    large: '24px',
    extra_large: '35px',
    double_extra_large: '50px',
    triple_extra_large: '65px',
  },
  LINE_HEIGHT: {
    extra_small: 'auto',
    small: 'auto',
    medium: 'auto',
    large: 'auto',
    extra_large: 'auto',
    double_extra_large: 'auto',
    triple_extra_large: 'auto',
  },
} as Record<string, Record<Size, string>>

export const ICON_SIZE = {
  extra_small: '9px',
  small: '11px',
  medium: '16px',
  large: '19px',
  extra_large: '30px',
  double_extra_large: '40px',
  triple_extra_large: '50px',
} as Record<Size, string>

export const ICON_MARGIN_LEFT = {
  extra_small: '5px',
  small: '6px',
  medium: '8px',
  large: '10px',
  extra_large: '12px',
  double_extra_large: '16px',
  triple_extra_large: '20px',
} as Record<Size, string>

export const SEGMENT_SIZE = {
  extra_small: '350px',
  small: '500px',
  medium: '700px',
  large: '1100px',
  extra_large: '1350px',
  double_extra_large: '1600px',
} as Record<Size, string>

export const AVATAR_DISPLAY_SIZE = {
  extra_small: { width: '40px', height: '40px' },
  small: { width: '65px', height: '65px' },
  medium: { width: '100px', height: '100px' },
  large: { width: '150px', height: '150px' },
  extra_large: { width: '200px', height: '200px' },
  double_extra_large: { width: '300px', height: '300px' },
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
