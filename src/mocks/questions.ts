export const answerMock = {
  answers: [{ selected: true }, { selected: false }, { selected: false }, { selected: false }],
  answer: '',
}

export const newQuestionMock = {
  text: "What's your favourite drink ?",
  answers: [{ text: 'Water' }, { text: 'Tea' }, { text: 'Coffee' }, { text: 'Beer' }],
  options: {
    multipleChoice: true,
    maxSelectable: 3,
  },
}

export const dbQuestionMock = {
  _id: '123412341234123412341234',
  userId: '123412341234123412341234',
  timestamp: 1566462725620,
  text: "What's your favourite drink ?",
  answers: [
    { text: 'Water', votesInfo: { length: 200, didVote: true }, votes: [] },
    { text: 'Tea', votesInfo: { length: 99, didVote: false }, votes: [] },
    { text: 'Coffee', votesInfo: { length: 50, didVote: true }, votes: [] },
    { text: 'Beer', votesInfo: { length: 37, didVote: true }, votes: [] },
  ],
  answeredTimes: 300,
  options: {
    multipleChoice: true,
    maxSelectable: 3,
  },
  watchers: [],
  reports: [],
  watched: false,
  reported: false,
}

export const dbQuestionMock2 = {
  _id: '123412341234123412341234',
  userId: '123412341234123412341234',
  timestamp: 1566462725620,
  text: "What's your favourite drink ?",
  answers: [
    { text: 'Water', votesInfo: { length: 200, didVote: false }, votes: [] },
    { text: 'Tea', votesInfo: { length: 99, didVote: false }, votes: [] },
    { text: 'Coffee', votesInfo: { length: 50, didVote: false }, votes: [] },
    { text: 'Beer', votesInfo: { length: 37, didVote: false }, votes: [] },
  ],
  answeredTimes: 300,
  options: {
    multipleChoice: true,
    maxSelectable: 3,
  },
  watchers: [],
  reports: [],
  watched: false,
  reported: false,
}

export const dbQuestionMock3 = {
  _id: '123412341234123412341234',
  userId: '123412341234123412341234',
  timestamp: 1566462725620,
  text: "What's your favourite drink ?",
  answers: [
    { text: 'Water', votesInfo: { length: 200, didVote: false }, votes: [] },
    { text: 'Tea', votesInfo: { length: 99, didVote: false }, votes: [] },
    { text: 'Coffee', votesInfo: { length: 50, didVote: false }, votes: [] },
    { text: 'Beer', votesInfo: { length: 37, didVote: false }, votes: [] },
  ],
  answeredTimes: 300,
  options: {
    multipleChoice: false,
    maxSelectable: 1,
  },
  watchers: [],
  reports: [],
  watched: false,
  reported: false,
}
