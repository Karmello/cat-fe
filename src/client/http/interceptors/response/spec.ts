import interceptor from './index'
import createStore from 'client/store/index'

describe('response interceptor', () => {
  //
  it('should return response', () => {
    //
    const res = {
      data: {},
      status: 200,
      statusText: 'OK',
      headers: {},
      config: { url: '/' },
    }

    createStore({ configuration: { serverSideRendered: false } })
    expect(interceptor(res)).toEqual(res)
  })
})
