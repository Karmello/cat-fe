import interceptor from './index'
import createStore from 'client/store/index'

describe('request interceptor', () => {
  //
  it('should return config', () => {
    createStore({ configuration: { serverSideRendered: false } })
    expect(interceptor({ url: '/' })).toEqual({ url: '/' })
  })
})
