import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Profile',
    badge: {
      userSinceInfo: 'Joined {{ timePassed }}',
      emailStatus: {
        confirmed: 'Email confirmed',
        notConfirmed: 'Email not confirmed',
      },
      fullAccount: 'Full account',
    },
    stats: {
      question: {
        singular: 'Question',
        plural: 'Questions',
      },
      answer: {
        singular: 'Answer',
        plural: 'Answers',
      },
    },
    buttons: {
      goToQuestions: 'Browse questions',
    },
  },
}
