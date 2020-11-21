import moxios from 'moxios'

import { api } from 'client/http/index'
import { dbUserMock } from 'mocks/index'
import authenticateUser from './index'

const dispatch = jest.fn()

jest.mock('client/store', () => ({
  getStore: () => ({
    dispatch,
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

describe('authenticateUser request', () => {
  //
  beforeEach(() => moxios.install(api))
  afterEach(() => moxios.uninstall())

  it('should return 200', done => {
    //
    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({
        status: 200,
        headers: {},
        response: dbUserMock,
      })
    })

    authenticateUser({ username: 'username', password: 'password' }).then(res => {
      expect(res.status).toEqual(200)
      expect(res.data).toEqual(dbUserMock)
      expect(dispatch).toHaveBeenCalledTimes(4)
      done()
    })
  })
})
