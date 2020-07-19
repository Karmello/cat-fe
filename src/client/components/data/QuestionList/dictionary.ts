import { humanizeDateTime } from 'client/helpers'

export default {
  table: {
    columns: {
      no: 'No.',
      content: 'Question',
    },
    content: {
      getCreationDateInfo: (timestamp: number) => `Created ${humanizeDateTime(timestamp)}`,
      getAnsweredTimesInfo: (votes: number) => `Answered by ${votes} user${votes !== 1 ? 's' : ''}`,
    },
  },
}
