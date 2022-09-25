import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Create new question',
    fields: {
      yourQuestion: 'Question',
      answerNumber: 'Answer {{ n }}',
      numOfAnswers: 'Number of answers',
      exactNumOfVotes: 'Exact number of votes',
      numOfVotes: 'Number of votes',
      minNumOfVotes: 'Min number of votes',
      maxNumOfVotes: 'Max number of votes',
    },
    buttons: {
      create: 'Create',
      back: 'Back',
      add: 'Add',
      remove: 'Remove',
    },
    loader: 'Submitting ...',
    error: 'Could not create new question. Please try again.',
  },
}
