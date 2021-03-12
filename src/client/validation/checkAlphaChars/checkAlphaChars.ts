import dict from 'shared/validation/dictionary'
import { doesStringNotContainAlphaChars } from 'shared/validation/index'

export default (isPassword?: boolean) => (value: string): string =>
  !doesStringNotContainAlphaChars(value, isPassword) && dict.invalidCharMsg
