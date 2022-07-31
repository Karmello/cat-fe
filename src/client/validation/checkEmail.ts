import dict from 'atw-shared/validation/dictionary'
import { isEmailValid } from 'atw-shared/validation'

export default (value: string): string => !isEmailValid(value) && dict.invalidMsg
