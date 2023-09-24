import { CreateQuestionFormValues } from 'client/utils'

export const oneOfTwo = {
  categories: ['sport'],
  text: 'Ronaldo or Messi ?',
  options: {
    1: 'CR9',
    2: 'Leo',
  },
  numOfOptions: 2,
  multiChoice: false,
  numOfSelectableOptions: 1,
  rangeOfSelectableOptions: [1, 1],
  canBeReanswered: false,
} as CreateQuestionFormValues
