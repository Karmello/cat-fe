import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    sections: [
      {
        icon: 'idea',
        header: 'About the app',
        content: [
          'Ask The World app was created to collect opinions and to show reliable statistics with no manipulation whatsoever. It can be considered a tool for building an authentic source of truth for all of us.',
          'Please contribute.',
        ],
      },
      {
        icon: 'cube',
        header: 'Rules',
        content: [
          '- use English language only',
          '- do not use offensive words',
          '- do not duplicate data, check for similar questions before creating new one',
          '- report questions you think do not meet criteria',
          '- the list of most active users is created based on a number of answered questions',
        ],
      },
      {
        icon: 'payment',
        header: 'Payment',
        content: [
          'The service is free at the moment, although after some time it will become half available and new users will have to make payment in order to obtain a full account.',
        ],
      },
      {
        icon: 'protect',
        header: 'Security',
        content: ['Authorization token expires after 24h.'],
      },
    ],
  },
}
