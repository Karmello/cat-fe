import { X_AUTH_TOKEN } from 'shared/utils/index'
import createStore from 'client/store/index'
import { setLocalItem, removeLocalItem } from 'client/helpers/index'
import { T_Env } from 'utils/index'

import interceptor from './index'

const url = '/api'
const token = 'abcd'

describe('request interceptor', () => {
  //
  it('should return proper config', () => {
    setLocalItem(X_AUTH_TOKEN, token)
    createStore({
      configuration: { serverSideRendered: true },
      environment: { API_URL: url } as T_Env,
    })
    const result = interceptor({
      url,
      headers: {
        [X_AUTH_TOKEN]: token,
      },
    })
    expect(result.headers).toEqual({ [X_AUTH_TOKEN]: token })
    expect(typeof result.start).toEqual('number')
    expect(result.url).toEqual(url)
  })

  it('should return proper config', () => {
    removeLocalItem(X_AUTH_TOKEN)
    createStore({
      configuration: { serverSideRendered: true },
      environment: { API_URL: url } as T_Env,
    })
    const result = interceptor({ url, headers: {} })
    expect(result.headers).toEqual({})
    expect(typeof result.start).toEqual('number')
    expect(result.url).toEqual(url)
  })
})
