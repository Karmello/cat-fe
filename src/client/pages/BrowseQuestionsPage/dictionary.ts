import { NUM_OF_TOP_QUESTIONS } from 'shared/utils/index'
import { humanizeDateTime } from 'client/helpers'

export default {
  tabs: {
    all: 'All',
    top: `Top ${NUM_OF_TOP_QUESTIONS}`,
    yourQuestions: 'You created',
    yourVotes: 'You answered',
  },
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
