import { PageError } from 'utils/index'

export default {
  errors: {
    [PageError.NoSuchUserError]: {
      icon: 'user',
      header: 'Error',
      content: 'No such user found.',
    },
    [PageError.NoSuchQuestionError]: {
      icon: 'question circle outline',
      header: 'Error',
      content: 'No such question found.',
    },
    [PageError.TokenExpired]: {
      icon: 'circle notched',
      header: 'Error',
      content:
        'Looks like your session expired. You will have to log in again. The app will reload now ...',
      reload: true,
    },
    [PageError.SomethingWentWrong]: {
      icon: 'circle notched',
      header: 'Error',
      content: 'Looks like something went wrong. The app will reload now ...',
      reload: true,
    },
  },
}
