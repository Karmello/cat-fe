import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    steps: {
      browse: {
        title: 'Browse',
        description:
          'Browse through current list of surveys to see what other users have been getting information about so far.',
      },
      answer: {
        title: 'Vote',
        description:
          'Contribute by taking part in existing surveys. Leave your vote to make our stats more reliable.',
      },
      create: {
        title: 'Ask',
        description:
          'Think of an original survey this service is missing. Create it and watch how users responde to it.',
      },
      share: {
        title: 'Share',
        description:
          'You can share a direct link to any survey with anyone, even with people who have not been registered here yet.',
      },
    },
    stats: {
      answer: {
        singular: 'survey submission',
        plural: 'survey submissions',
      },
      question: {
        singular: 'survey created',
        plural: 'surveys created',
      },
      user: {
        singular: 'registered user',
        plural: 'registered users',
      },
    },
    latestSurveys: {
      button: 'Latest surveys',
    },
    topUsers: {
      header: 'Most active users',
    },
    topQuestions: {
      header: 'Most popular surveys',
    },
  },
  [Lang.PL]: {
    steps: {
      browse: {
        title: 'Przeglądaj',
        description:
          'Przeglądnij listę ankiet i zobacz jakie tematy do tej pory interesowały innych użytkowników.',
      },
      answer: {
        title: 'Głosuj',
        description:
          'Odpowiedz na któreś z utworzonych pytań. Oddaj swój głos, aby statystyki były bardziej wiarygodne.',
      },
      create: {
        title: 'Dodawaj ankiety',
        description:
          'Jeśli masz pomysł na ciekawą ankietę dodaj ją, żeby poznać opinię innych użytkowników.',
      },
      share: {
        title: 'Udostępniaj',
        description:
          'Link do ankiety możesz udostepnić każdemu, nawet ludziom, którzy nie utworzyli jeszcze konta.',
      },
    },
    stats: {
      user: {
        singular: 'użytkownicy',
        plural: 'użytkownicy',
      },
      question: {
        singular: 'ankiety',
        plural: 'ankiety',
      },
      answer: {
        singular: 'odpowiedzi',
        plural: 'odpowiedzi',
      },
    },
    latestSurveys: {
      button: 'Ostatnio dodane ankiety',
    },
    topUsers: {
      header: 'Najaktywniejsi użytkownicy',
    },
    topQuestions: {
      header: 'Najpopularniejsze ankiety',
    },
  },
}
