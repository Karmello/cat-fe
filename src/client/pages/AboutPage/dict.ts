import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    sections: [
      {
        icon: 'idea',
        header: 'What is the idea behind creating the app ?',
        content: [
          'There is an information war going on in the World nowadays. People are being bombarded with propaganda news. The mainstream media wants to control what you think. The independent underground media tries to straighten their lies out. People often do not know who to trust and what the reality is really like.',
          'This is where the Ask The World application shines. It was created for collecting opinions and to show reliable statistics with no manipulation whatsoever. It can be considered a tool for building an authentic source of truth for all of us.',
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
