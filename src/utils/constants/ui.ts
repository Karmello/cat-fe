export const AVATAR_SIZE = 300
export const COUNTRY_FLAG_SIZE = 48
export const SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS = 10
export const QUESTION_LIST_ITEM_SHOW_DELAY = 50

export const APP_ICONS = {
  all: { name: 'database', color: 'brown' },
  created: { name: 'user', color: 'blue' },
  answered: { name: 'check', color: 'green' },
  notAnswered: { name: 'minus', color: 'red' },
  watched: { name: 'eye', color: 'yellow' },
  delete: { name: 'remove circle', color: 'red' },
  ban: { name: 'ban', color: 'red' },
  share: { name: 'share square', color: 'blue' },
  back: { name: 'step backward', color: 'green' },
  personalDetails: { name: 'user', color: 'violet' },
  profilePicture: { name: 'picture', color: 'violet' },
  password: { name: 'lock', color: 'violet' },
} as {
  [key: string]: { name: any; color?: any }
}

export const AVATAR_DISPLAY_SIZE = {
  S: { width: '40px', height: '40px' },
  M: { width: '70px', height: '70px' },
  L: { width: '200px', height: '200px' },
}
