import React from 'react'
import { shallow } from 'enzyme'

import HomePage from './index'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: jest.fn(),
  }),
}))

describe('HomePage component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<HomePage.WrappedComponent userData={[]} />)
    expect(wrapper).toMatchSnapshot()
  })
})
