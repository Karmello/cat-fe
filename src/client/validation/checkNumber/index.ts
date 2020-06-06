import dict from 'shared/validation/dictionary'
import { isNumberWithinBoundaries } from 'shared/validation/index'

export default (min: number, max: number) => (value: number): string =>
  !isNumberWithinBoundaries(value, min, max) && dict.incorrectMsg
