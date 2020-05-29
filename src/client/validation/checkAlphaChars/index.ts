import dict from 'shared/validation/dictionary'
import { doesNotContainAlphaChars } from 'shared/validation/index'

export default (isPassword?: boolean) => (value: string): string =>
  !doesNotContainAlphaChars(value, isPassword) && dict.invalidCharMsg
