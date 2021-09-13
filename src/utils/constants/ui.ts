import { SemanticICONS, SemanticCOLORS } from 'semantic-ui-react'

export const AVATAR_SIZE = 300
export const COUNTRY_FLAG_SIZE = 48
export const SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS = 50
export const QUESTION_LIST_ITEM_SHOW_DELAY = 15
export const TOP_QUESTION_LIST_ITEM_SHOW_DELAY = 50

export const APP_ICONS = {
  all: { name: 'database', color: 'brown' },
  created: { name: 'user', color: 'blue' },
  answered: { name: 'check', color: 'green' },
  notAnswered: { name: 'question', color: 'red' },
  followed: { name: 'eye', color: 'yellow' },
  unfollow: { name: 'eye slash', color: 'yellow' },
  delete: { name: 'remove circle', color: 'red' },
  reanswer: { name: 'edit outline', color: 'green' },
  ban: { name: 'ban', color: 'red' },
  share: { name: 'share square', color: 'blue' },
  personalDetails: { name: 'user', color: 'violet' },
  profilePicture: { name: 'picture', color: 'violet' },
  password: { name: 'lock', color: 'violet' },
  payment: { name: 'payment', color: 'blue' },
  deactivation: { name: 'user delete', color: 'red' },
  close: { name: 'window close outline', color: 'black' },
} as {
  [key: string]: { name: SemanticICONS; color: SemanticCOLORS }
}

export const AVATAR_DISPLAY_SIZE = {
  S: { width: '50px', height: '50px' },
  M: { width: '70px', height: '70px' },
  L: { width: '200px', height: '200px' },
}
