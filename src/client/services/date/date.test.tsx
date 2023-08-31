import { passedSince, timestampToDateTime } from './date'

describe('services / date', () => {
  describe('passedSince', () => {
    it('should return null when no timestamp', () => {
      expect(passedSince(null, 'PL')).toBeNull()
    })

    it('should return proper string', () => {
      expect(passedSince(Date.now(), 'PL')).toBe('mniej niż minutę temu')
    })
  })

  describe('timestampToDateTime', () => {
    it('should return proper datetime', () => {
      expect(timestampToDateTime(1234567890)).toBe('1970-01-15 6:56:07')
    })
  })
})
