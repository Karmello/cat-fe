import { QuestionType } from 'atw-shared/utils'

export const oneOfTwo = {
  type: QuestionType.Ranking,
  text: 'Ronaldo or Messi ?',
  categories: ['sport'],
  numOfOptions: 2,
  multiChoice: false,
  exactNumOfSelectableOptions: true,
  numOfSelectableOptions: 1,
  rangeOfSelectableOptions: [1, 2],
  canBeReanswered: false,
  options: {
    1: 'CR9',
    2: 'Leo',
  },
}

export const multiChoice = {
  type: QuestionType.Ranking,
  text: 'Which countries have you visited ?',
  categories: ['geography', 'traveling'],
  numOfOptions: 10,
  multiChoice: true,
  exactNumOfSelectableOptions: false,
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
}

export const rating = {
  type: QuestionType.Rating,
  text: 'Rate your computer skills on a scale of 1 to 5',
  categories: ['technology'],
  numOfOptions: 5,
  multiChoice: false,
  exactNumOfSelectableOptions: true,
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
}
