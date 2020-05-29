import dict from 'shared/validation/dictionary'
import { isSameOrBefore } from 'shared/validation/index'

export default (maxDate: string) => (value: string): string =>
  !isSameOrBefore(value, maxDate) && dict.incorrectMsg
