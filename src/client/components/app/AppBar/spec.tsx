import React from 'react'
import { mount } from 'enzyme'

import { X_AUTH_TOKEN, AppError, Filter, SortBy } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import { dbUserMock } from 'mocks/index'
import pageConfig from 'client/components/pages/index'
import { getLocalItem } from 'client/helpers/index'

import AppBar from './index'
import View from './View'

const push = jest.fn()
const dispatch = jest.fn()

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: path => push(path),
  }),
}))

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => dispatch,
}))

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch,
    getState: () => ({
      environment: {
        AWS_BUCKET_URL: '/url',
      },
      app: {
        isMakingRequest: false,
      },
    }),
  }),
}))

jest.mock('client/render/index', () => ({
  getHistory: () => ({
    push,
  }),
}))

describe('AppBar component', () => {
  //
  let wrapper

  beforeAll(() => {
    wrapper = mount(
      <AppBar.WrappedComponent
        currentPageKey={PageKey.HomePage}
        error={AppError.NoSuchQuestionError}
        user={dbUserMock}
        browseQuestionsForm={{
          userFilter: null,
          filter: Filter.All,
          sortBy: SortBy.DateCreated,
          keywords: '',
          keywordsMode: Filter.All,
        }}
      />
    )
  })

  beforeEach(() => jest.clearAllMocks())

  it('should match snapshot', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should run navigateTo method when going to profile page', () => {
    const navigateTo = wrapper.find(View).prop('navigateTo')
    navigateTo(PageKey.ProfilePage)
    expect(push).toHaveBeenCalledWith(
      pageConfig[PageKey.ProfilePage].path + '?_id=' + dbUserMock._id
    )
  })

  it('should run navigateTo method when going to error page', () => {
    const navigateTo = wrapper.find(View).prop('navigateTo')
    navigateTo(PageKey.ErrorPage)
    expect(push).toHaveBeenCalledWith(pageConfig[PageKey.ErrorPage].path)
  })

  it('should run handleLogout method', () => {
    const handleLogout = wrapper.find(View).prop('handleLogout')
    handleLogout()
    expect(dispatch).toHaveBeenCalledTimes(3)
    expect(push).toHaveBeenCalledWith(pageConfig[PageKey.HomePage].path)
    expect(getLocalItem(X_AUTH_TOKEN)).toBeNull()
  })
})
