import dict from 'shared/validation/dictionary'
import { isNotTooLong } from 'shared/validation/index'

export default (max: number) => (value: string): string =>
  !isNotTooLong(value, max) && dict.getMaxLengthMsg(max)
