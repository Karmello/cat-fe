import timestampToDateTime from './index'

describe('timestampToDateTime helper', () => {
  it('should return proper string', () => {
    expect(timestampToDateTime(13564564764567)).toEqual('2399-11-05 07:39:24')
  })
})
