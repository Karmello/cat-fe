import React from 'react'
import { shallow } from 'enzyme'

import { dbUserMock } from 'mocks/index'
import AppBar from './index'

describe('AppBar component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <AppBar
        userData={dbUserMock}
        loggedIn={false}
        showAppDrawer={false}
        handleAppDrawerOpen={() => null}
        handleLogout={() => null}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
