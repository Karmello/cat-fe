import moment from 'moment/moment'
import dict from './dictionary'

export const checkPresence = (value?: string): string => !value && dict.requiredMsg

export const checkMinLength = (min: number) => (value: string): string =>
  value && value.length < min && dict.getMinLengthMsg(min)

export const checkMaxLength = (max: number) => (value: string): string =>
  value && value.length > max && dict.getMaxLengthMsg(max)

export const checkAlphaChars = (isPassword?: boolean) => (value: string): string =>
  ((!isPassword && !new RegExp(/^([a-zA-Z0-9_]+)$/).test(value)) ||
    !new RegExp(/^([a-zA-Z0-9_!@#$%-+=?]+)$/).test(value)) &&
  dict.invalidCharMsg

export const checkEmail = (value: string): string =>
  !new RegExp(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/).test(value) && dict.invalidFormatMsg

export const checkDate = (maxDate: string) => (value: string): string => {
  console.log({ maxDate, value })
  return moment(value).isAfter(maxDate) && dict.invalidMsg
}
