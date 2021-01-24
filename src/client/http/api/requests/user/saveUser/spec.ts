import moxios from 'moxios'

import { api } from 'client/http/index'
import { newUserMock, dbUserMock } from 'mocks/index'
import saveUser from './index'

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

describe('saveUser request', () => {
  //
  beforeEach(() => {
    jest.clearAllMocks()
    moxios.install(api)
  })
  afterEach(() => moxios.uninstall())

  it('should return 200 when isNew is false', done => {
    //
    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({
        status: 200,
        response: dbUserMock,
      })
    })

    saveUser(newUserMock, false).then(res => {
      expect(res.status).toEqual(200)
      expect(res.data).toEqual(dbUserMock)
      expect(dispatch).toHaveBeenCalledTimes(5)
      done()
    })
  })

  it('should return 200 when isNew is true', done => {
    //
    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({
        status: 200,
        response: dbUserMock,
      })
    })

    saveUser(newUserMock, true).then(res => {
      expect(res.status).toEqual(200)
      expect(res.data).toEqual(dbUserMock)
      expect(dispatch).toHaveBeenCalledTimes(5)
      done()
    })
  })
})
