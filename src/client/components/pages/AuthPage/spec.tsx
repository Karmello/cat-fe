import React from 'react'
import { shallow } from 'enzyme'

import { dbUserMock } from 'mocks/index'
import AuthPage from './index'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: jest.fn(),
  }),
}))

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('AuthPage component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<AuthPage.WrappedComponent form={{}} userData={dbUserMock} />)
    expect(wrapper).toMatchSnapshot()
  })
})
