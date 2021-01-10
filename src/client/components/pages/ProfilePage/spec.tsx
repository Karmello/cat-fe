import React from 'react'
import { mount } from 'enzyme'

import { dbUserMock } from 'mocks/index'
import { Filter, SortBy } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import pageConfig from 'client/components/pages/index'
import ProfilePage from './index'

const listen = jest.fn()

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    location: {
      search: '?_id=1234',
    },
    listen,
  }),
  useLocation: () => ({
    pathname: pageConfig[PageKey.RootPage].path,
    search: '',
  }),
}))

jest.mock('client/http/index', () => ({
  readUser: () => Promise.resolve({ data: { _id: '1234', country: 'PL' } }),
}))

const browseQuestionsForm = {
  userFilter: null,
  filter: Filter.All,
  sortBy: SortBy.DateCreated,
  keywords: '',
  keywordsMode: Filter.All,
}

describe('ProfilePage component', () => {
  //
  it('should match snapshot', done => {
    listen.mockImplementation(cb => {
      cb({ search: '?_id=1234' })
      return () => null
    })
    const wrapper = mount(
      <ProfilePage.WrappedComponent
        authUser={dbUserMock}
        profileUser={dbUserMock}
        browseQuestionsForm={browseQuestionsForm}
      />
    )
    expect(wrapper).toMatchSnapshot()
    done()
  })

  it('should match snapshot', done => {
    listen.mockImplementation(cb => {
      cb({ search: '?x=100' })
      return () => null
    })
    const wrapper = mount(
      <ProfilePage.WrappedComponent
        authUser={dbUserMock}
        profileUser={dbUserMock}
        browseQuestionsForm={browseQuestionsForm}
      />
    )
    expect(wrapper).toMatchSnapshot()
    done()
  })
})
