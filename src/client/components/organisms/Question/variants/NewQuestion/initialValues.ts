import times from 'lodash/times'
import { MIN_NUM_OF_ANSWERS } from 'shared/utils/index'

const values = {
  text: '',
  answers: [],
  options: {
    multipleChoice: false,
    maxSelectable: '1',
  },
}

times(MIN_NUM_OF_ANSWERS, () => values.answers.push({ text: '' }))

export default values
