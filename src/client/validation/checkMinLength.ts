import dict from 'atw-shared/validation/dictionary'
import { isStringTooShort } from 'atw-shared/validation'

export default (min: number) =>
  (value: string): string =>
    isStringTooShort(value, min) && dict.getMinLengthMsg(min)
