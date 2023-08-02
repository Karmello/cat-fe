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
        singular: 'Survey',
        plural: 'Surveys',
      },
      answer: {
        singular: 'survey submission',
        plural: 'survey submissions',
      },
    },
    buttons: {
      goToQuestions: 'Browse surveys',
    },
    contextMenu: {
      changeAvatar: 'Change avatar',
      updatePersonalDetails: 'Update personal details',
    },
  },
  [Lang.PL]: {
    header: 'Profil użytkownika',
    badge: {
      userSinceInfo: 'Zarejestrowany {{ timePassed }}',
      emailStatus: {
        confirmed: 'Email potwierdzony',
        notConfirmed: 'Email nie potwierdzony',
      },
      fullAccount: 'Pełne konto',
    },
    stats: {
      question: {
        singular: 'Ankiety',
        plural: 'Ankiety',
      },
      answer: {
        singular: 'Odpowiedzi',
        plural: 'Odpowiedzi',
      },
    },
    buttons: {
      goToQuestions: 'Przeglądaj ankiety',
    },
    contextMenu: {
      changeAvatar: 'Zmień zdjęcie profilowe',
      updatePersonalDetails: 'Aktualizuj dane personalne',
    },
  },
}
