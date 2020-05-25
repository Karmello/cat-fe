import dict from 'shared/validation/dictionary'
import checkMaxLength from './index'

describe('checkMaxLength validation', () => {
  //
  it('should return max length message', () => {
    const max = 5
    expect(checkMaxLength(max)('too long string')).toEqual(dict.getMaxLengthMsg(max))
  })

  it('should return false', () => {
    const max = 25
    expect(checkMaxLength(max)('string')).toBeFalsy()
  })
})
