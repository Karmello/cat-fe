import { AccountStatus } from 'cat-shared/utils'

import { isAccountConfirmed, isAccountFull } from './account'

describe('services / account', () => {
  describe('isAccountConfirmed', () => {
    it('should not be confirmed', () => {
      expect(isAccountConfirmed(AccountStatus.UNKNOWN)).toBeFalsy()
    })

    it('should not be confirmed', () => {
      expect(isAccountConfirmed(AccountStatus.CREATED)).toBeFalsy()
    })

    it('should be confirmed', () => {
      expect(isAccountConfirmed(AccountStatus.CONFIRMED)).toBeTruthy()
    })

    it('should be confirmed', () => {
      expect(isAccountConfirmed(AccountStatus.FREE)).toBeTruthy()
    })

    it('should be confirmed', () => {
      expect(isAccountConfirmed(AccountStatus.PAID)).toBeTruthy()
    })
  })

  describe('isAccountFull', () => {
    it('should not be full', () => {
      expect(isAccountFull(AccountStatus.UNKNOWN)).toBeFalsy()
    })

    it('should not be full', () => {
      expect(isAccountFull(AccountStatus.CREATED)).toBeFalsy()
    })

    it('should not be full', () => {
      expect(isAccountFull(AccountStatus.CONFIRMED)).toBeFalsy()
    })

    it('should be full', () => {
      expect(isAccountFull(AccountStatus.FREE)).toBeTruthy()
    })

    it('should be full', () => {
      expect(isAccountFull(AccountStatus.PAID)).toBeTruthy()
    })
  })
})
