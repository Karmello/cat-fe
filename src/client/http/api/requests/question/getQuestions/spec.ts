import moxios from 'moxios'

import { Filter, SortBy } from 'shared/utils/index'
import { FormName } from 'utils/index'
import { api } from 'client/http/index'
import { dbQuestionMock } from 'mocks/index'
import getQuestions from './index'

const dispatch = jest.fn()

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch,
    getState: () => ({
      environment: {
        API_URL: '/test',
      },
      form: {
        [FormName.BrowseQuestionsForm]: {
          userFilter: null,
        },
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
  beforeEach(() => moxios.install(api))
  afterEach(() => moxios.uninstall())

  it('should return 200', done => {
    //
    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({
        status: 200,
        response: [dbQuestionMock],
      })
    })

    getQuestions(
      {
        userFilter: null,
        filter: Filter.All,
        sortBy: SortBy.DateCreated,
        keywords: '',
        keywordsMode: Filter.All,
      },
      1
    ).then(res => {
      done()
    })
  })
})
