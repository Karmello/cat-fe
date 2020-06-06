import dict from 'shared/validation/dictionary'
import { isDateSameOrBefore } from 'shared/validation/index'

export default (maxDate: string) => (value: string): string =>
  !isDateSameOrBefore(value, maxDate) && dict.incorrectMsg
