import React from 'react'
import { mount } from 'enzyme'

import { dbUserMock, dbStatsMock } from 'mocks/index'
import HomePage from './index'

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

describe('HomePage component', () => {
  it('should match snapshot', () => {
    const wrapper = mount(<HomePage.WrappedComponent user={dbUserMock} stats={dbStatsMock} />)
    expect(wrapper).toMatchSnapshot()
  })
})
