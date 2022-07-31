import dict from 'atw-shared/validation/dictionary'
import { hasCredentialAllCharsValid } from 'atw-shared/validation'

export default (isPassword?: boolean) =>
  (value: string): string =>
    !hasCredentialAllCharsValid(value, isPassword) && dict.invalidCharMsg
