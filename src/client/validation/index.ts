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

export const checkCharacters = (value: string): string => {
  const regexp = new RegExp(/^.*?(?=[`~^@#%&$*,.:;'"<>\-_=+!?\\/({[|\]})]).*$/)
  if (regexp.test(value)) return dict.wrongCharMsg
}
