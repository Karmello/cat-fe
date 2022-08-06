import { Lang } from 'atw-shared/utils'

import { passedSince } from 'client/helpers'

export default {
  [Lang.EN]: {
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
  },
}
