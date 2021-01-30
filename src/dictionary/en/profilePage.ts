import { humanizeDateTime } from 'client/helpers'

export default {
  header: 'Profile',
  badge: {
    userSinceInfo: (timestamp: number) => `Joined ${humanizeDateTime(timestamp)}`,
    activatedIconTitle: 'Activated',
  },
  buttons: {
    goToQuestions: 'Go to questions',
  },
}
