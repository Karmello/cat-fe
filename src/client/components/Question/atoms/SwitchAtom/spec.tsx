import React from 'react'
import { shallow } from 'enzyme'

import SwitchAtom from './index'

describe('SwitchAtom component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<SwitchAtom input={{ value: '' }} label={['label1', 'label2']} />)
    expect(wrapper).toMatchSnapshot()
  })
})
