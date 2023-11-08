import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    sections: [
      {
        icon: 'idea',
        header: 'About',
        content: ['The Question and Answer HUB was created to ...', 'Please contribute.'],
      },
      {
        icon: 'cube',
        header: 'Rules',
        content: [
          '- use only English language when creating questions',
          '- do not use offensive words',
          '- do not duplicate data, check for similar questions before creating new one',
          '- report any question that in your opinion does not follow the rules',
          '- most active users are determined by a [questions created + answers] count',
        ],
      },
      {
        icon: 'payment',
        header: 'Payment',
        content: [
          'The service is totally free at the moment. It may change in the future.',
        ],
      },
      {
        icon: 'security',
        header: 'Security',
        content: ['Authorization token expires after 4 weeks.'],
      },
    ],
  },
  [Lang.PL]: {
    sections: [
      {
        icon: 'idea',
        header: 'Aplikacja',
        content: ['Question and Answer HUB ma ...', 'Dorzuć swoje trzy grosze.'],
      },
      {
        icon: 'cube',
        header: 'Zasady',
        content: [
          '- dodawaj pytania tylko w języku angielskim',
          '- nie używaj wulgarnych słów',
          '- nie duplikuj danych, poszukaj podobnych pytań zanim dodasz swoje',
          '- zgłaszaj pytania, które według ciebie łamią te zasady',
          '- najaktywniejsi użytkownicy są ustalani na podstawie liczby [dodanych pytań + odpowiedzi]',
        ],
      },
      {
        icon: 'payment',
        header: 'Płatność',
        content: [
          'W tej chwili serwis jest całkowicie darmowy, ale w przyszłości może się to zmienić.',
        ],
      },
      {
        icon: 'protect',
        header: 'Bezpieczeństwo',
        content: ['Token autoryzacyjny wygasa po 4 tygodniach.'],
      },
    ],
  },
}
