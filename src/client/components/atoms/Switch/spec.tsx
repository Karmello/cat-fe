import React from 'react'
import { shallow } from 'enzyme'

import Switch from './index'

describe('Switch component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<Switch input={{ value: '' }} label={['label1', 'label2']} />)
    expect(wrapper).toMatchSnapshot()
  })
})
