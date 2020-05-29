import dict from 'shared/validation/dictionary'
import checkEmail from './index'

describe('checkEmail validation', () => {
  //
  it('should return invalid message', () => {
    expect(checkEmail('email@')).toEqual(dict.invalidMsg)
  })

  it('should return false', () => {
    expect(checkEmail('email@email.com')).toBeFalsy()
  })
})
