import { MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'utils/index'

export const onAddAnswerClick = (currentNumOfAnswers: number, setCurrentNumOfAnswers) => {
  if (currentNumOfAnswers < MAX_NUM_OF_ANSWERS) {
    setCurrentNumOfAnswers(currentNumOfAnswers + 1)
  }
}

export const onRemoveAnswerClick = (currentNumOfAnswers: number, setCurrentNumOfAnswers) => {
  if (currentNumOfAnswers > MIN_NUM_OF_ANSWERS) {
    setCurrentNumOfAnswers(currentNumOfAnswers - 1)
  }
}
