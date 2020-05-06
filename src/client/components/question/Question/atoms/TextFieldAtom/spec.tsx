import React from 'react'
import { shallow } from 'enzyme'

import TextFieldAtom from './index'

describe('TextFieldAtom component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<TextFieldAtom meta={{ touched: false, invalid: false, error: '' }} />)
    expect(wrapper).toMatchSnapshot()
  })
})
