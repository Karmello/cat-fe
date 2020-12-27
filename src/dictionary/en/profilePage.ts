import { humanizeDateTime } from 'client/helpers'

export default {
  header: 'Profile',
  noUserInfo: {
    header: 'Error',
    description: 'No such user found.',
  },
  badge: {
    userSinceInfo: (timestamp: number) => `Joined ${humanizeDateTime(timestamp)}`,
  },
  buttons: {
    usersQuestionsLabel: (username: string) => `${username}'s questions`,
  },
}
