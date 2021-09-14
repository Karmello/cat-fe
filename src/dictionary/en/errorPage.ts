import { AppError } from 'shared/utils/index'

const { NoSuchUser, NoSuchQuestion, SomethingWentWrong, AuthenticationFailed } = AppError

export default {
  errors: {
    [SomethingWentWrong]: {
      icon: 'circle notched',
      header: 'Error',
      content: 'Looks like something went wrong. The app will reload now ...',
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
      header: 'Error',
      content: 'No such user found.',
    },
    [NoSuchQuestion]: {
      icon: 'question circle outline',
      header: 'Error',
      content: 'No such question found.',
    },
  },
}
