import dict from 'atw-shared/validation/dictionary'
import { isValueDefined } from 'atw-shared/validation'

export default (value?: string): string => !isValueDefined(value) && dict.requiredMsg
