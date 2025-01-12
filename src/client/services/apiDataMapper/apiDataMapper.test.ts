import { Error } from 'mongoose'

import { AccountStatus, IUser } from 'cat-shared/utils'
import { getAccountStatus, parseApiErrors } from './apiDataMapper'

describe('services / apiDataMapper', () => {
  describe('getAccountStatus', () => {
    it('should return "unknown" status when no user provided', () => {
      expect(getAccountStatus(undefined)).toBe(AccountStatus.UNKNOWN)
    })

    it('should return "created" status when user not confirmed', () => {
      expect(getAccountStatus({ config: { confirmed: false } } as IUser)).toBe(
        AccountStatus.CREATED
      )
    })

    it('should return "confirmed" status when user confirmed but no payment done', () => {
      expect(getAccountStatus({ config: { confirmed: true } } as IUser)).toBe(
        AccountStatus.CONFIRMED
      )
    })

    it('should return "paid" status when payment done', () => {
      expect(
        getAccountStatus({ config: { confirmed: true, payment: {} } } as IUser)
      ).toBe(AccountStatus.PAID)
    })

    it('should return "free" status when payment type is set to free', () => {
      expect(
        getAccountStatus({
          config: { confirmed: true, payment: { type: 'FREE' } },
        } as IUser)
      ).toBe(AccountStatus.FREE)
    })
  })

  describe('parseApiErrors', () => {
    it('should parse api errors properly', () => {
      expect(
        parseApiErrors({
          email: { message: 'invalid' } as Error.ValidatorError,
        })
      ).toStrictEqual({
        email: 'invalid',
      })
    })
  })
})
