import dict from 'shared/validation/dictionary'
import checkNumber from './index'

describe('checkNumber validation', () => {
  //
  it('should return incorrectMsg', () => {
    expect(checkNumber(1, 5)('7')).toEqual(dict.incorrectMsg)
  })

  it('should return false', () => {
    expect(checkNumber(1, 3)('2')).toBeFalsy()
  })
})
