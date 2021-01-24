import { AxiosError } from 'axios'

import { PageKey } from 'utils/index'
import interceptor from './index'

const dispatch = jest.fn()
const push = jest.fn()

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch,
    getState: () => ({
      environment: {
        API_URL: '/test',
      },
      configuration: {
        authToken: 'abcd',
      },
      app: {
        currentPageKey: PageKey.HomePage,
      },
    }),
  }),
}))

jest.mock('client/render/index', () => ({
  getHistory: () => ({
    push,
  }),
}))

describe('responseError interceptor', () => {
  //
  beforeEach(() => jest.clearAllMocks())

  it('should run properly and call certain methods', done => {
    interceptor({ response: { status: 400 } } as AxiosError).catch(() => {
      expect(dispatch).toHaveBeenCalledTimes(0)
      expect(push).toHaveBeenCalledTimes(0)
      done()
    })
  })

  it('should run properly and call certain methods', done => {
    interceptor({ response: { status: 401 } } as AxiosError).catch(() => {
      expect(dispatch).toHaveBeenCalledTimes(0)
      expect(push).toHaveBeenCalledTimes(0)
      done()
    })
  })
})
