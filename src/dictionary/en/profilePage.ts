import { humanizeDateTime } from 'client/helpers'

export default {
  header: 'Profile',
  badge: {
    userSinceInfo: (timestamp: number) => `Joined ${humanizeDateTime(timestamp)}`,
    activatedIconTitle: 'Activated',
  },
  buttons: {
    usersQuestionsLabel: (username: string) => `${username}'s questions`,
  },
  stats: {
    questions: 'Questions',
  },
}
