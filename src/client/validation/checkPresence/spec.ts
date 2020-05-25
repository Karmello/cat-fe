import dict from 'shared/validation/dictionary'
import checkPresence from './index'

describe('checkPresence validation', () => {
  //
  it('should return required message', () => {
    expect(checkPresence()).toEqual(dict.requiredMsg)
  })

  it('should return false', () => {
    expect(checkPresence('some string')).toBeFalsy()
  })
})
