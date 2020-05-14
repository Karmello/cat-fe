export default {
  getTextPlaceholder: (minLength: number, maxLength: number) => {
    if (minLength && maxLength) {
      return `${minLength} - ${maxLength} chars`
    } else if (minLength) {
      return `${minLength} chars at minimum`
    } else if (maxLength) {
      return `${maxLength} chars at maximum`
    }
  },
  emailPlaceholder: 'example@domain.com',
}
