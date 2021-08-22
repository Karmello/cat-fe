import { passedSince } from 'client/helpers'

export default {
  header: 'Profile',
  badge: {
    userSinceInfo: (registeredAt: number) => `Joined ${passedSince(registeredAt)}`,
    emailStatus: {
      confirmed: 'Confirmed',
      notConfirmed: 'Not confirmed',
    },
    fullAccount: 'Full account',
  },
  buttons: {
    goToQuestions: 'Browse questions',
  },
}
