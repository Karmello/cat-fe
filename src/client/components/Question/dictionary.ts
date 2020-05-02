import { QUESTION_FORM_INPUT_MAX_LENGTH, MAX_NUM_OF_ANSWERS, IQuestion } from 'shared/utils/index'
import { timestampToDate } from 'client/helpers'

export default {
  header: {
    avatar: 'Q',
    title: {
      new: 'Create new question',
      existing: 'Answer the question',
      answered: 'Question stats',
    },
    subheader: {
      desing: `You can add up to ${MAX_NUM_OF_ANSWERS} answers. Each field can have up to ${QUESTION_FORM_INPUT_MAX_LENGTH} characters.`,
      preview: 'Preview',
      existing: (inputData: IQuestion) =>
        `#${inputData.no}, created on ${timestampToDate(inputData.timestamp)}`,
    },
  },
  question: {
    label: 'Your question',
  },
  answers: {
    getLabel: (no: number): string => `Answer ${no}`,
    buttons: {
      add: '+',
      remove: '-',
    },
  },
  options: {
    choiceMode: {
      single: 'Single choice mode',
      multiple: 'Multiple choice mode',
    },
  },
  actions: {
    preview: 'Question preview',
    reset: 'Reset form',
    back: 'Back',
    create: 'Create',
    answer: 'Submit your answer',
  },
  stats: {
    getTotalVotesText: (total: number) => `vote${total > 1 ? 's' : ''} in total`,
    getAnswerLabel: (i: number) => `A${i + 1}`,
  },
  errorMsgs: {
    required: 'Required field',
    wrongLength: (max: number) => `Must be ${max} characters or less`,
  },
}
