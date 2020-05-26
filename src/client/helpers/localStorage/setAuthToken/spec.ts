import setAuthToken from './'

describe('setAuthToken helper', () => {
  it('should run', () => {
    expect(setAuthToken('key')).toBeUndefined()
  })
})
