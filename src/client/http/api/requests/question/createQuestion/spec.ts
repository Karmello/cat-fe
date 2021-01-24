import moxios from 'moxios'

import { api } from 'client/http/index'
import { dbUserMock, newQuestionMock, dbQuestionMock } from 'mocks/index'
import createQuestion from './index'

const dispatch = jest.fn()

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch,
    getState: () => ({
      environment: {
        API_URL: '/test',
      },
      remoteData: {
        user: dbUserMock,
      },
    }),
  }),
}))

jest.mock('client/render/index', () => ({
  getHistory: () => ({
    push: jest.fn(),
  }),
}))

describe('createQuestion request', () => {
  //
  beforeEach(() => moxios.install(api))
  afterEach(() => moxios.uninstall())

  it('should return 200', done => {
    //
    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({
        status: 200,
        response: dbQuestionMock,
      })
    })

    createQuestion(newQuestionMock).then(res => {
      expect(res.status).toEqual(200)
      expect(res.data).toEqual(dbQuestionMock)
      expect(dispatch).toHaveBeenCalledTimes(6)
      done()
    })
  })
})
