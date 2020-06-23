import React from 'react'
import { shallow } from 'enzyme'

import ProfilePage from './index'
import { dbUserMock } from 'mocks/index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('ProfilePage component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<ProfilePage.WrappedComponent userData={dbUserMock} />)
    expect(wrapper).toMatchSnapshot()
  })
})
