import { MIN_NUM_OF_ANSWERS } from 'utils/index'
import { newQuestionMock } from 'mocks/questions'

const values = {
  question: '',
  answers: {},
  options: {
    multipleChoice: false,
  },
}

Array.from({ length: MIN_NUM_OF_ANSWERS }, (v, i) => i + 1).forEach(
  n => (values.answers[`answer${n}`] = '')
)

// export default values
export default newQuestionMock
