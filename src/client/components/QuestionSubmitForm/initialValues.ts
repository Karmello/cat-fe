import times from 'lodash/times'
import { MAX_NUM_OF_ANSWERS } from 'shared/utils'

const values = {
  answers: [],
  answer: '',
}

times(MAX_NUM_OF_ANSWERS, () => values.answers.push({ selected: false }))

export default values
