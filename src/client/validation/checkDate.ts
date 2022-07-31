import dict from 'shared/validation/dictionary'
import { isDateLessOrEqualMax } from 'shared/validation'

export default (maxDate: string) =>
  (value: string): string =>
    !isDateLessOrEqualMax(value, maxDate) && dict.incorrectMsg
