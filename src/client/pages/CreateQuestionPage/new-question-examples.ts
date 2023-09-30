import { QuestionType } from 'atw-shared/utils'

const EXAMPLES = {
  [QuestionType.SingleChoice]: {
    type: QuestionType.SingleChoice,
    text: 'Ronaldo or Messi ?',
    categories: ['sport'],
    numOfOptions: 2,
    numOfSelectableOptions: 1,
    rangeOfSelectableOptions: [1, 2],
    canBeReanswered: false,
    options: {
      1: 'CR9',
      2: 'Leo',
    },
  },
  [QuestionType.MultiChoiceRange]: {
    type: QuestionType.MultiChoiceRange,
    text: 'Which countries have you visited ?',
    categories: ['geography', 'traveling'],
    numOfOptions: 10,
    numOfSelectableOptions: 1,
    rangeOfSelectableOptions: [1, 10],
    canBeReanswered: true,
    options: {
      1: 'Greece',
      2: 'Spain',
      3: 'USA',
      4: 'UK',
      5: 'Egypt',
      6: 'Germany',
      7: 'Italy',
      8: 'Portugal',
      9: 'Brazil',
      10: 'Argentina',
    },
  },
  [QuestionType.Rating]: {
    type: QuestionType.Rating,
    text: 'Rate your computer skills on a scale of 1 to 5',
    categories: ['technology'],
    numOfOptions: 5,
    numOfSelectableOptions: 1,
    rangeOfSelectableOptions: [1, 2],
    canBeReanswered: true,
    options: {
      1: '1',
      2: '2',
      3: '3',
      4: '4',
      5: '5',
    },
  },
}

export default EXAMPLES
