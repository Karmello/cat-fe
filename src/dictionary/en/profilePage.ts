import { humanizeDateTime } from 'client/helpers'

export default {
  header: 'Profile',
  badge: {
    userSinceInfo: (timestamp: number) => `Joined ${humanizeDateTime(timestamp)}`,
  },
  buttons: {
    usersQuestionsLabel: (username: string) => `${username}'s questions`,
  },
}
