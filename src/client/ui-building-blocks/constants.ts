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
  hidePassword: 'eye slash',
  displayPassword: 'eye icon',
  close: 'close',
  bug: 'bug',
  fullAccount: 'star',
  idea: 'idea',
  cube: 'cube',
  security: 'protect',
} as Record<IconName, string>

export const AVATAR_DISPLAY_SIZE = {
  extra_small: { width: '40px', height: '40px' },
  small: { width: '65px', height: '65px' },
  medium: { width: '100px', height: '100px' },
  large: { width: '150px', height: '150px' },
  extra_large: { width: '200px', height: '200px' },
  double_extra_large: { width: '300px', height: '300px' },
  triple_extra_large: { width: '400px', height: '400px' },
} as Record<Size, { width: string; height: string }>

export const FONT_SIZE = {
  extra_small: '12px',
  small: '16px',
  medium: '19px',
  large: '24px',
  extra_large: '30px',
  double_extra_large: '40px',
  triple_extra_large: '60px',
} as Record<Size, string>

export const LINE_HEIGHT = {
  extra_small: '14px',
  small: '21px',
  medium: '24px',
  large: '31px',
  extra_large: '37px',
  double_extra_large: '50px',
  triple_extra_large: '60px',
} as Record<Size, string>

export const ICON_SIZE = {
  extra_small: '8px',
  small: '12px',
  medium: '15px',
  large: '20px',
  extra_large: '24px',
  double_extra_large: '28px',
  triple_extra_large: '35px',
} as Record<Size, string>

export const SEGMENT_SIZE = {
  extra_small: '350px',
  small: '500px',
  medium: '700px',
  large: '1100px',
  extra_large: '1350px',
  double_extra_large: '1600px',
  triple_extra_large: '2000px',
} as Record<Size, string>

export const BTN_FONT_SIZE = {
  small: '16px',
  medium: '18px',
}

export const DARK_COLOR = '#002e63'
export const LIGHT_COLOR = '#fffff0'
