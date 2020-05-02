import { checkPresence, checkMaxLength } from './index'
import dict from './dictionary'

describe('validation', () => {
  //
  describe('checkPresence', () => {
    //
    it('should return required message', () => {
      expect(checkPresence()).toEqual(dict.requiredMsg)
    })

    it('should return undefined', () => {
      expect(checkPresence('some string')).toBeUndefined()
    })
  })

  describe('checkMaxLength', () => {
    //
    it('should return required message', () => {
      const max = 5
      expect(checkMaxLength(max)('too long string')).toEqual(dict.getWrongLengthMsg(max))
    })

    it('should return undefined', () => {
      const max = 25
      expect(checkMaxLength(max)('string')).toBeUndefined()
    })
  })
})
