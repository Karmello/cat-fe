import dict from 'shared/validation/dictionary'
import { checkPresence, checkMaxLength } from './index'

describe('validation', () => {
  //
  describe('checkPresence', () => {
    //
    it('should return required message', () => {
      expect(checkPresence()).toEqual(dict.requiredMsg)
    })

    it('should return undefined', () => {
      expect(checkPresence('some string')).toBeFalsy()
    })
  })

  describe('checkMaxLength', () => {
    //
    it('should return required message', () => {
      const max = 5
      expect(checkMaxLength(max)('too long string')).toEqual(dict.getMaxLengthMsg(max))
    })

    it('should return undefined', () => {
      const max = 25
      expect(checkMaxLength(max)('string')).toBeFalsy()
    })
  })
})
