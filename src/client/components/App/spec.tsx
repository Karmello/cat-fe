import React from 'react'
import { shallow } from 'enzyme'

import App from './index'
import theme from 'client/render/theme'
import pageConfig from 'client/pages'
import { PageKey } from 'utils/index'

jest.mock('react-router-dom', () => ({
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
  afterAll(() => jest.clearAllMocks())

  it('should shallow render', () => {
    const wrapper = shallow(<App.WrappedComponent theme={theme} isLoading={false} />)
    expect(wrapper).toMatchSnapshot()
  })
})
