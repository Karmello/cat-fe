export default {
  getTextPlaceholder: (minLength: number, maxLength: number) =>
    minLength && maxLength ? `${minLength} - ${maxLength} chars` : '',
  emailPlaceholder: 'example@domain.com',
}
