import handleError from './index'

describe('handleError helper method', () => {
  it('should return proper object', () => {
    expect(handleError({ username: 'invalid username' }, 'username')).toEqual({
      content: 'invalid username',
      pointing: 'below',
    })
  })
})
