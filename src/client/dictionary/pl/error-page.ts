import { AppError } from 'atw-shared/utils'

const {
  NoSuchUser,
  NoSuchQuestion,
  SomethingWentWrong,
  AuthenticationFailed,
  IllegalAction,
} = AppError

export default {
  errors: {
    [IllegalAction]: {
      icon: 'circle notched',
      header: 'Błąd',
      content:
        'Wygląda na to, że coś poszło nie tak. Aplikacja załaduje się teraz ponownie ...',
      reload: true,
    },
    [SomethingWentWrong]: {
      icon: 'circle notched',
      header: 'Błąd',
      content:
        'Wygląda na to, że coś poszło nie tak. Aplikacja załaduje się teraz ponownie ...',
      reload: true,
    },
    [AuthenticationFailed]: {
      icon: 'circle notched',
      header: 'Error',
      content: 'Looks like something went wrong. The app will reload now ...',
      reload: true,
    },
    [NoSuchUser]: {
      icon: 'user',
      header: 'Błąd',
      content: 'Użytkownik nie istnieje.',
    },
    [NoSuchQuestion]: {
      icon: 'question circle outline',
      header: 'Błąd',
      content: 'Ankieta nie istnieje.',
    },
  },
}
