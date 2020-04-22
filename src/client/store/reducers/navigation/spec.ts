import reducer from './index'

describe('navigation reducer', () => {
  //
  it('should return initial state', () => {
    expect(reducer(undefined, { type: 'TYPE', payload: 100 })).toEqual({})
  })
})
