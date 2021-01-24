import { AxiosError } from 'axios'

import interceptor from './index'

const dispatch = jest.fn()
const push = jest.fn()

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch,
  }),
}))

jest.mock('client/render/index', () => ({
  getHistory: () => ({
    push,
  }),
}))

describe('requestError interceptor', () => {
  //
  it('should run properly and call certain methods', done => {
    interceptor({} as AxiosError).catch(() => {
      expect(dispatch).toHaveBeenCalledTimes(0)
      expect(push).toHaveBeenCalledTimes(0)
      done()
    })
  })
})
