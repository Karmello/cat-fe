import setItem from './'

describe('setItem helper', () => {
  it('should run', () => {
    expect(setItem('key', 'value')).toBeUndefined()
  })
})
