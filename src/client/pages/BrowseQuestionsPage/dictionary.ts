import { NUM_OF_TOP_QUESTIONS } from 'shared/utils/index'
import { humanizeDateTime } from 'client/helpers'

export default {
  tabs: {
    all: 'All',
    top: `Top ${NUM_OF_TOP_QUESTIONS}`,
    yourQuestions: 'Your questions',
    yourVotes: 'Your votes',
  },
  table: {
    columns: {
      no: 'No.',
      content: 'Question',
    },
    content: {
      getCreationDateInfo: (timestamp: number) => `Created ${humanizeDateTime(timestamp)}`,
      getNumOfVotesInfo: (votes: number) => `Votes: ${votes}`,
    },
  },
}
