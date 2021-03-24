import { passedSince } from 'client/helpers'

export default {
  header: 'Profile',
  badge: {
    userSinceInfo: (timestamp: number) => `Joined ${passedSince(timestamp)}`,
    activatedIconTitle: 'Activated',
  },
  buttons: {
    goToQuestions: 'Browse questions',
  },
}
