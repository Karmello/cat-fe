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
  beforeEach(() => {
    moxios.install(api)
    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({
        status: 200,
        response: dbQuestionMock,
      })
    })
  })
  afterEach(() => moxios.uninstall())

  it('should return 200 when multipleChoice is true', done => {
    updateQuestion(dbQuestionMock, answerMock).then(res => {
      expect(res.status).toEqual(200)
      expect(res.data).toEqual(dbQuestionMock)
      expect(dispatch).toHaveBeenCalledTimes(3)
      done()
    })
  })

  it('should return 200 when multipleChoice is false', done => {
    dbQuestionMock.options.multipleChoice = false
    updateQuestion(dbQuestionMock, answerMock).then(res => {
      expect(res.status).toEqual(200)
      expect(res.data).toEqual(dbQuestionMock)
      expect(dispatch).toHaveBeenCalledTimes(6)
      done()
    })
  })
})
