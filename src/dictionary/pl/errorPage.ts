import { AppError } from 'shared/utils/index'

const { NoSuchUser, NoSuchQuestion, SomethingWentWrong } = AppError

export default {
  errors: {
    [SomethingWentWrong]: {
      icon: 'circle notched',
      header: 'Błąd',
      content: 'Wygląda na to, że coś poszło nie tak. Aplikacja załaduje się teraz ponownie ...',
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
