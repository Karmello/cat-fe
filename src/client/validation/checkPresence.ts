import dict from 'shared/validation/dictionary'
import { isValueDefined } from 'shared/validation/index'

export default (value?: string): string => !isValueDefined(value) && dict.requiredMsg
