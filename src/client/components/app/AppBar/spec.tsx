import React from 'react'
import { render } from 'enzyme'

import { dbUserMock } from 'mocks/index'
import AppBar from './index'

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

describe('AppBar component', () => {
  //
  it('should render', () => {
    const wrapper = render(<AppBar.WrappedComponent user={dbUserMock} />)
    expect(wrapper).toMatchSnapshot()
  })
})
