import { IconName, Size } from './types'

export const FONT_SIZE = {
  extra_small: '13px',
  small: '16px',
  medium: '19px',
  large: '25px',
  extra_large: '35px',
  double_extra_large: '50px',
  triple_extra_large: '65px',
} as Record<Size, string>

export const LINE_HEIGHT = {
  extra_small: '15px',
  small: '21px',
  medium: '23px',
  large: '32px',
  extra_large: '42px',
  double_extra_large: '55px',
  triple_extra_large: '75px',
} as Record<Size, string>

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

export const BTN_FONT_SIZE = {
  small: '16px',
  medium: '18px',
}

export const AVATAR_DISPLAY_SIZE = {
  extra_small: { width: '40px', height: '40px' },
  small: { width: '65px', height: '65px' },
  medium: { width: '100px', height: '100px' },
  large: { width: '150px', height: '150px' },
  extra_large: { width: '200px', height: '200px' },
  double_extra_large: { width: '300px', height: '300px' },
} as Record<Size, { width: string; height: string }>

export const APP_ICONS = {
  follow: 'eye',
  unfollow: 'eye slash',
  share: 'share square',
  scrollTop: 'angle double up',
  settings: 'setting',
  user: 'user',
  login: 'user circle',
  register: 'user plus',
  recover: 'unlock',
  password: 'lock',
  avatar: 'picture',
  payment: 'payment',
  deactivation: 'user delete',
  forward: 'arrow right',
  checked: 'check',
  prev: 'left chevron',
  next: 'right chevron',
  collapse: 'angle up',
  waiting: 'hourglass two',
  terminated: 'stop circle outline',
  search: 'search',
  write: 'write',
  hidePassword: 'eye slash',
  displayPassword: 'eye icon',
  close: 'close',
  bug: 'bug',
  fullAccount: 'star',
  idea: 'idea',
  cube: 'cube',
  security: 'protect',
} as Record<IconName, string>

export const DARK_COLOR = '#002e63'
export const LIGHT_COLOR = '#fffff0'
