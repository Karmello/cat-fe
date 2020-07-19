import React from 'react'
import { shallow } from 'enzyme'

import TextAvatar from './index'

describe('TextAvatar component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<TextAvatar text="A" bgColor="LIGHT_GREEN" />)
    expect(wrapper).toMatchSnapshot()
  })
})
