import React from 'react'
import { shallow } from 'enzyme'

import AppBar from './index'

describe('AppBar component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <AppBar
        loggedIn={false}
        showAppDrawer={false}
        handleAppDrawerOpen={() => null}
        handleLogout={() => null}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
