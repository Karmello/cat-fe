import dict from 'shared/validation/dictionary'
import { isStringNotTooLong } from 'shared/validation/index'

export default (max: number) => (value: string): string =>
  !isStringNotTooLong(value, max) && dict.getMaxLengthMsg(max)
