import { SemanticICONS, SemanticCOLORS } from 'client/semantic-imports'
import { TFunction } from 'i18next'

import { Lang, Filter } from 'atw-shared/utils'

export const APP_NAME = 'Ask The World'
export const APP_NAME_SHORT = 'ATW'
export const APP_EMAIL = 'app.ask.the.world@gmail.com'
export const STRIPE_HOME_PAGE = 'https://stripe.com'

export const AVATAR_SIZE = 300
export const COUNTRY_FLAG_SIZE = 48

export const DARK_COLOR = '#002e63'
export const LIGHT_COLOR = '#fffff0'

export const DEFAULT_THEME = 'light'
export const DEFAULT_LANG = Lang.EN

export const YES = 'yes'
export const NO = 'no'

export const AVATAR_DISPLAY_SIZE = {
  S: { width: '50px', height: '50px' },
  M: { width: '70px', height: '70px' },
  L: { width: '200px', height: '200px' },
  XL: { width: '300px', height: '300px' },
}

export const APP_ICONS = {
  all: { name: 'database', color: undefined },
  created: { name: 'user', color: undefined },
  answered: { name: 'check', color: undefined },
  notAnswered: { name: 'hourglass two', color: undefined },
  followed: { name: 'eye', color: undefined },
  unfollow: { name: 'eye slash', color: undefined },
  delete: { name: 'remove', color: undefined },
  reanswer: { name: 'edit outline', color: undefined },
  ban: { name: 'bug', color: undefined },
  share: { name: 'share square', color: undefined },
  personalDetails: { name: 'user', color: undefined },
  profilePicture: { name: 'picture', color: undefined },
  password: { name: 'lock', color: undefined },
  payment: { name: 'payment', color: undefined },
  deactivation: { name: 'user delete', color: undefined },
  refresh: { name: 'refresh', color: undefined },
  close: { name: 'window close', color: undefined },
  terminate: { name: 'stop circle outline', color: undefined },
  settings: { name: 'setting', color: undefined },
} as {
  [key: string]: { name: SemanticICONS; color: SemanticCOLORS }
}

export const DATE_TIME_FORMAT = 'd MMMM yyyy, hh:mm:ss'

export const DATE_PICKER_LOCALES = {
  [Lang.EN]: 'en-US',
  [Lang.PL]: 'pl-PL',
}

export const getBrowseQuestionsFormConfig = (t: TFunction) => [
  {
    filter: Filter.NotAnswered,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.NotAnswered
    ],
    icon: APP_ICONS.notAnswered,
  },
  {
    filter: Filter.Answered,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Answered
    ],
    icon: APP_ICONS.answered,
  },
  {
    filter: Filter.Created,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Created
    ],
    icon: APP_ICONS.created,
  },
  {
    filter: Filter.Followed,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Followed
    ],
    icon: APP_ICONS.followed,
  },
  {
    filter: Filter.Terminated,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Terminated
    ],
    icon: APP_ICONS.terminate,
  },
  {
    filter: Filter.All,
    label: '',
    icon: null,
  },
]

export const TEN_MINUTES_IN_MS = 1000 * 60 * 10
export const MIN_INIT_REQ_TIME_MS = 150
export const MIN_REQ_TIME_MS = 75
export const QUESTION_MODAL_ENTER_MS = 150
