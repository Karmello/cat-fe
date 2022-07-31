import times from 'lodash/times'
import { MIN_NUM_OF_ANSWERS } from 'shared/utils'

const values = {
  text: '',
}

times(MIN_NUM_OF_ANSWERS, i => (values[`answer${i + 1}`] = ''))

export default values
