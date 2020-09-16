import React from 'react'
import { render } from 'enzyme'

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
  it('should render', () => {
    const wrapper = render(<AuthPage.WrappedComponent />)
    expect(wrapper).toMatchSnapshot()
  })
})
