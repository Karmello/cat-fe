import React from 'react'
import { shallow } from 'enzyme'

import ProfilePage from './index'

describe('ProfilePage component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<ProfilePage.WrappedComponent userData={[]} />)
    expect(wrapper).toMatchSnapshot()
  })
})
