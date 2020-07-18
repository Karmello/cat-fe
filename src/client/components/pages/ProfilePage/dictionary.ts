import { humanizeDateTime } from 'client/helpers/index'

export default {
  getUserSinceInfo: (timestamp: number) => `Joined ${humanizeDateTime(timestamp)}`,
}
