import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    sections: [
      {
        icon: 'idea',
        header: 'About',
        content: [
          'This app was created to collect opinions and show reliable statistics without manipulating them. It can be considered a tool for building an authentic source of truth for all of us.',
          'Please contribute.',
        ],
      },
      {
        icon: 'cube',
        header: 'Rules',
        content: [
          '- use only English language',
          '- do not use offensive words',
          '- do not duplicate data, check for similar question before creating one',
          '- report any question that in your opinion does not follow the rules',
          '- the most active users list is based on a number of surveys created + survey submissions',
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
