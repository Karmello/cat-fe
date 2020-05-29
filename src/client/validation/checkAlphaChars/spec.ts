import dict from 'shared/validation/dictionary'
import checkAlphaChars from './index'

describe('checkAlphaChars validation', () => {
  //
  it('should return invalid char message', () => {
    expect(checkAlphaChars(false)('string&')).toEqual(dict.invalidCharMsg)
  })

  it('should return false', () => {
    expect(checkAlphaChars(false)('string')).toBeFalsy()
  })
})
