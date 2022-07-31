import dict from 'shared/validation/dictionary'
import { hasCredentialAllCharsValid } from 'shared/validation'

export default (isPassword?: boolean) =>
  (value: string): string =>
    !hasCredentialAllCharsValid(value, isPassword) && dict.invalidCharMsg
