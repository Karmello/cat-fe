import { AxiosError } from 'axios'

import { REQUEST_DELAY } from 'utils/index'
import interceptor from './index'

const dispatch = jest.fn()
const push = jest.fn()

jest.mock('client/store', () => ({
  getStore: () => ({
    dispatch,
  }),
}))

jest.mock('client/render', () => ({
  getHistory: () => ({
    push,
  }),
}))

describe('responseError interceptor', () => {
  //
  it('should run properly and call certain methods', done => {
    interceptor({ toJSON: () => ({ config: { url: 'http://url.com' } }) } as AxiosError)
    setTimeout(() => {
      expect(dispatch).toHaveBeenCalledTimes(3)
      expect(push).toHaveBeenCalledTimes(1)
      done()
    }, REQUEST_DELAY)
  })
})
