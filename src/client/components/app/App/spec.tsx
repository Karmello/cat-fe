import React from 'react'
import { mount } from 'enzyme'

import App from './index'
import pageConfig from 'client/components/pages'
import { PageKey } from 'utils/index'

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

describe('App component', () => {
  //
  beforeAll(() => jest.clearAllMocks())

  it('should match snapshot', () => {
    const wrapper = mount(<App.WrappedComponent />)
    expect(wrapper).toMatchSnapshot()
  })
})
