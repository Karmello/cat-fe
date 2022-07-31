import dict from 'shared/validation/dictionary'
import { isStringTooShort } from 'shared/validation'

export default (min: number) =>
  (value: string): string =>
    isStringTooShort(value, min) && dict.getMinLengthMsg(min)
