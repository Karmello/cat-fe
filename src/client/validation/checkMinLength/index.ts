import dict from 'shared/validation/dictionary'
import { isStringNotTooShort } from 'shared/validation/index'

export default (min: number) => (value: string): string =>
  !isStringNotTooShort(value, min) && dict.getMinLengthMsg(min)
