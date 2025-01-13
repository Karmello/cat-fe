import { QuestionType } from 'cat-shared/utils'

const EXAMPLES = {
  [QuestionType.SingleChoice]: {
    type: QuestionType.SingleChoice,
    categories: ['sport'],
    text: 'Ronaldo or Messi ?',
    numOfOptions: 2,
    options: {
      1: 'CR9',
      2: 'Leo',
    },
  },
}

export default EXAMPLES
