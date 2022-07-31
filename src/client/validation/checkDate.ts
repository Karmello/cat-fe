import dict from 'atw-shared/validation/dictionary'
import { isDateLessOrEqualMax } from 'atw-shared/validation'

export default (maxDate: string) =>
  (value: string): string =>
    !isDateLessOrEqualMax(value, maxDate) && dict.incorrectMsg
