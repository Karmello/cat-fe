import { AppError, Lang } from 'atw-shared/utils'

const {
  NoSuchUser,
  NoSuchQuestion,
  SomethingWentWrong,
  AuthenticationFailed,
  IllegalAction,
} = AppError

export default {
  [Lang.EN]: {
    errors: {
      [IllegalAction]: {
        icon: 'circle notched',
        header: 'Error',
        content: 'Looks like something went wrong. The app will reload now ...',
        reload: true,
      },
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
  },
}
