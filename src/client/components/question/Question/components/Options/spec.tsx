import React from 'react'
import { shallow } from 'enzyme'

import Options from './index'

describe('Options component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<Options />)
    expect(wrapper).toMatchSnapshot()
  })
})
