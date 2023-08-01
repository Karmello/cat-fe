import dict from 'atw-shared/validation/dictionary'
import { isDateLowerOrEqualMax } from 'atw-shared/validation'

export default (maxDate: string) =>
  (value: string): string =>
    !isDateLowerOrEqualMax(value, maxDate) && dict.incorrectMsg
