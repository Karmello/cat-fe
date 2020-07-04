import { MAX_NUM_OF_ANSWERS, IQuestion } from 'shared/utils/index'

const dict = {
  header: {
    title: {
      new: 'Create new question',
      existing: 'Answer the question',
      answered: 'Question stats',
    },
    subheader: {
      desing: `You can add up to ${MAX_NUM_OF_ANSWERS} answers.`,
      preview: 'Preview',
      existing: (inputData: IQuestion) => `#${inputData.no}`,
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
    maxSelectable: 'Max selectable',
  },
  actions: {
    preview: 'Question preview',
    reset: 'Reset form',
    back: 'Back',
    create: 'Create',
    answer: 'Submit your answer',
  },
}

export default dict
