import dict from 'shared/validation/dictionary'

import {
  isDefined,
  isNotTooShort,
  isNotTooLong,
  doesNotContainAlphaChars,
  isValidEmail,
  isBeforeMaxDate,
} from 'shared/validation/index'

export const checkPresence = (value?: string): string => !isDefined(value) && dict.requiredMsg

export const checkMinLength = (min: number) => (value: string): string =>
  !isNotTooShort(value, min) && dict.getMinLengthMsg(min)

export const checkMaxLength = (max: number) => (value: string): string =>
  !isNotTooLong(value, max) && dict.getMaxLengthMsg(max)

export const checkAlphaChars = (isPassword?: boolean) => (value: string): string =>
  !doesNotContainAlphaChars(value, isPassword) && dict.invalidCharMsg

export const checkEmail = (value: string): string => !isValidEmail(value) && dict.invalidMsg

export const checkDate = (maxDate: string) => (value: string): string => {
  console.log(maxDate, value)
  return !isBeforeMaxDate(value, maxDate) && dict.incorrectMsg
}
