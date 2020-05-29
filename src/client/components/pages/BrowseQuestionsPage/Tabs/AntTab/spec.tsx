import React from 'react'
import { shallow } from 'enzyme'

import AntTab from './index'

describe('AntTab component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<AntTab label="label" />)
    expect(wrapper).toMatchSnapshot()
  })
})
