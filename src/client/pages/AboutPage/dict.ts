import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    sections: [
      {
        icon: 'idea',
        header: 'About',
        content: [
          "The Numbers Don't Lie app was created to collect opinions and show reliable statistics without manipulating them. It can be considered a tool for building an authentic source of truth for all of us.",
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
          'The service is totally free at the moment. It may change in the future.',
        ],
      },
      {
        icon: 'protect',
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
        content: [
          "Numbers Don't Lie ma ułatwiać pozyskiwanie opinii, gromadzić i udostępniać wiarygodne i niezmanipulowane statystyki. Będąc stałym użytkownikiem możesz przyczynić się do zbudowania autentycznego źródła informacji.",
          'Dorzuć swoje trzy grosze.',
        ],
      },
      {
        icon: 'cube',
        header: 'Zasady',
        content: [
          '- dodawaj ankiety tylko w języku angielskim',
          '- nie używaj wulgarnych słów',
          '- nie duplikuj danych, poszukaj podobnej ankiety zanim ją dodasz',
          '- zgłaszaj ankiety, które według ciebie łamią te zasady',
          '- lista najbardziej aktywnych użytkowników jest wyświetlana w oparciu o liczbę dodanych ankiet + liczbę ankiet z odpowiedzią',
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
