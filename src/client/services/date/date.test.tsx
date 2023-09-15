import { humanizeFromToNow } from './date'

describe('services / date', () => {
  describe('humanizeFromToNow', () => {
    it('should return null when no timestamp', () => {
      expect(humanizeFromToNow(null, 'PL')).toBeNull()
    })

    it('should return proper string', () => {
      expect(humanizeFromToNow(Date.now(), 'PL')).toBe('mniej niż minutę temu')
    })
  })
})
