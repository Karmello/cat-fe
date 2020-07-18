import { humanizeDateTime, dateToAge } from 'client/helpers/index'

export default {
  getUserSinceInfo: (timestamp: number) => `Joined ${humanizeDateTime(timestamp)}`,
  getAgeInfo: (date: string) => `${dateToAge(date)} years old`,
}
