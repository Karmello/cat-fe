import dict from './dictionary'

export const checkPresence = (value?: string): string => {
  if (!value) return dict.requiredMsg
}

export const checkMinLength = (min: number) => (value: string): string => {
  if (value && value.length < min) return dict.getMinLengthMsg(min)
}

export const checkMaxLength = (max: number) => (value: string): string => {
  if (value && value.length > max) return dict.getMaxLengthMsg(max)
}

export const checkAlphaChars = (value: string): string => {
  const regexp = new RegExp(/^([a-zA-Z0-9_]+)$/)
  if (!regexp.test(value)) return dict.invalidCharMsg
}

export const checkEmail = (value: string): string => {
  const regexp = new RegExp(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/)
  if (!regexp.test(value)) return dict.invalidFormatMsg
}
