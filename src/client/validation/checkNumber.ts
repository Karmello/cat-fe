import dict from 'shared/validation/dictionary'
import { isNumberWithinBoundaries } from 'shared/validation'

export default (min: number, max: number) =>
  (value: string): string =>
    !isNumberWithinBoundaries(Number(value), min, max) && dict.incorrectMsg
