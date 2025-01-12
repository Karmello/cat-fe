import { IUser } from 'cat-shared/utils'

import {
  getCountryFlagUrl,
  getUserAvatarUrl,
  getAssetUrl,
  getQuestionUrl,
} from './urlManager'

describe('services / urlManager', () => {
  describe('getCountryFlagUrl', () => {
    it('should return null when no user', () => {
      expect(getCountryFlagUrl(null)).toBeNull()
    })

    it('should return url when user passed', () => {
      expect(getCountryFlagUrl({ country: 'PL' } as IUser)).toBe(
        'https://flagsapi.com/PL/shiny/48.png'
      )
    })
  })

  describe('getUserAvatarUrl', () => {
    it('should return an empty string when no user id passed', () => {
      expect(getUserAvatarUrl('bucket-url', null)).toBe('')
    })

    it('should return url when user id passed', () => {
      expect(getUserAvatarUrl('bucket-url', '1234')).toBe(
        'bucket-url/users/1234/avatar.png'
      )
    })
  })

  describe('getAssetUrl', () => {
    it('should return url', () => {
      expect(getAssetUrl('filename.ext')).toBe(
        'https://cat-fe-assets.s3.eu-central-1.amazonaws.com/filename.ext'
      )
    })
  })

  describe('getQuestionUrl', () => {
    it('should return url', () => {
      expect(getQuestionUrl('1234')).toBe('/question?_id=1234')
    })
  })
})
