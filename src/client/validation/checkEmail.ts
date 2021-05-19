import dict from 'shared/validation/dictionary'
import { isEmailValid } from 'shared/validation/index'

export default (value: string): string => !isEmailValid(value) && dict.invalidMsg
