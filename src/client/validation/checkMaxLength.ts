import dict from 'shared/validation/dictionary'
import { isStringTooLong } from 'shared/validation/index'

export default (max: number) =>
  (value: string): string =>
    isStringTooLong(value, max) && dict.getMaxLengthMsg(max)
