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

describe('requestError interceptor', () => {
  //
  it('should run properly and call certain methods', done => {
    interceptor({} as AxiosError)
    setTimeout(() => {
      expect(dispatch).toHaveBeenCalledTimes(2)
      expect(push).toHaveBeenCalledTimes(1)
      done()
    }, REQUEST_DELAY)
  })
})
