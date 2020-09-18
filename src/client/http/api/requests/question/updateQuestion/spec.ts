import moxios from 'moxios'

import { api } from 'client/http/index'
import { dbQuestionMock, answerMock } from 'mocks/index'
import updateQuestion from './index'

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

describe('readQuestions request', () => {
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

    updateQuestion(dbQuestionMock, answerMock).then(res => {
      expect(res.status).toEqual(200)
      expect(res.data).toEqual(dbQuestionMock)
      expect(dispatch).toHaveBeenCalledTimes(3)
      done()
    })
  })
})
