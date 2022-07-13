import dict from 'shared/validation/dictionary'
import { isNumberWithinBoundaries } from 'shared/validation/index'

export default (min: number, max: number) =>
  (value: string): string =>
    !isNumberWithinBoundaries(Number(value), min, max) && dict.incorrectMsg
