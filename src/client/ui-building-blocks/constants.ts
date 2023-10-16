import { Size } from './enums'

export const APP_ICONS = {
  follow: 'eye',
  unfollow: 'eye slash',
  share: 'share square',
  scrollTop: 'angle double up',
  settings: 'setting',
  user: 'user',
  password: 'lock',
  avatar: 'picture',
  payment: 'payment',
  deactivation: 'user delete',
  forward: 'arrow right',
  checked: 'check',
  prev: 'left chevron',
  next: 'right chevron',
  waiting: 'hourglass two',
  terminated: 'stop circle outline',
  search: 'search',
  write: 'write',
} as Record<string, string>

export const AVATAR_DISPLAY_SIZE = {
  [Size.S]: { width: '47px', height: '47px' },
  [Size.M]: { width: '70px', height: '70px' },
  [Size.L]: { width: '100px', height: '100px' },
  [Size.XL]: { width: '140px', height: '140px' },
  [Size.XXL]: { width: '240px', height: '240px' },
  [Size.XXXL]: { width: '300px', height: '300px' },
}

export const FONT_SIZE = {
  [Size.S]: '12px',
  [Size.M]: '16px',
  [Size.L]: '20px',
  [Size.XL]: '24px',
  [Size.XXL]: '40px',
  [Size.XXXL]: '55px',
}

export const DARK_COLOR = '#002e63'
export const LIGHT_COLOR = '#fffff0'
