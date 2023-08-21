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
      question_one: 'survey created',
      question: 'surveys created',
      answer_one: 'survey submission',
      answer: 'survey submissions',
    },
    buttons: {
      goToQuestions: 'Browse surveys',
    },
    contextMenu: {
      changeAvatar: 'Change avatar',
      updatePersonalDetails: 'Update personal details',
    },
    activity: {
      title: 'You latest activity',
      created: 'Created',
      answered: 'Answered',
      terminated: 'Terminated',
      reported: 'Reported',
    },
  },
  [Lang.PL]: {
    header: 'Profil użytkownika',
    badge: {
      userSinceInfo: 'Dołączył(a) {{ timePassed }}',
      emailStatus: {
        confirmed: 'Email potwierdzony',
        notConfirmed: 'Email nie potwierdzony',
      },
      fullAccount: 'Pełne konto',
    },
    stats: {
      question_zero: 'ankiet',
      question_one: 'ankieta',
      question: 'ankiet(y)',
      answer_zero: 'zagłosowań',
      answer_one: 'zagłosowanie',
      answer: 'zagłosowan(ia)',
    },
    buttons: {
      goToQuestions: 'Przeglądaj ankiety',
    },
    contextMenu: {
      changeAvatar: 'Zmień zdjęcie profilowe',
      updatePersonalDetails: 'Aktualizuj dane personalne',
    },
    activity: {
      title: 'Twoja ostatnia aktywność',
      created: 'Dodano',
      answered: 'Odpowiedziano',
      terminated: 'Zakończono',
      reported: 'Zgłoszono',
    },
  },
}
