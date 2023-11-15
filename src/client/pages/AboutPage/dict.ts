import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    sections: [
      {
        icon: 'thumbsUp',
        header: 'What is "Numbers Don\'t Lie" application ?',
        content: [
          "- it's a question-answer app",
          '- its main purpose is to give a user ability to ask the community anything and ...',
        ],
      },
      {
        icon: 'thumbsDown',
        header: "What it's not ?",
        content: [
          "- it's not a poll application for short-lived, private polls only visible to a closed group of users",
        ],
      },
      {
        icon: 'user',
        header: 'How to start using it ?',
        content: [
          '- first of all try to find some question by browsing through all questions grouped by status category and use search filters to filter out the ones you are not interested in and leave the ones you would like to see',
          '- answer some questions that you feel are related to you. By doing so, you make the statistics more reliable. Your contribution matters very much.',
          '- customize your new question in terms of a type, category, number of answers it has and more. Add it to the database, so it is instantly visible to other users.',
          "- post question link on the internet, if you think it's worth checking out by wider audience.",
        ],
      },
      {
        icon: 'cube',
        header: 'Rules',
        content: [
          '- use only English language when creating questions',
          '- do not use offensive words',
          '- do not duplicate data, check for similar questions before creating new one',
          '- report any question that in your opinion does not follow the rules',
          '- most active users are determined by a [created questions + answered questions] count',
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
        content: [
          "Numbers Don't Lie ma ułatwiać pozyskiwanie opinii, gromadzić i udostępniać wiarygodne i niezmanipulowane statystyki. Będąc stałym użytkownikiem możesz przyczynić się do zbudowania autentycznego źródła informacji.",
          'Dorzuć swoje trzy grosze.',
        ],
      },
      {
        icon: 'search',
        header: '1. Find questions',
        content: [
          'Browse through all questions grouped by status category and use search filters to filter out the ones you are not interested in and leave the ones you would like to see.',
        ],
      },
      {
        icon: 'checked',
        header: '2. Submit answers',
        content: [
          'Answer some questions that you feel are related to you. By doing so, you make the statistics more reliable. Your contribution matters very much.',
        ],
      },
      {
        icon: 'write',
        header: '3. Add your own questions',
        content: [
          'Customize your new question in terms of a type, category, number of answers it has and more. Add it to the database, so it is instantly visible to other users.',
        ],
      },
      {
        icon: 'share',
        header: '4. Share links',
        content: [
          "Post question link on the internet, if you think it's worth checking out by wider audience.",
        ],
      },
      {
        icon: 'cube',
        header: 'Zasady',
        content: [
          '- dodawaj sondy tylko w języku angielskim',
          '- nie używaj wulgarnych słów',
          '- nie duplikuj danych, poszukaj podobnych sond zanim dodasz własną',
          '- zgłaszaj sondy, które według ciebie łamią te zasady',
          '- najaktywniejsi użytkownicy są ustalani na podstawie liczby [dodanych sond + zagłosowań]',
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
