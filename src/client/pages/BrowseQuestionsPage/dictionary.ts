import { NUM_OF_TOP_QUESTIONS } from 'shared/utils/index'

export default {
  tabs: ['All', `Top ${NUM_OF_TOP_QUESTIONS}`],
  table: {
    noColLabel: 'No.',
    createdAtColLabel: 'Created at',
    questionColLabel: 'Question',
    votesColLabel: 'Votes',
  },
}
