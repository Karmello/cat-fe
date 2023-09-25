export const oneOfTwo = {
  text: 'Ronaldo or Messi ?',
  categories: ['sport'],
  numOfOptions: 2,
  multiChoice: false,
  exactNumOfSelectableOptions: true,
  numOfSelectableOptions: 2,
  rangeOfSelectableOptions: [1, 2],
  canBeReanswered: false,
  options: {
    1: 'CR9',
    2: 'Leo',
  },
}

export const multiChoice = {
  text: 'Which countries have you visited ?',
  categories: ['geography', 'traveling'],
  numOfOptions: 10,
  multiChoice: true,
  exactNumOfSelectableOptions: false,
  numOfSelectableOptions: 2,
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
