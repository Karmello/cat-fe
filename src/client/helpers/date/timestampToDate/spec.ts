import timestampToDate from './index'

describe('timestampToDate helper', () => {
  it('should return proper string', () => {
    expect(timestampToDate(13564564764567)).toEqual('2399-11-05')
  })
})
