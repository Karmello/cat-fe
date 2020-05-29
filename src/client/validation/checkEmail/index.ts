import dict from 'shared/validation/dictionary'
import { isValidEmail } from 'shared/validation/index'

export default (value: string): string => !isValidEmail(value) && dict.invalidMsg
