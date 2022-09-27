import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    steps: {
      browse: {
        title: 'Browse',
        description:
          'Check out what kind of questions other people have been asking so far.',
      },
      answer: {
        title: 'Vote',
        description:
          'Contribute by voting on questions that seem to be of more importance to you.',
      },
      create: {
        title: 'Ask',
        description: 'Think of a question the service is missing and just create it !',
      },
      share: {
        title: 'Share',
        description: "Share question links with people who don't know this app yet.",
      },
    },
    stats: {
      answer: {
        singular: 'Answer',
        plural: 'Answers',
      },
      question: {
        singular: 'Question',
        plural: 'Questions',
      },
      user: {
        singular: 'User',
        plural: 'Users',
      },
    },
    topUsers: {
      header: 'Most active users',
    },
    topQuestions: {
      header: 'Most popular questions',
    },
  },
}
