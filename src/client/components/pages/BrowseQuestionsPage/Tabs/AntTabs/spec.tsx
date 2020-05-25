import React from 'react'
import { shallow } from 'enzyme'

import AntTabs from './index'

describe('AntTabs component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<AntTabs value="" />)
    expect(wrapper).toMatchSnapshot()
  })
})
