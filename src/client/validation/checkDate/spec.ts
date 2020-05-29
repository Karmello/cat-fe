import dict from 'shared/validation/dictionary'
import checkDate from './index'

describe('checkDate validation', () => {
  //
  it('should return incorrect message', () => {
    expect(checkDate('2020-05-05')('2020-05-06')).toEqual(dict.incorrectMsg)
  })

  it('should return false', () => {
    expect(checkDate('2020-05-05')('2020-05-04')).toBeFalsy()
  })
})
