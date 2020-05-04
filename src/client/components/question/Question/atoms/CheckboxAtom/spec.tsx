import React from 'react'
import { shallow } from 'enzyme'

import CheckboxAtom from './index'

describe('CheckboxAtom component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<CheckboxAtom input={{ value: '' }} />)
    expect(wrapper).toMatchSnapshot()
  })
})
