import { X_AUTH_TOKEN } from 'shared/utils/constants'
import createStore from 'client/store/index'

import interceptor from './index'

describe('response interceptor', () => {
  //
  it('should return response', async done => {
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
    const result = await interceptor(res)
    expect(result).toEqual(res)
    done()
  })
})
