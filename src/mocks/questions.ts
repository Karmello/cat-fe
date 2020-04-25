export const newQuestionMock = {
  text: "What's your favourite drink ?",
  answers: [{ text: 'Water' }, { text: 'Tea' }, { text: 'Coffee' }, { text: 'Beer' }],
  options: {
    multipleChoice: false,
  },
}

export const existingQuestionMock = {
  _id: '5555',
  text: "What's your favourite drink ?",
  answers: [
    { _id: '5386', text: 'Water', votes: 4 },
    { _id: '2865', text: 'Tea', votes: 2 },
    { _id: '4874', text: 'Coffee', votes: 15 },
    { _id: '2648', text: 'Beer', votes: 10 },
  ],
  options: {
    multipleChoice: true,
  },
}
