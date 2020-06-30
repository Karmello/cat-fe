import React from 'react'
import { shallow } from 'enzyme'

import { dbUserMock } from 'mocks/index'
import UserMenu from './index'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: jest.fn(),
  }),
}))

describe('UserMenu component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <UserMenu userData={dbUserMock} loggedIn={false} onLogoutClick={() => null} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
