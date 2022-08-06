import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Create new question',
    fields: {
      yourQuestion: 'Your question',
      maxSelectableAnswers: 'Max selectable answers:',
      numOfAnswers: 'Number of answers:',
      multipleChoiceMode: 'Multiple choice mode',
      answerNumber: (no: number): string => `Answer ${no}`,
    },
    buttons: {
      preview: 'Preview',
      create: 'Create',
      back: 'Back',
      add: 'Add',
      remove: 'Remove',
      clear: 'Clear',
    },
    loader: 'Submitting ...',
    error: 'Could not create new question. Please try again.',
  },
}
