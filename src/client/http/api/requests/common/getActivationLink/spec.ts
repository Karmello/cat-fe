import moxios from 'moxios'

import { api } from 'client/http/index'
import getActivationLink from './index'

jest.mock('client/store', () => ({
  getStore: () => ({
    dispatch: jest.fn(),
    getState: () => ({
      environment: {
        API_URL: '/test',
      },
    }),
  }),
}))

jest.mock('client/render', () => ({
  getHistory: () => ({
    push: jest.fn(),
  }),
}))

describe('readStats request', () => {
  //
  beforeEach(() => moxios.install(api))
  afterEach(() => moxios.uninstall())

  it('should return 200', done => {
    //
    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({
        status: 200,
        response: 'data',
      })
    })

    getActivationLink().then(res => {
      expect(res.status).toEqual(200)
      expect(res.data).toEqual('data')
      done()
    })
  })
})
