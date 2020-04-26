export const answerMock = {
  answers: [{ selected: false }, { selected: false }, { selected: false }, { selected: false }],
  answer: '',
}

export const newQuestionMock = {
  text: "What's your favourite drink ?",
  answers: [{ text: 'Water' }, { text: 'Tea' }, { text: 'Coffee' }, { text: 'Beer' }],
  options: {
    multipleChoice: true,
  },
}

export const dbQuestionMock = {
  _id: '123412341234123412341234',
  no: 99,
  text: "What's your favourite drink ?",
  answers: [
    { _id: '5386', text: 'Water', votes: [] },
    { _id: '2865', text: 'Tea', votes: [] },
    { _id: '4874', text: 'Coffee', votes: [] },
    { _id: '2648', text: 'Beer', votes: [] },
  ],
  options: {
    multipleChoice: true,
  },
}
