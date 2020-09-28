import { X_AUTH_TOKEN } from 'shared/utils/constants'
import createStore from 'client/store/index'

import interceptor from './index'

describe('response interceptor', () => {
  //
  it('should return response', () => {
    //
    const res = {
      data: {},
      status: 200,
      statusText: 'OK',
      headers: {
        [X_AUTH_TOKEN]: 'abcd',
      },
      config: { url: '/' },
    }

    createStore({ configuration: { serverSideRendered: false } })
    expect(interceptor(res)).toEqual(res)
  })
})
