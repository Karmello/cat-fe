import dict from 'shared/validation/dictionary'
import checkMinLength from './index'

describe('checkMinLength validation', () => {
  //
  it('should return min length message', () => {
    const min = 25
    expect(checkMinLength(min)('too short string')).toEqual(dict.getMinLengthMsg(min))
  })

  it('should return false', () => {
    const min = 5
    expect(checkMinLength(min)('string')).toBeFalsy()
  })
})
