import React from 'react'
import { shallow } from 'enzyme'

import Question from './index'

describe('Question component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<Question />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render when create flag provided', () => {
    const wrapper = shallow(<Question create />)
    expect(wrapper).toMatchSnapshot()
  })
})
