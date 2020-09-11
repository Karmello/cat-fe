import getItem from './'

describe('getItem helper', () => {
  it('should run', () => {
    expect(getItem('key')).toBeNull()
  })
})
