import { AppError } from 'shared/utils/index'

const { NoSuchUserError, NoSuchQuestionError, TokenExpired, SomethingWentWrong } = AppError

export default {
  errors: {
    [TokenExpired]: {
      icon: 'circle notched',
      header: 'Error',
      content:
        'Looks like your session expired. You will have to log in again. The app will reload now ...',
      reload: true,
    },
    [NoSuchUserError]: {
      icon: 'user',
      header: 'Error',
      content: 'No such user found.',
    },
    [NoSuchQuestionError]: {
      icon: 'question circle outline',
      header: 'Error',
      content: 'No such question found.',
    },
    [SomethingWentWrong]: {
      icon: 'circle notched',
      header: 'Error',
      content: 'Looks like something went wrong. The app will reload now ...',
      reload: true,
    },
  },
}
