export default {
  requiredMsg: 'is required',
  invalidCharMsg: 'contains invalid character(s)',
  invalidFormatMsg: 'has invalid format',
  invalidMsg: 'is invalid',
  getMinLengthMsg: (min: number) => `must be ${min} character${min !== 1 ? 's' : ''} at minimum`,
  getMaxLengthMsg: (max: number) => `must be ${max} character${max !== 1 ? 's' : ''} at maximum`,
}
