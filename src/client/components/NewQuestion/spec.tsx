import React from 'react'
import { shallow } from 'enzyme'

import AskQuestion from './index'

describe('AskQuestion component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<AskQuestion />)
    expect(wrapper).toMatchSnapshot()
  })
})
