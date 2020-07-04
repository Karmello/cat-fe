import times from 'lodash/times'
import { MIN_NUM_OF_ANSWERS } from 'shared/utils/index'

const values = {
  answers: [],
  answer: '',
}

times(MIN_NUM_OF_ANSWERS, () => values.answers.push({ selected: false }))

export default values
