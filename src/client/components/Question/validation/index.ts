import dict from './../dictionary'

const { required, wrongLength } = dict.errorMsgs

export const checkPresence = (value?: any) => {
  if (!value) return required
}

export const checkMaxLength = (max: number) => value => {
  if (value && value.length > max) return wrongLength(max)
}
