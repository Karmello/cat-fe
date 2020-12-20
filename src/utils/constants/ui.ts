export const AVATAR_SIZE = 350
export const COUNTRY_FLAG_SIZE = 48
export const SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS = 10

export const APP_ICONS = {
  all: { name: 'list layout' },
  created: { name: 'favorite', color: 'blue' },
  answered: { name: 'check circle outline', color: 'green' },
  watched: { name: 'eye', color: 'yellow' },
  delete: { name: 'remove circle', color: 'red' },
  ban: { name: 'ban', color: 'red' },
  share: { name: 'share square', color: 'blue' },
  back: { name: 'step backward', color: 'green' },
} as {
  [key: string]: { name: any; color?: any }
}
