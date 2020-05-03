import dict from './dictionary'

export const checkPresence = (value?: any) => {
  if (!value) return dict.requiredMsg
}

export const checkMaxLength = (max: number) => value => {
  if (value && value.length > max) return dict.getWrongLengthMsg(max)
}
