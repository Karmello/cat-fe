import { Lang } from 'atw-shared/utils'

import { Size } from './enums'

export const APP_NAME = "Nums Don't Lie"
export const APP_NAME_SHORT = 'NDL'
export const APP_EMAIL = 'numsdontlie@gmail.com'
export const STRIPE_HOME_PAGE = 'https://stripe.com'

export const DATE_TIME_FORMAT = 'd MMMM yyyy, hh:mm:ss'

export const DATE_PICKER_LOCALES = {
  [Lang.EN]: 'en-US',
  [Lang.PL]: 'pl-PL',
}

export const TEN_MINUTES_IN_MS = 1000 * 60 * 10
export const MIN_REQ_TIME_MS = 200
export const QUESTION_MODAL_ENTER_MS = 150

export const AVATAR_SIZE = 300
export const COUNTRY_FLAG_SIZE = 48

export const DARK_COLOR = '#002e63'
export const LIGHT_COLOR = '#fffff0'

export const DEFAULT_THEME = 'light'
export const DEFAULT_LANG = Lang.EN

export const YES = 'yes'
export const NO = 'no'

export const AVATAR_DISPLAY_SIZE = {
  [Size.S]: { width: '47px', height: '47px' },
  [Size.M]: { width: '75px', height: '75px' },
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
