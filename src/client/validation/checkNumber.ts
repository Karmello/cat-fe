import dict from 'atw-shared/validation/dictionary'
import { isNumberWithinBoundaries } from 'atw-shared/validation'

export default (min: number, max: number) =>
  (value: string): string =>
    !isNumberWithinBoundaries(Number(value), min, max) && dict.incorrectMsg
