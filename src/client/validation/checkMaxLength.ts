import dict from 'atw-shared/validation/dictionary'
import { isStringTooLong } from 'atw-shared/validation'

export default (max: number) =>
  (value: string): string =>
    isStringTooLong(value, max) && dict.getMaxLengthMsg(max)
