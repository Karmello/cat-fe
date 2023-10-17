import { IconName, Size } from './types'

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
  expand: 'angle down',
  collapse: 'angle up',
  waiting: 'hourglass two',
  terminated: 'stop circle outline',
  search: 'search',
  write: 'write',
  hidePassword: 'eye slash icon',
  displayPassword: 'eye icon',
} as Record<IconName, string>

export const AVATAR_DISPLAY_SIZE = {
  small: { width: '47px', height: '47px' },
  medium: { width: '65px', height: '65px' },
  large: { width: '100px', height: '100px' },
  extra_large: { width: '140px', height: '140px' },
  double_extra_large: { width: '240px', height: '240px' },
  triple_extra_large: { width: '300px', height: '300px' },
} as Record<Size, { width: string; height: string }>

export const FONT_SIZE = {
  extra_small: '12px',
  small: '16px',
  medium: '19px',
  large: '23px',
  extra_large: '30px',
  double_extra_large: '40px',
  triple_extra_large: '60px',
} as Record<Size, string>

export const ICON_SIZE = {
  small: '12px',
  medium: '15px',
  large: '18px',
} as Record<Size, string>

export const DARK_COLOR = '#002e63'
export const LIGHT_COLOR = '#fffff0'
