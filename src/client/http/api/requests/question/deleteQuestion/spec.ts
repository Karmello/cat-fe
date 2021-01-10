import moxios from 'moxios'

import { PageKey } from 'utils/index'
import { api } from 'client/http/index'
import deleteQuestion from './index'

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch: jest.fn(),
    getState: () => ({
      environment: {
        API_URL: '/test',
      },
      app: {
        currentPageKey: PageKey.HomePage,
      },
    }),
  }),
}))

jest.mock('client/render/index', () => ({
  getHistory: () => ({
    push: jest.fn(),
  }),
}))

describe('deleteQuestion request', () => {
  //
  beforeEach(() => moxios.install(api))
  afterEach(() => moxios.uninstall())

  it('should return 200', done => {
    //
    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({
        status: 200,
        response: 'deleted',
      })
    })

    deleteQuestion('1234').then(res => {
      expect(res.status).toEqual(200)
      expect(res.data).toEqual('deleted')
      done()
    })
  })
})
