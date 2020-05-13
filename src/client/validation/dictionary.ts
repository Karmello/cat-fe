export default {
  requiredMsg: 'is required',
  wrongCharMsg: 'contains wrong character(s)',
  getMinLengthMsg: (min: number) => `must be ${min} character${min !== 1 ? 's' : ''} at minimum`,
  getMaxLengthMsg: (max: number) => `must be ${max} character${max !== 1 ? 's' : ''} at maximum`,
}
