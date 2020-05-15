import React from 'react'
import { shallow } from 'enzyme'

import Checkbox from './index'

describe('Checkbox component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<Checkbox input={{ value: '' }} />)
    expect(wrapper).toMatchSnapshot()
  })
})
