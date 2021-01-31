import React from 'react'
import { shallow, mount } from 'enzyme'

import { Filter, SortBy } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import { dbUserMock, dbQuestionMock, dbQuestionMock2 } from 'mocks/index'
import pageConfig from 'client/components/pages/index'
import BrowseQuestionsPage from './index'

const push = jest.fn()

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: path => push(path),
  }),
  useLocation: () => ({
    pathname: pageConfig[PageKey.RootPage].path,
    search: '',
  }),
}))

jest.mock('client/helpers/index', () => ({
  ...jest.requireActual('client/helpers/index'),
  getLocalItem: () =>
    JSON.stringify({
      filter: Filter.All,
    }),
}))

describe('BrowseQuestionsPage component', () => {
  //
  const props = {
    dispatch: () => null,
    remoteData: {
      user: dbUserMock,
      questions: {
        count: 50,
        data: [dbQuestionMock, dbQuestionMock2],
      },
      stats: {
        count: {
          users: 5,
          questions: 30,
          answers: 100,
          females: 3,
          males: 2,
        },
      },
    },
    currentQuestionId: dbQuestionMock._id,
    browseQuestionsForm: {
      userFilter: null,
      filter: Filter.All,
      sortBy: SortBy.DateCreated,
      keywords: '',
      keywordsMode: Filter.All,
    },
  }

  it('should shallow render', () => {
    const wrapper = shallow(<BrowseQuestionsPage.WrappedComponent {...props} />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should mount', () => {
    const wrapper = mount(<BrowseQuestionsPage.WrappedComponent {...props} />)
    expect(wrapper).toMatchSnapshot()
  })
})
