import { AxiosError } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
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
  beforeEach(() => jest.clearAllMocks())

  it('should run properly and call certain methods', done => {
    interceptor({
      toJSON: () => ({ config: { url: 'http://localhost:3000/abc' } }),
    } as AxiosError).catch(() => {
      expect(dispatch).toHaveBeenCalledTimes(3)
      expect(push).toHaveBeenCalledTimes(0)
      done()
    })
  })

  it('should run properly and call certain methods', done => {
    interceptor({
      toJSON: () => ({ config: { url: 'http://localhost:3000' + ApiUrlPath.AuthenticateUser } }),
    } as AxiosError).catch(() => {
      expect(dispatch).toHaveBeenCalledTimes(3)
      expect(push).toHaveBeenCalledTimes(0)
      done()
    })
  })
})
