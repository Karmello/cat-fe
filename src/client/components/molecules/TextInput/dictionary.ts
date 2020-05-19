export default {
  getTextPlaceholder: (minLength: number, maxLength: number) => {
    if (minLength && maxLength) {
      return `${minLength} - ${maxLength} chars`
    } else if (minLength) {
      return `${minLength} chars at min`
    } else if (maxLength) {
      return `${maxLength} chars at max`
    }
  },
  emailPlaceholder: 'example@domain.com',
}
