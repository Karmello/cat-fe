import { passedSince } from 'client/helpers'

export default {
  header: 'Profile',
  badge: {
    userSinceInfo: (registeredAt: number) => `Joined ${passedSince(registeredAt)}`,
    activatedIconTitle: 'Activated',
  },
  buttons: {
    goToQuestions: 'Browse questions',
  },
}
