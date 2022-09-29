import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Create new question',
    fields: {
      yourQuestion: 'Question',
      answerNumber: 'Answer {{ n }}',
      numOfAnswers: 'Answers',
      exactNumOfVotes: 'Exact number of selectable answers',
      numOfVotes: 'Selectable answers',
      minNumOfVotes: 'Selectable answers (min)',
      maxNumOfVotes: 'Selectable answers (max)',
      categories: {
        label: 'Categories',
        placeholder: 'Choose (max 3) ...',
        noResultsMessage: 'Nothing to display',
      },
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
