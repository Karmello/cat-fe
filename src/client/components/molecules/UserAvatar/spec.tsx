import React from 'react'
import { shallow } from 'enzyme'

import UserAvatar from './index'

describe('UserAvatar component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<UserAvatar />)
    expect(wrapper).toMatchSnapshot()
  })
})
