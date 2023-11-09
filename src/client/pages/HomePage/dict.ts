import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    steps: {
      browse: {
        title: '1. Find questions',
        description:
          'Browse through all questions grouped by status category and use search filters to filter out the ones you are not interested in and leave the ones you would like to see.',
      },
      answer: {
        title: '2. Submit answers',
        description:
          'Answer some questions that you feel are related to you. By doing so, you make the statistics more reliable. Your contribution matters very much.',
      },
      create: {
        title: '3. Add your own questions',
        description:
          'Customize your new question in terms of a type, category, number of answers it has and more. Add it to the database, so it is instantly visible to other users.',
      },
      share: {
        title: '4. Share links',
        description:
          "Post question link on the internet, if you think it's worth checking out by wider audience.",
      },
    },
    stats: {
      user_zero: 'users registered',
      user_one: 'user registered',
      user: 'users registered',
      question_zero: 'questions created',
      question_one: 'question created',
      question: 'questions created',
      answer_zero: 'answers submitted',
      answer_one: 'answer submitted',
      answer: 'answers submitted',
    },
    latestSurveys: {
      button: 'Latest questions',
    },
    createNewQuestion: {
      button: 'Add',
    },
    goToAuthPage: {
      button: 'Log in / Register',
    },
    topUsers: {
      header: 'Most active users',
    },
    topQuestions: {
      header: 'Most popular questions',
    },
  },
  [Lang.PL]: {
    steps: {
      browse: {
        title: 'Przeglądaj',
        description:
          'Przeglądnij listę sond i zobacz jakie tematy do tej pory interesowały innych użytkowników.',
      },
      answer: {
        title: 'Głosuj',
        description:
          'Odpowiedz na którąś z utworzonych sond. Oddaj swój głos, aby statystyki były bardziej wiarygodne.',
      },
      create: {
        title: 'Dodawaj',
        description:
          'Jeśli masz pomysł na ciekawą sondę dodaj ją, żeby poznać opinię innych użytkowników.',
      },
      share: {
        title: 'Udostępniaj',
        description:
          'Link do sondy możesz udostepnić każdemu, nawet ludziom, którzy nie utworzyli jeszcze konta.',
      },
    },
    stats: {
      user_one: 'użytkownik',
      user: 'użytkowników',
      question_one: 'sonda',
      question: 'sond(y)',
      answer_one: 'zagłosowanie',
      answer: 'zagłosowan(ia)',
    },
    latestSurveys: {
      button: 'Najnowsze sondy',
    },
    createNewQuestion: {
      button: 'Utwórz sondę',
    },
    goToAuthPage: {
      button: 'Zaloguj / Zarejestruj',
    },
    topUsers: {
      header: 'Najaktywniejsi użytkownicy',
    },
    topQuestions: {
      header: 'Najpopularniejsze sondy',
    },
  },
}
