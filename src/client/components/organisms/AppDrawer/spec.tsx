import React from 'react'
import { shallow } from 'enzyme'

import AppDrawer from './index'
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

describe('AppDrawer component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <AppDrawer theme={{}} showAppDrawer={false} handleAppDrawerClose={() => null} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
