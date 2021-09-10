import { AppError } from 'shared/utils/index'

const { SessionExpired, NoSuchUser, NoSuchQuestion, SomethingWentWrong } = AppError

export default {
  errors: {
    [SessionExpired]: {
      icon: 'circle notched',
      header: 'Error',
      content:
        'Looks like your session expired. You will have to log in again. The app will reload now ...',
      reload: true,
    },
    [SomethingWentWrong]: {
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
      header: 'Error',
      content: 'No such question found.',
    },
  },
}
