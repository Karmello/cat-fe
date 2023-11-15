import { IconName, Size } from './types'

export const DEBUG_MODE = false

export const AVATAR_DISPLAY_SIZE = {
  small: { width: '65px', height: '65px' },
  medium: { width: '100px', height: '100px' },
  large: { width: '300px', height: '300px' },
} as Record<Size, { width: string; height: string }>

export const APP_ICONS = {
  avatar: 'picture',
  bug: 'bug',
  checked: 'check',
  close: 'close',
  copy: 'copy outline',
  cube: 'cube',
  deactivation: 'user delete',
  displayPassword: 'eye',
  external: 'share square',
  follow: 'eye',
  forward: 'arrow right',
  fullAccount: 'star',
  hidePassword: 'eye slash',
  idea: 'idea',
  login: 'user circle',
  next: 'right chevron',
  password: 'lock',
  payment: 'credit card outline',
  prev: 'left chevron',
  question: 'question circle',
  random: 'random',
  recover: 'unlock',
  register: 'user plus',
  remove: 'remove',
  scrollTop: 'angle double up',
  search: 'search',
  security: 'protect',
  settings: 'setting',
  share: 'share',
  terminated: 'stop circle outline',
  thumbsUp: 'thumbs up',
  thumbsDown: 'thumbs down',
  unfollow: 'eye slash',
  user: 'user',
  waiting: 'hourglass two',
  warning: 'warning sign',
  write: 'write',
} as Record<IconName, string>
