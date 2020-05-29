import dict from 'shared/validation/dictionary'
import { isNotTooShort } from 'shared/validation/index'

export default (min: number) => (value: string): string =>
  !isNotTooShort(value, min) && dict.getMinLengthMsg(min)
