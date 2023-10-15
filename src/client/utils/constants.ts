import { Lang } from 'atw-shared/utils'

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
  S: { width: '47px', height: '47px' },
  M: { width: '75px', height: '75px' },
  L: { width: '140px', height: '140px' },
  XL: { width: '240px', height: '240px' },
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
}

// export const APP_ICONS = {
//   all: { name: 'database', color: undefined },
//   delete: { name: 'remove', color: undefined },
//   reanswer: { name: 'edit outline', color: undefined },
//   ban: { name: 'bug', color: undefined },
//   refresh: { name: 'refresh', color: undefined },
//   close: { name: 'window close', color: undefined },
// } as {
//   [key: string]: { name: SemanticICONS; color: SemanticCOLORS }
// }
