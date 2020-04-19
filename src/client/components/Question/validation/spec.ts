import { checkPresence, checkMaxLength } from './index'
import dict from './../dictionary'

const { required, wrongLength } = dict.errorMsgs

describe('validation', () => {
  //
  describe('checkPresence', () => {
    //
    it('should return required message', () => {
      expect(checkPresence()).toEqual(required)
    })

    it('should return undefined', () => {
      expect(checkPresence('some string')).toBeUndefined()
    })
  })

  describe('checkMaxLength', () => {
    //
    it('should return required message', () => {
      const max = 5
      expect(checkMaxLength(max)('too long string')).toEqual(wrongLength(max))
    })

    it('should return undefined', () => {
      const max = 25
      expect(checkMaxLength(max)('string')).toBeUndefined()
    })
  })
})
