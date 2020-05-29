import humanizeDateTime from './index'

describe('humanizeDateTime helper', () => {
  it('should return proper string', () => {
    expect(humanizeDateTime(13564564764567)).toEqual('in 379 years')
  })
})
