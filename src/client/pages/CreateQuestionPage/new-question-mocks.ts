import { CreateQuestionFormValues } from 'client/utils'

export const oneOfTwo = {
  categories: ['sport'],
  text: 'Ronaldo or Messi ?',
  options: {
    1: 'CR9',
    2: 'Messi',
  },
  numOfOptions: 2,
  numOfSelectableOptions: [1, 1],
  canBeReanswered: false,
} as CreateQuestionFormValues
