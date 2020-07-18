import React from 'react'
import { shallow } from 'enzyme'

import RootPage from './index'
import pageConfig from 'client/components/pages'
import { PageKey } from 'utils/index'
import { dbUserMock } from 'mocks/index'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: jest.fn(),
  }),
  useLocation: () => ({
    pathname: pageConfig[PageKey.RootPage].path,
  }),
}))

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('RootPage component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={true}
        setInitialLoad={jest.fn()}
        currentPageKey={PageKey.RootPage}
        userData={dbUserMock}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
