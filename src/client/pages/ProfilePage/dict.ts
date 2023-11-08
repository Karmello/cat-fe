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
      question_one: 'question created',
      question: 'questions created',
      answer_one: 'answer',
      answer: 'answers',
    },
    buttons: {
      goToQuestions: 'Browse questions',
    },
    contextMenu: {
      changeAvatar: 'Change avatar',
      updatePersonalDetails: 'Update personal details',
    },
    activity: {
      title: 'Latest activity',
      createdAt: 'Created',
      answeredAt: 'Answered',
      terminatedAt: 'Terminated',
      reportedAt: 'Reported',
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
      question_zero: 'pytań',
      question_one: 'pytanie',
      question: 'pytan(ia)',
      answer_zero: 'odpowiedzi',
      answer_one: 'odpowiedź',
      answer: 'odpowiedzi',
    },
    buttons: {
      goToQuestions: 'Przeglądaj pytania',
    },
    contextMenu: {
      changeAvatar: 'Zmień zdjęcie profilowe',
      updatePersonalDetails: 'Aktualizuj dane personalne',
    },
    activity: {
      title: 'Ostatnia aktywność',
      createdAt: 'Dodano',
      answeredAt: 'Odpowiedziano',
      terminatedAt: 'Zakończono',
      reportedAt: 'Zgłoszono',
    },
  },
}
