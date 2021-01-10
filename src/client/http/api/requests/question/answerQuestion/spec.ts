import moxios from 'moxios'

import { dbUserMock, dbQuestionMock, answerMock } from 'mocks/index'
import { PageKey } from 'utils/index'
import { api } from 'client/http/index'
import answerQuestion from './index'

const dispatch = jest.fn()

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch,
    getState: () => ({
      environment: {
        API_URL: '/test',
      },
      app: {
        currentPageKey: PageKey.HomePage,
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

describe('getQuestions request', () => {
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
    answerQuestion(dbQuestionMock, answerMock).then(() => {
      done()
    })
  })

  it('should return 200 when multipleChoice is false', done => {
    dbQuestionMock.options.multipleChoice = false
    answerQuestion(dbQuestionMock, answerMock).then(() => {
      done()
    })
  })
})
