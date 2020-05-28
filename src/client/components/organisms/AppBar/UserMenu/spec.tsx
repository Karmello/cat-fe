import React from 'react'
import { shallow } from 'enzyme'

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
    const wrapper = shallow(<UserMenu loggedIn={false} onLogoutClick={() => null} />)
    expect(wrapper).toMatchSnapshot()
  })
})
