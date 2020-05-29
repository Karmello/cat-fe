import dict from 'shared/validation/dictionary'
import { isDefined } from 'shared/validation/index'

export default (value?: string): string => !isDefined(value) && dict.requiredMsg
