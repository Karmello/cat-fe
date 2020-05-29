import removeAuthToken from './'

describe('removeAuthToken helper', () => {
  it('should run', () => {
    expect(removeAuthToken()).toBeUndefined()
  })
})
