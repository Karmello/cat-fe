import React from 'react'
import { shallow } from 'enzyme'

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
    const wrapper = shallow(<AuthPage.WrappedComponent />)
    expect(wrapper).toMatchSnapshot()
  })
})
