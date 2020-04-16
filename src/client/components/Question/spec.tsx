import React from 'react'
import { shallow } from 'enzyme'

import Question from './index'

describe('Question component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<Question />)
    expect(wrapper).toMatchSnapshot()
  })
})
