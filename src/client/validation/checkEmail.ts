import dict from 'shared/validation/dictionary'
import { isEmailValid } from 'shared/validation'

export default (value: string): string => !isEmailValid(value) && dict.invalidMsg
