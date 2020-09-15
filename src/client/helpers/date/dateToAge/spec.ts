import dateToAge from './index'

describe('dateToAge helper', () => {
  it('should return proper age', () => {
    expect(dateToAge('1984-09-24')).toEqual(35)
  })
})
